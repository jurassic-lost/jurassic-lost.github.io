// Prueba automática del diario del explorador (primera entrega del kit de reconstrucción):
// avistar un triceratops → Dinopedia + XP → foto → ficha completa + expedición → guardar →
// cerrar el navegador → volver a abrir: todo sigue igual y la experiencia no se duplica.
// Uso: npm run dev  (en otra terminal)  y luego  node tests/e2e-journal.cjs [url]
const { chromium } = require('playwright');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL = process.argv[2] || 'http://localhost:5173/';
const SHOTS = process.env.SHOTS || path.join(os.tmpdir(), 'jl-shots');
fs.mkdirSync(SHOTS, { recursive: true });
const ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
const results = [];
const check = (name, ok, extra = '') => { results.push({ name, ok }); console.log(`${ok ? 'OK  ' : 'FALLA'} ${name}${extra ? ' — ' + extra : ''}`); };

async function open(dir, viewport = { width: 1280, height: 720 }) {
  const ctx = await chromium.launchPersistentContext(dir, { args: ARGS, viewport });
  const page = ctx.pages()[0] || await ctx.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') page.errors.push(m.text().slice(0, 200)); });
  await page.goto(URL);
  await page.evaluate(() => localStorage.setItem('jurassic-lost-settings-v1', JSON.stringify({ quality: 'low' })));
  await page.reload();
  await page.waitForSelector('#menu-buttons:not(.hidden)', { timeout: 120000 });
  return { ctx, page };
}

async function startAndSkipIntro(page, button = '#cr-start, #btn-continue >> visible=true') {
  await page.click(button);
  await page.waitForFunction(() => window.game.playing === true || !document.getElementById('intro').classList.contains('hidden'), null, { timeout: 60000 });
  await page.waitForTimeout(500);
  if (await page.isVisible('#intro-skip')) await page.evaluate(() => document.getElementById('intro-skip').click());
  await page.waitForFunction(() => window.game.playing === true, null, { timeout: 60000 });
  await page.waitForTimeout(1200);
}

const journal = (page) => page.evaluate(() => JSON.parse(JSON.stringify(window.game.session.journal)));
const xp = (page) => page.evaluate(() => window.game.session.save.stats.xp);

// Pone al jugador cerca del triceratops más cercano y la cámara mirándolo.
const lookAtTriceratops = (page, dist = 16) => page.evaluate((dist) => {
  const g = window.game;
  const d = g.dinos.filter((x) => x.cfg.name === 'Triceratops').sort((a, b) => a.position.length() - b.position.length())[0];
  d.speed = 0;
  const a = Math.random() * Math.PI * 2;
  g.player.spawn(d.position.x + Math.sin(a) * dist, d.position.z + Math.cos(a) * dist);
  // La cámara va detrás del jugador, en el lado contrario al dinosaurio.
  g.cam.yaw = Math.atan2(g.player.position.x - d.position.x, g.player.position.z - d.position.z);
  g.cam.pitch = 0.15;
  g.cam.snap();
}, dist);

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jl-journal-'));
  let { ctx, page } = await open(dir);
  await page.click('#btn-new');
  await page.waitForSelector('#menu-creator:not(.hidden)');
  await page.fill('#cr-name', 'Nat_Rex');
  await page.click('#cr-confirm');
  await page.waitForTimeout(400);
  await startAndSkipIntro(page, '#cr-start');

  const j0 = await journal(page);
  check('La partida nueva empieza con el diario vacío', Object.keys(j0.species).length === 0 && j0.rewards.length === 0, JSON.stringify(j0));
  check('El botón 📷 está oculto sin dinosaurios a la vista', await page.isHidden('#btn-photo'));

  // 1. Avistar.
  const xp0 = await xp(page);
  await lookAtTriceratops(page);
  await page.waitForFunction(() => window.game.session.journal.species.triceratops === 'observed', null, { timeout: 60000 });
  const xp1 = await xp(page);
  check('Acercarse al triceratops lo añade a la Dinopedia', true);
  check('Avistarlo da experiencia', xp1 > xp0, `${xp0} → ${xp1}`);

  // 2. Foto.
  await lookAtTriceratops(page);
  await page.waitForFunction(() => !!window.game.photo.target, null, { timeout: 60000 });
  check('Aparece el botón 📷 al mirar al dinosaurio', await page.isVisible('#btn-photo'));
  await page.screenshot({ path: `${SHOTS}/j1-boton-foto.png` });
  await page.dispatchEvent('#btn-photo', 'pointerdown');
  await page.waitForFunction(() => window.game.session.journal.species.triceratops === 'documented', null, { timeout: 30000 });
  const j2 = await journal(page);
  const xp2 = await xp(page);
  check('La foto completa la ficha', j2.species.triceratops === 'documented');
  check('La foto termina la expedición «Naturalista principiante»', j2.completed.includes('q_triceratops'), j2.completed.join(','));
  check('Ficha + expedición dan su experiencia', xp2 - xp1 >= 50 + 60, `${xp1} → ${xp2}`);

  // 3. Otra foto no da más experiencia.
  await page.waitForTimeout(800);
  await page.evaluate(() => window.game.input.press('photo'));
  await page.waitForTimeout(1500);
  check('Repetir la foto no duplica la experiencia', (await xp(page)) === xp2);

  // 4. Recoger madera hace avanzar «Madera para el camino».
  await page.evaluate(() => {
    const g = window.game;
    for (let i = 0; i < 3; i++) g.session.journalEvent(g, { type: 'resource.collected', targetId: 'wood' });
  });
  const prog = (await journal(page)).expeditions.q_madera;
  check('Recoger madera hace avanzar la expedición', prog === 3, String(prog));

  // 5. Pantallas del diario.
  await page.evaluate(() => window.game.setPaused(true));
  await page.click('#btn-dinopedia');
  await page.waitForSelector('#journal-screen:not(.hidden)');
  const dino = await page.textContent('#journal-body');
  check('La Dinopedia muestra la ficha del triceratops', dino.includes('Triceratops') && dino.includes('Ficha completa') && dino.includes('Cretácico'));
  await page.screenshot({ path: `${SHOTS}/j2-dinopedia.png` });
  await page.click('#tab-expeditions');
  const exp = await page.textContent('#journal-body');
  check('El tablero muestra sugeridas y completadas', exp.includes('Sugeridas') && exp.includes('Completadas') && exp.includes('Naturalista principiante'));
  check('El tablero dice que nada caduca', exp.includes('ninguna caduca'));
  await page.screenshot({ path: `${SHOTS}/j3-expediciones.png` });
  await page.click('#journal-back');

  // 6. Guardar, cerrar el navegador y volver.
  await page.click('#btn-exit');
  await page.waitForSelector('#menu-buttons:not(.hidden)', { timeout: 120000 });
  const errors1 = [...page.errors];
  await ctx.close();
  ({ ctx, page } = await open(dir));
  // Menú principal (campamento): nivel y tarjetas con el progreso guardado.
  await page.waitForSelector('#hub-side:not(.hidden)');
  const hubInfo = await page.textContent('#hub-dinopedia-info');
  check('El menú muestra la Dinopedia con 1 especie', hubInfo.includes('1 de 10'), hubInfo);
  check('El menú muestra el nivel', /Nivel \d+/.test(await page.textContent('#hub-level')));
  await page.click('#hub-dinopedia');
  check('La tarjeta Dinopedia del menú abre la ficha', (await page.textContent('#journal-body')).includes('Ficha completa'));
  await page.screenshot({ path: `${SHOTS}/j0-menu-dinopedia.png` });
  await page.click('#journal-back');
  await page.screenshot({ path: `${SHOTS}/j0-menu.png` });
  await startAndSkipIntro(page);
  const j3 = await journal(page);
  const xp3 = await xp(page);
  check('Tras volver a abrir se conserva la Dinopedia', j3.species.triceratops === 'documented');
  check('Tras volver a abrir se conservan las expediciones', j3.completed.includes('q_triceratops') && j3.expeditions.q_madera === 3, JSON.stringify(j3.expeditions));
  check('Tras volver a abrir la experiencia es la misma', xp3 === xp2, `${xp2} → ${xp3}`);
  await lookAtTriceratops(page);
  await page.waitForFunction(() => !!window.game.photo.target, null, { timeout: 60000 });
  await page.evaluate(() => window.game.input.press('photo'));
  await page.waitForTimeout(1500);
  check('Una foto tras recargar no duplica la experiencia', (await xp(page)) === xp2);

  // 7. Partida antigua sin diario: adopta los dinosaurios descubiertos sin volver a dar experiencia.
  const legacy = await page.evaluate(async () => {
    const g = window.game, s = g.session.save;
    const old = structuredClone(s);
    delete old.journal;
    old.stats.dinosDiscovered = ['Triceratops', 'Apatosaurio'];
    const Ctor = g.session.constructor;
    const ses = new Ctor(g.session.profile, { saveGame: async () => {} }, old, 'historia');
    return { species: ses.journal.species, xp: ses.save.stats.xp, before: old.stats.xp };
  });
  check('Partida antigua: adopta los dinosaurios ya vistos', legacy.species.triceratops === 'observed' && legacy.species.apatosaurus === 'observed', JSON.stringify(legacy.species));
  check('Partida antigua: no cambia la experiencia', legacy.xp === legacy.before);

  // 8. Móvil horizontal (915×412).
  await page.evaluate(() => window.game.setPaused(true));
  await page.setViewportSize({ width: 915, height: 412 });
  await page.click('#btn-expeditions');
  await page.waitForSelector('#journal-screen:not(.hidden)');
  await page.screenshot({ path: `${SHOTS}/j4-expediciones-movil.png` });
  const fits = await page.evaluate(() => { const r = document.querySelector('.journal-panel').getBoundingClientRect(); return r.right <= innerWidth + 1 && r.left >= -1; });
  check('El diario cabe en un móvil horizontal', fits);
  await page.click('#tab-dinopedia');
  await page.screenshot({ path: `${SHOTS}/j5-dinopedia-movil.png` });

  const errors = [...errors1, ...page.errors].filter((e) => !/WebGL|GPU stall|swiftshader/i.test(e));
  check('Sin errores de JavaScript', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
  const fails = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - fails} correctas, ${fails} fallos`);
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
