// Pruebas del diario del explorador (Dinopedia + expediciones). Uso: npm run test:journal
import { applyEvent, adoptLegacyDiscoveries, availableExpeditions, blankJournal, hydrateJournal, suggestedExpeditions, JOURNAL_XP } from '../src/progress/journal';
import { EXPEDITIONS, SPECIES } from '../src/progress/catalog';

let fails = 0, passed = 0;
const check = (name: string, ok: boolean, extra = '') => {
  if (ok) passed++; else fails++;
  console.log(`${ok ? 'OK  ' : 'FALLA'} ${name}${extra ? ' — ' + extra : ''}`);
};

// 1. Ver, fotografiar y terminar una expedición da la experiencia una sola vez.
{
  let s = blankJournal();
  let r = applyEvent(s, { type: 'species.observed', targetId: 'triceratops' }, 'historia');
  check('avistar da experiencia', r.xp === JOURNAL_XP.observed && r.state.species.triceratops === 'observed', `xp ${r.xp}`);
  s = r.state;
  r = applyEvent(s, { type: 'species.observed', targetId: 'triceratops' }, 'historia');
  check('avistar otra vez no da nada', r.xp === 0 && r.state === s);
  r = applyEvent(s, { type: 'species.documented', targetId: 'triceratops' }, 'historia');
  const q = EXPEDITIONS.find((x) => x.id === 'q_triceratops')!;
  check('foto: ficha + expedición', r.xp === JOURNAL_XP.documented + q.rewardXp && r.state.completed.includes('q_triceratops'), `xp ${r.xp}`);
  s = r.state;
  r = applyEvent(s, { type: 'species.documented', targetId: 'triceratops' }, 'historia');
  check('segunda foto no duplica', r.xp === 0);
  // Guardar y volver a abrir (JSON) conserva todo y sigue sin duplicar.
  const reopened = hydrateJournal(JSON.parse(JSON.stringify(s)));
  r = applyEvent(reopened, { type: 'species.documented', targetId: 'triceratops' }, 'historia');
  check('tras recargar no duplica', r.xp === 0 && reopened.species.triceratops === 'documented' && reopened.completed.includes('q_triceratops'));
}

// 2. No se puede documentar sin haber visto la especie.
{
  const r = applyEvent(blankJournal(), { type: 'species.documented', targetId: 'stegosaurus' }, 'historia');
  check('sin avistar no hay ficha', r.xp === 0 && !r.state.species.stegosaurus);
}

// 3. Recoger materiales suma hasta el objetivo y no se pasa.
{
  let s = blankJournal(), total = 0;
  for (let i = 0; i < 14; i++) { const r = applyEvent(s, { type: 'resource.collected', targetId: 'wood' }, 'abierto'); s = r.state; total += r.xp; }
  const q = EXPEDITIONS.find((x) => x.id === 'q_madera')!;
  check('madera: expedición una vez', total === q.rewardXp && s.completed.filter((x) => x === 'q_madera').length === 1, `xp ${total}`);
  check('al terminar desaparece del progreso en curso', s.expeditions.q_madera === undefined);
}

// 4. Génesis no usa el diario de la isla.
check('Génesis no cambia el diario', applyEvent(blankJournal(), { type: 'species.observed', targetId: 'triceratops' }, 'genesis').xp === 0);

// 5. Ids raros o cantidades imposibles se ignoran.
{
  const s = blankJournal();
  check('id peligroso ignorado', applyEvent(s, { type: 'poi.discovered', targetId: '__proto__' }, 'historia').state === s);
  check('cantidad imposible ignorada', applyEvent(s, { type: 'resource.collected', targetId: 'wood', quantity: -3 }, 'historia').state === s);
}

// 6. Las partidas antiguas conservan sus descubrimientos sin volver a dar experiencia.
{
  const s = adoptLegacyDiscoveries(blankJournal(), ['triceratops', 'apatosaurus'], ['claro', 'lago']);
  const a = applyEvent(s, { type: 'species.observed', targetId: 'triceratops' }, 'historia');
  const b = applyEvent(s, { type: 'poi.discovered', targetId: 'lago' }, 'historia');
  check('partida antigua: dinos ya avistados', s.species.apatosaurus === 'observed' && a.xp === 0);
  // La región ya estaba, pero la expedición del lago sí se puede terminar (no se había hecho).
  check('partida antigua: región sin experiencia doble', b.notes.every((n) => n.kind !== 'poi'));
}

// 7. Sugerencias estables y sin caducidad; la de Kiro solo en historia.
{
  const s = blankJournal();
  const a = suggestedExpeditions(s, 'historia').map((q) => q.id), b = suggestedExpeditions(s, 'historia').map((q) => q.id);
  check('3 sugerencias estables', a.length === 3 && a.join() === b.join(), a.join(', '));
  check('Kiro no aparece en mundo abierto', !EXPEDITIONS.filter((q) => q.id === 'q_kiro').some((q) => availableExpeditions({ ...s, completed: ['q_refugio'] }, 'abierto').includes(q)));
}

// 8. Un diario dañado se repara y conserva campos desconocidos.
{
  const h = hydrateJournal({ rewards: ['x', 'x', 3], species: { triceratops: 'observed', bad: 'zzz' }, expeditions: { q_madera: 4, q_mal: -1 }, futuro: { a: 1 } });
  check('diario dañado reparado', h.rewards.length === 1 && h.species.triceratops === 'observed' && !('bad' in h.species) && h.expeditions.q_madera === 4 && !('q_mal' in h.expeditions));
  check('campos desconocidos conservados', (h as unknown as { futuro: { a: number } }).futuro?.a === 1);
}

// 9. Catálogo coherente.
{
  const ids = EXPEDITIONS.map((q) => q.id);
  check('ids de expediciones únicos', new Set(ids).size === ids.length);
  check('requisitos existen', EXPEDITIONS.every((q) => (q.after ?? []).every((a) => ids.includes(a))));
  const sp = SPECIES.map((x) => x.id);
  check('fotos de especies que existen', EXPEDITIONS.filter((q) => q.objective.type === 'species.documented').every((q) => sp.includes(q.objective.targetId)));
  // Todas se pueden alcanzar empezando de cero (sin ciclos).
  let s = blankJournal(), guard = 0;
  while (guard++ < 50) {
    const next = availableExpeditions(s, 'historia');
    if (!next.length) break;
    s = { ...s, completed: [...s.completed, ...next.map((q) => q.id)] };
  }
  check('todas alcanzables en historia', s.completed.length === EXPEDITIONS.length, `${s.completed.length}/${EXPEDITIONS.length}`);
}

console.log(`\n${passed} correctas, ${fails} fallos`);
if (fails) process.exit(1);
