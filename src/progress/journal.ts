/**
 * Diario del explorador: Dinopedia + expediciones + registro de recompensas.
 * Es lógica pura (sin Three.js ni DOM): recibe un evento de algo que YA pasó en el
 * juego y devuelve el estado nuevo y la experiencia ganada. Así se puede probar solo.
 *
 * Reglas (del kit de reconstrucción):
 * - Cada recompensa tiene un id lógico y se da una sola vez (registro `rewards`).
 * - Nada caduca, no hay temporizadores, rachas ni castigo por no jugar.
 * - No se da experiencia por atacar ni por pulsar botones de la interfaz.
 */
import { EXPEDITIONS, type Expedition } from './catalog';

export const JOURNAL_SCHEMA = 1;

export type JournalMode = 'historia' | 'abierto' | 'genesis';

export type EventType =
  | 'resource.collected' | 'building.placed' | 'species.observed' | 'species.documented'
  | 'poi.discovered' | 'companion.helped';

export interface JournalEvent { type: EventType; targetId: string; quantity?: number }

export type Discovery = 'observed' | 'documented';

export interface JournalState {
  schemaVersion: number;
  /** Ids lógicos de recompensas ya dadas (nunca se borran). */
  rewards: string[];
  /** Fichas de la Dinopedia: id de especie → avistada / documentada. */
  species: Record<string, Discovery>;
  /** Progreso de expediciones en curso: id → cuenta. */
  expeditions: Record<string, number>;
  /** Expediciones terminadas, en orden. */
  completed: string[];
}

/** Experiencia fija de los descubrimientos (las expediciones traen la suya). */
export const JOURNAL_XP = { observed: 30, documented: 50, poi: 50 } as const;

export function blankJournal(): JournalState {
  return { schemaVersion: JOURNAL_SCHEMA, rewards: [], species: {}, expeditions: {}, completed: [] };
}

const SAFE_ID = /^[a-z0-9][a-z0-9_.:~-]{0,63}$/i;
const validId = (v: unknown): v is string => typeof v === 'string' && SAFE_ID.test(v) && !['constructor', 'prototype', '__proto__'].includes(v);

/**
 * Repara un diario leído de una partida: descarta lo que no tenga la forma esperada,
 * conserva los campos desconocidos (de versiones futuras) y no toca el original.
 */
export function hydrateJournal(raw: unknown): JournalState {
  const base = blankJournal();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<JournalState> & Record<string, unknown>;
  const out: JournalState & Record<string, unknown> = { ...structuredClone(r), ...base };
  out.schemaVersion = typeof r.schemaVersion === 'number' ? Math.max(r.schemaVersion, JOURNAL_SCHEMA) : JOURNAL_SCHEMA;
  if (Array.isArray(r.rewards)) out.rewards = [...new Set(r.rewards.filter((x) => typeof x === 'string'))];
  if (r.species && typeof r.species === 'object') {
    for (const [k, v] of Object.entries(r.species)) if (validId(k) && (v === 'observed' || v === 'documented')) out.species[k] = v;
  }
  if (r.expeditions && typeof r.expeditions === 'object') {
    for (const [k, v] of Object.entries(r.expeditions)) if (validId(k) && Number.isSafeInteger(v) && (v as number) > 0) out.expeditions[k] = v as number;
  }
  if (Array.isArray(r.completed)) out.completed = [...new Set(r.completed.filter(validId))];
  return out;
}

export interface Outcome {
  state: JournalState;
  xp: number;
  /** Lo que el juego debe anunciar (en orden). */
  notes: { kind: 'observed' | 'documented' | 'poi' | 'expedition'; id: string; xp: number }[];
}

const available = (q: Expedition, s: JournalState, mode: JournalMode) =>
  q.modes.includes(mode) && !s.completed.includes(q.id) && (q.after ?? []).every((a) => s.completed.includes(a));

/** Aplica un evento ya confirmado por el juego. Si no cambia nada, devuelve el mismo estado. */
export function applyEvent(current: JournalState, ev: JournalEvent, mode: JournalMode, catalog: readonly Expedition[] = EXPEDITIONS): Outcome {
  const none: Outcome = { state: current, xp: 0, notes: [] };
  if (mode === 'genesis' || !validId(ev.targetId)) return none;
  const qty = ev.quantity ?? 1;
  if (!Number.isSafeInteger(qty) || qty < 1 || qty > 1000) return none;

  const s = structuredClone(current);
  const out: Outcome = { state: s, xp: 0, notes: [] };
  const award = (rewardId: string, xp: number, kind: Outcome['notes'][number]['kind'], id: string) => {
    if (s.rewards.includes(rewardId)) return false;
    s.rewards.push(rewardId);
    out.xp += xp;
    out.notes.push({ kind, id, xp });
    return true;
  };

  switch (ev.type) {
    case 'species.observed':
      if (!s.species[ev.targetId]) s.species[ev.targetId] = 'observed';
      award(`species:observe:${ev.targetId}`, JOURNAL_XP.observed, 'observed', ev.targetId);
      break;
    case 'species.documented':
      // Primero hay que haberla visto (no se documenta lo que no se ha encontrado).
      if (!s.species[ev.targetId]) return none;
      s.species[ev.targetId] = 'documented';
      award(`species:document:${ev.targetId}`, JOURNAL_XP.documented, 'documented', ev.targetId);
      break;
    case 'poi.discovered':
      award(`poi:${ev.targetId}`, JOURNAL_XP.poi, 'poi', ev.targetId);
      break;
    default:
      break;
  }

  // Expediciones: solo cuentan las que ya estaban disponibles antes del evento.
  const before = catalog.filter((q) => available(q, current, mode));
  for (const q of before) {
    const o = q.objective;
    if (o.type !== ev.type || o.targetId !== ev.targetId) continue;
    const add = ev.type === 'resource.collected' ? qty : 1;
    const v = Math.min(o.count, (s.expeditions[q.id] ?? 0) + add);
    s.expeditions[q.id] = v;
    if (v >= o.count) {
      delete s.expeditions[q.id];
      s.completed.push(q.id);
      award(`expedition:${q.id}`, q.rewardXp, 'expedition', q.id);
    }
  }

  const changed = out.xp > 0 || JSON.stringify(s) !== JSON.stringify(current);
  return changed ? out : none;
}

/** Expediciones que se pueden hacer ahora (todas; ninguna caduca). */
export function availableExpeditions(s: JournalState, mode: JournalMode, catalog: readonly Expedition[] = EXPEDITIONS) {
  return catalog.filter((q) => available(q, s, mode));
}

/**
 * Tres sugerencias: una de historia, una de habilidad y una de exploración si las hay
 * (si no, las siguientes disponibles). No dependen de la fecha ni de la hora real.
 */
export function suggestedExpeditions(s: JournalState, mode: JournalMode, catalog: readonly Expedition[] = EXPEDITIONS): Expedition[] {
  const list = availableExpeditions(s, mode, catalog);
  const pick: Expedition[] = [];
  for (const kind of ['historia', 'habilidad', 'exploracion'] as const) {
    const q = list.find((x) => x.kind === kind && !pick.includes(x));
    if (q) pick.push(q);
  }
  for (const q of list) if (pick.length < 3 && !pick.includes(q)) pick.push(q);
  return pick;
}

/** Progreso de una expedición (0 … count). */
export function expeditionProgress(s: JournalState, q: Expedition) {
  return s.completed.includes(q.id) ? q.objective.count : s.expeditions[q.id] ?? 0;
}

/**
 * Partidas anteriores a la Dinopedia: los dinosaurios que ya estaban descubiertos
 * se marcan como avistados SIN volver a dar experiencia (ya se dio en su día).
 */
export function adoptLegacyDiscoveries(s: JournalState, speciesIds: string[], regionIds: string[]): JournalState {
  const n = structuredClone(s);
  for (const id of speciesIds) {
    if (!validId(id)) continue;
    if (!n.species[id]) n.species[id] = 'observed';
    const r = `species:observe:${id}`;
    if (!n.rewards.includes(r)) n.rewards.push(r);
  }
  for (const id of regionIds) {
    const r = `poi:${id}`;
    if (validId(id) && !n.rewards.includes(r)) n.rewards.push(r);
  }
  return n;
}
