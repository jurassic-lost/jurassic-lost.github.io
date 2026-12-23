import * as THREE from 'three';
import type { Game } from '../core/Game';
import type { Dinosaur } from '../creatures/Dinosaur';
import { speciesByGameName, type SpeciesEntry } from './catalog';

const MAX_DIST = 45;
const MIN_DOT = 0.9; // el animal tiene que estar más o menos en el centro de la pantalla

/**
 * Cámara de fotos del explorador (virtual: no usa la cámara del teléfono ni guarda imágenes).
 * Con un dinosaurio ya avistado delante, se puede hacer una foto (R o 📷) que completa su ficha.
 */
export class PhotoCamera {
  target: { dino: Dinosaur; species: SpeciesEntry } | null = null;
  private readonly btn = document.getElementById('btn-photo');
  private readonly flash = document.getElementById('photo-flash');
  private readonly v = new THREE.Vector3();
  private readonly fwd = new THREE.Vector3();
  private hinted = false;
  private tapped = false;
  /** Margen para que el botón no parpadee si el animal sale un instante del encuadre. */
  private grace = 0;

  constructor() {
    // Botón 📷: funciona con el dedo y con el ratón.
    this.btn?.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.tapped = true; });
  }

  update(game: Game, dt: number) {
    const s = game.session;
    const prev = this.target;
    this.target = null;
    if (s && s.mode !== 'genesis' && !game.resting && !game.buildings.placing) {
      game.camera.getWorldDirection(this.fwd);
      let best = -1;
      for (const d of game.dinos) {
        if (d.down) continue;
        const sp = speciesByGameName(d.cfg.name);
        if (!sp || !s.journal.species[sp.id]) continue;
        this.v.copy(d.position).setY(d.position.y + d.cfg.bodyHeight * d.cfg.scale * 0.5).sub(game.camera.position);
        const dist = this.v.length();
        if (dist > MAX_DIST) continue;
        const dot = this.v.normalize().dot(this.fwd);
        if (dot < MIN_DOT) continue;
        // Prioridad: las fichas que faltan, y lo más centrado.
        const score = dot + (s.journal.species[sp.id] === 'documented' ? 0 : 1);
        if (score > best) { best = score; this.target = { dino: d, species: sp }; }
      }
    }
    if (this.target) this.grace = 0.6;
    else if (prev && s && (this.grace -= dt) > 0 && !prev.dino.down && prev.dino.position.distanceTo(game.camera.position) < MAX_DIST + 5) this.target = prev;
    const show = !!this.target;
    this.btn?.classList.toggle('hidden', !show);
    if (this.btn && this.target) this.btn.title = `Foto: ${this.target.species.name} (R)`;
    if (show && !this.hinted && s && s.journal.species[this.target!.species.id] !== 'documented') {
      this.hinted = true;
      game.hud.toast(`📷 Pulsa ${game.isTouch ? '📷' : 'R'} para fotografiar al ${this.target!.species.name} y completar su ficha`);
    }
    const tap = this.tapped;
    this.tapped = false;
    if (game.input.consume('photo') || tap) this.shoot(game);
  }

  private shoot(game: Game) {
    const t = this.target, s = game.session;
    if (!t || !s) return;
    game.audio.click(0.25);
    game.audio.beep(1800, 0.04, 0.08);
    if (this.flash) { this.flash.classList.remove('on'); void this.flash.offsetWidth; this.flash.classList.add('on'); }
    if (s.journal.species[t.species.id] === 'documented') {
      game.hud.toast(`📸 Otra foto del ${t.species.name}. Su ficha ya está completa.`);
      return;
    }
    s.journalEvent(game, { type: 'species.documented', targetId: t.species.id });
    void game.save('mission');
  }
}
