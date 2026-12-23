/**
 * Catálogos de la Dinopedia y de las expediciones (datos, sin lógica).
 * Los ids son estables: nunca se renombran, porque van dentro de las partidas.
 * Adaptado del kit de reconstrucción (content/species.json y expeditions.json)
 * a los nombres e ids reales del juego (species.ts, regions.ts, items.ts).
 */
import type { EventType, JournalMode } from './journal';

export interface SpeciesEntry {
  /** Id estable (va en la partida). */
  id: string;
  /** Nombre que usa species.ts (cfg.name), para reconocer al animal en el mundo. */
  gameName: string;
  name: string;
  icon: string;
  diet: 'herbívoro' | 'carnívoro' | 'omnívoro';
  period: string;
  size: string;
  /** Dato real y comprobable, en lenguaje para niños. */
  fact: string;
  /** Consejo de comportamiento en el juego (ficción). */
  tip: string;
}

export const SPECIES: SpeciesEntry[] = [
  { id: 'triceratops', gameName: 'Triceratops', name: 'Triceratops', icon: '🦏', diet: 'herbívoro', period: 'Cretácico tardío (hace 68–66 millones de años)', size: 'Hasta 9 m de largo',
    fact: 'Su nombre significa «cara con tres cuernos». La gola ósea de su cabeza podía medir más de 1 m.', tip: 'Es tranquilo, pero si te acercas mucho a su grupo te avisa bajando los cuernos.' },
  { id: 'apatosaurus', gameName: 'Apatosaurio', name: 'Apatosaurio', icon: '🦕', diet: 'herbívoro', period: 'Jurásico tardío (hace 152–151 millones de años)', size: 'Más de 20 m de largo',
    fact: 'Fue uno de los animales terrestres más grandes. Tragaba plantas sin masticar.', tip: 'Es pacífico. Camina despacio por las llanuras.' },
  { id: 'stegosaurus', gameName: 'Estegosaurio', name: 'Estegosaurio', icon: '🦎', diet: 'herbívoro', period: 'Jurásico tardío (hace 155–145 millones de años)', size: 'Unos 9 m de largo',
    fact: 'Tenía placas en el lomo y cuatro púas en la cola. Su cerebro era muy pequeño para un cuerpo tan grande.', tip: 'Defiende su espacio moviendo la cola con púas: obsérvalo desde lejos.' },
  { id: 'iguanodon', gameName: 'Iguanodonte', name: 'Iguanodonte', icon: '🦖', diet: 'herbívoro', period: 'Cretácico temprano (hace 126–122 millones de años)', size: 'Unos 10 m de largo',
    fact: 'Tenía un pulgar con forma de pincho. Fue uno de los primeros dinosaurios que se descubrieron, en 1825.', tip: 'Es asustadizo: si corres hacia él, huye.' },
  { id: 'compsognathus', gameName: 'Compsognathus', name: 'Compsognathus', icon: '🐓', diet: 'carnívoro', period: 'Jurásico tardío (hace 150 millones de años)', size: 'Como un pavo (1 m)',
    fact: 'Era tan pequeño que comía lagartijas e insectos. Vivía en islas.', tip: 'Van en grupo y son curiosos. No suelen ser peligrosos.' },
  { id: 'tyrannosaurus', gameName: 'Tiranosaurio', name: 'Tiranosaurio rex', icon: '🦖', diet: 'carnívoro', period: 'Cretácico tardío (hace 68–66 millones de años)', size: 'Hasta 12 m de largo',
    fact: 'Tenía una de las mordidas más fuertes que se conocen. Sus brazos eran cortos pero muy musculosos.', tip: 'Tiene su territorio al suroeste. Agáchate y aléjate en silencio.' },
  { id: 'allosaurus', gameName: 'Alosaurio', name: 'Alosaurio', icon: '🦖', diet: 'carnívoro', period: 'Jurásico tardío (hace 155–145 millones de años)', size: 'Unos 9 m de largo',
    fact: 'Tenía pequeñas crestas sobre los ojos y dientes curvos con borde de sierra.', tip: 'Caza de noche: duerme en tu refugio.' },
  { id: 'ceratosaurus', gameName: 'Ceratosaurio', name: 'Ceratosaurio', icon: '🦖', diet: 'carnívoro', period: 'Jurásico tardío (hace 153–148 millones de años)', size: 'Unos 6 m de largo',
    fact: 'Tenía un cuerno sobre la nariz y una fila de placas pequeñas en la espalda.', tip: 'Ronda los bosques de noche.' },
  { id: 'torvosaurus', gameName: 'Torvosaurio', name: 'Torvosaurio', icon: '🦖', diet: 'carnívoro', period: 'Jurásico tardío (hace 153–148 millones de años)', size: 'Unos 10 m de largo',
    fact: 'Fue uno de los mayores cazadores de su época. Se han encontrado fósiles en América y en Portugal.', tip: 'Es de los más fuertes: escóndete en el refugio.' },
  { id: 'megalosaurus', gameName: 'Megalosaurio', name: 'Megalosaurio', icon: '🦖', diet: 'carnívoro', period: 'Jurásico medio (hace 166 millones de años)', size: 'Unos 6 m de largo',
    fact: 'Fue el primer dinosaurio con nombre científico, en 1824, en Inglaterra.', tip: 'Sale a cazar cuando oscurece.' },
];

export const speciesById = (id: string) => SPECIES.find((s) => s.id === id);
export const speciesByGameName = (name: string) => SPECIES.find((s) => s.gameName === name);

export interface Expedition {
  id: string;
  title: string;
  icon: string;
  text: string;
  /** Qué hay que hacer: tipo de evento, objetivo lógico y cuántas veces. */
  objective: { type: EventType; targetId: string; count: number };
  /** Experiencia fija y conocida de antemano. */
  rewardXp: number;
  /** Expediciones que hay que terminar antes (cadena opcional, nunca caduca). */
  after?: string[];
  modes: JournalMode[];
  /** Tipo de sugerencia: historia, habilidad corta o exploración. */
  kind: 'historia' | 'habilidad' | 'exploracion';
}

const BOTH: JournalMode[] = ['historia', 'abierto'];

export const EXPEDITIONS: Expedition[] = [
  { id: 'q_madera', title: 'Madera para el camino', icon: '🪵', text: 'Recoge 10 trozos de madera.', objective: { type: 'resource.collected', targetId: 'wood', count: 10 }, rewardXp: 40, modes: BOTH, kind: 'habilidad' },
  { id: 'q_triceratops', title: 'Naturalista principiante', icon: '📸', text: 'Haz una foto a un triceratops para su ficha.', objective: { type: 'species.documented', targetId: 'triceratops', count: 1 }, rewardXp: 60, modes: BOTH, kind: 'exploracion' },
  { id: 'q_refugio', title: 'Un lugar seguro', icon: '🛖', text: 'Construye un refugio.', objective: { type: 'building.placed', targetId: 'shelter', count: 1 }, rewardXp: 60, modes: BOTH, kind: 'historia' },
  { id: 'q_lago', title: 'El lago esmeralda', icon: '💧', text: 'Encuentra el lago esmeralda.', objective: { type: 'poi.discovered', targetId: 'lago', count: 1 }, rewardXp: 40, modes: BOTH, kind: 'exploracion' },
  { id: 'q_piedra', title: 'Piedras de río', icon: '🪨', text: 'Recoge 8 piedras.', objective: { type: 'resource.collected', targetId: 'stone', count: 8 }, rewardXp: 40, modes: BOTH, kind: 'habilidad' },
  { id: 'q_helechos', title: 'Señales en la selva', icon: '🌿', text: 'Entra en el bosque de helechos.', objective: { type: 'poi.discovered', targetId: 'helechos', count: 1 }, rewardXp: 40, modes: BOTH, kind: 'exploracion' },
  { id: 'q_kiro', title: 'Amigos para la aventura', icon: '🐾', text: 'Lleva a Kiro a tu refugio.', objective: { type: 'companion.helped', targetId: 'kiro_home', count: 1 }, rewardXp: 80, modes: ['historia'], kind: 'historia', after: ['q_refugio'] },
  { id: 'q_gigantes', title: 'Tierra de gigantes', icon: '🦕', text: 'Llega a la llanura de los gigantes.', objective: { type: 'poi.discovered', targetId: 'gigantes', count: 1 }, rewardXp: 50, modes: BOTH, kind: 'exploracion', after: ['q_lago'] },
  { id: 'q_apatosaurio', title: 'Cuello largo', icon: '📸', text: 'Fotografía a un apatosaurio.', objective: { type: 'species.documented', targetId: 'apatosaurus', count: 1 }, rewardXp: 70, modes: BOTH, kind: 'exploracion', after: ['q_gigantes'] },
  { id: 'q_fibra', title: 'Cuerdas de la selva', icon: '🌾', text: 'Recoge 6 fibras.', objective: { type: 'resource.collected', targetId: 'fiber', count: 6 }, rewardXp: 40, modes: BOTH, kind: 'habilidad', after: ['q_madera'] },
  { id: 'q_estegosaurio', title: 'Placas y púas', icon: '📸', text: 'Fotografía a un estegosaurio (desde lejos).', objective: { type: 'species.documented', targetId: 'stegosaurus', count: 1 }, rewardXp: 70, modes: BOTH, kind: 'exploracion', after: ['q_triceratops'] },
  { id: 'q_iguanodonte', title: 'El pulgar de pincho', icon: '📸', text: 'Fotografía a un iguanodonte sin asustarlo.', objective: { type: 'species.documented', targetId: 'iguanodon', count: 1 }, rewardXp: 70, modes: BOTH, kind: 'exploracion', after: ['q_triceratops'] },
  { id: 'q_compis', title: 'La hondonada', icon: '🐓', text: 'Visita la hondonada de los compis.', objective: { type: 'poi.discovered', targetId: 'compis', count: 1 }, rewardXp: 50, modes: BOTH, kind: 'exploracion', after: ['q_helechos'] },
  { id: 'q_hojas', title: 'Techo verde', icon: '🍃', text: 'Recoge 12 hojas grandes.', objective: { type: 'resource.collected', targetId: 'leaves', count: 12 }, rewardXp: 40, modes: BOTH, kind: 'habilidad', after: ['q_refugio'] },
  { id: 'q_norte', title: 'Selva alta', icon: '🧭', text: 'Explora la selva alta del norte.', objective: { type: 'poi.discovered', targetId: 'norte', count: 1 }, rewardXp: 60, modes: BOTH, kind: 'exploracion', after: ['q_gigantes'] },
  { id: 'q_rex', title: 'El rey de la isla', icon: '📸', text: 'Fotografía al tiranosaurio… ¡sin que te vea!', objective: { type: 'species.documented', targetId: 'tyrannosaurus', count: 1 }, rewardXp: 120, modes: BOTH, kind: 'exploracion', after: ['q_estegosaurio'] },
];
