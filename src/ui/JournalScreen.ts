import type { JournalMode, JournalState } from '../progress/journal';

/** Lo mínimo que necesita la pantalla (una PlayerSession o una partida guardada). */
export interface JournalSource { journal: JournalState; mode: JournalMode }
import { EXPEDITIONS, SPECIES } from '../progress/catalog';
import { availableExpeditions, expeditionProgress, suggestedExpeditions } from '../progress/journal';

const $ = (id: string) => document.getElementById(id)!;
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

export type JournalTab = 'dinopedia' | 'expeditions';

/** Pantalla del diario: Dinopedia (fichas de especies) y tablero de expediciones. */
export function showJournal(session: JournalSource, tab: JournalTab, onClose?: () => void) {
  const screen = $('journal-screen');
  const render = (t: JournalTab) => {
    $('tab-dinopedia').classList.toggle('active', t === 'dinopedia');
    $('tab-expeditions').classList.toggle('active', t === 'expeditions');
    $('tab-dinopedia').setAttribute('aria-selected', String(t === 'dinopedia'));
    $('tab-expeditions').setAttribute('aria-selected', String(t === 'expeditions'));
    $('journal-body').innerHTML = t === 'dinopedia' ? dinopedia(session) : expeditions(session);
    $('journal-title').textContent = t === 'dinopedia' ? 'Dinopedia' : 'Expediciones';
  };
  $('tab-dinopedia').onclick = () => render('dinopedia');
  $('tab-expeditions').onclick = () => render('expeditions');
  $('journal-back').onclick = () => { screen.classList.add('hidden'); onClose?.(); };
  render(tab);
  screen.classList.remove('hidden');
}

function dinopedia(session: JournalSource) {
  const sp = session.journal.species;
  const seen = SPECIES.filter((s) => sp[s.id]).length, doc = SPECIES.filter((s) => sp[s.id] === 'documented').length;
  const cards = SPECIES.map((s) => {
    const st = sp[s.id];
    if (!st) return `<div class="dino-card unknown"><div class="dc-icon" aria-hidden="true">❔</div><b>???</b><small>Aún no la has visto</small></div>`;
    const done = st === 'documented';
    return `<div class="dino-card ${done ? 'done' : 'seen'}">
      <div class="dc-icon" aria-hidden="true">${s.icon}</div>
      <b>${esc(s.name)}</b>
      <small class="dc-state">${done ? '📸 Ficha completa' : '👀 Avistada · falta la foto'}</small>
      <dl>
        <dt>Comía</dt><dd>${s.diet === 'herbívoro' ? '🌿 Plantas (herbívoro)' : '🍖 Carne (carnívoro)'}</dd>
        <dt>Época</dt><dd>${esc(s.period)}</dd>
        ${done ? `<dt>Tamaño</dt><dd>${esc(s.size)}</dd><dt>¿Sabías que…?</dt><dd>${esc(s.fact)}</dd>` : ''}
        <dt>En la isla</dt><dd>${esc(s.tip)}</dd>
      </dl>
    </div>`;
  }).join('');
  return `<p class="tag"><b>Especies vistas: ${seen} de ${SPECIES.length} · Fichas completas: ${doc}</b><br>Acércate a una especie nueva para avistarla y hazle una foto (📷 o R) para completar su ficha.</p>
    <div class="dino-grid">${cards}</div>`;
}

function expeditions(session: JournalSource) {
  const s = session.journal, mode = session.mode;
  const sugg = suggestedExpeditions(s, mode);
  const avail = availableExpeditions(s, mode).filter((q) => !sugg.includes(q));
  const row = (q: (typeof EXPEDITIONS)[number], cls = '') => {
    const p = expeditionProgress(s, q), n = q.objective.count, done = s.completed.includes(q.id);
    return `<li class="exp ${cls} ${done ? 'done' : ''}">
      <span class="exp-icon" aria-hidden="true">${q.icon}</span>
      <div><b>${esc(q.title)}</b><small>${esc(q.text)}</small>
        ${done ? '' : `<div class="exp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${p}"><i style="width:${(p / n) * 100}%"></i></div>`}</div>
      <span class="exp-xp">${done ? '✔' : `+${q.rewardXp} XP`}</span>
    </li>`;
  };
  const doneList = EXPEDITIONS.filter((q) => s.completed.includes(q.id));
  const locked = EXPEDITIONS.filter((q) => q.modes.includes(mode) && !s.completed.includes(q.id) && !sugg.includes(q) && !avail.includes(q)).length;
  return `<p class="tag">Elige la que quieras: ninguna caduca y puedes dejarlas a medias.</p>
    ${sugg.length ? `<h3>⭐ Sugeridas</h3><ul class="exp-list">${sugg.map((q) => row(q, 'sugg')).join('')}</ul>` : '<p>¡Has completado todas las expediciones disponibles!</p>'}
    ${avail.length ? `<h3>Más expediciones</h3><ul class="exp-list">${avail.map((q) => row(q)).join('')}</ul>` : ''}
    ${locked ? `<p class="tag">🔒 ${locked} más se abrirán cuando termines otras.</p>` : ''}
    ${doneList.length ? `<h3>Completadas (${doneList.length})</h3><ul class="exp-list">${doneList.map((q) => row(q)).join('')}</ul>` : ''}`;
}
