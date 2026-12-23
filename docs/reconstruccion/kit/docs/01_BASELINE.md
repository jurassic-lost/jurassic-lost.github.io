# 01 — Auditoría de referencia (23/12/2026)

Referencia pública: https://github.com/jurassic-lost/jurassic-lost.github.io · main 7f1e07d observado. Juego https://jurassic-lost.github.io. Se vieron README, árbol src y títulos/descripciones de commits. No se ejecutó el juego ni se verificó cada línea de código. El README tiene secciones históricas que pueden contradecir cambios recientes (guardado localStorage vs IndexedDB; T-rex invencible vs vencible; modelos originales vs activos CC0/Pixabay). Priorizar código y tests reales.

## Observado
- Three.js + TypeScript + Vite. Node 18+ citado, probado 22. Scripts dev, build, build:single, typecheck; test:names. 3 perfiles locales.
- Selva 640×640, ~10.000 plantas instanciadas, terreno y colisiones propias, cámara orbital, animación procedural/rigged, calidad baja/media/alta, ciclo día/noche de 20 min.
- Recursos madera, piedra, hojas y fibra; refugio documentado 10 madera / 6 hojas / 4 fibra, descanso, respawn en refugio, inventario, supervivencia.
- IndexedDB src/profile/persistence.ts: revisiones, schemaVersion, copia previa, posición segura. Guardado cada 60 s, al fabricar, completar objetivo, pausa, menú, ocultar.
- Kiro: commit a566f701d06bb08dcde1d02f22b4e94ff0e0092a implementa rescate de lianas, 3 bayas, collar CRONOS K-1R0, seguir, advertir, acariciar y regresar a refugio. Sigue «Los fragmentos del tiempo». NO rehacer.
- Génesis: commit 51d25e54a0decdd5a63deefd3ede2c8c9489e16c; docs/genesis, src/genesis, M01–M05; own save <perfil>~genesis, propuesta SaveGame v2. NO fusionar con isla sin auditoría.
- Historia y mundo abierto con guardados separados (<perfil>~abierto). Salas 5 letras, 6 jugadores, PeerJS/WebRTC, sin chat libre, dinosaurios no sincronizados. Mantener web legado; Android familia offline inicialmente.
- Últimos cambios incluyen volcán, pantanos, troncos, mapa fog-of-war, botón ataque táctil.
- Assets CC0 Quaternius, Poly Haven/ambientCG, Pixabay audio; revisar CREDITOS.txt específicos, Mixamo y GLB aportados. No asumir licencia de recursos añadidos.
- README reporta pruebas automatizadas, no rendimiento físico. Verifica el comando real al principio.
 
## Adaptación por módulo observado
| Directorio | Preservar | Extensión/adaptador |
|---|---|---|
| main.ts | arranque, perfiles, modos | router de hub y carga, flags de plataforma |
| core | Game, Input, Collision, Objectives, Settings | composición y eventos post-transacción |
| profile | filtros nombres, persistence, auth futuro | snapshot versionado, migration registry, progreso compartido |
| world | Terrain, Vegetation, InstancedChunks, DayNight, Atmosphere, Particles, props | RegionRegistry + POI + evento de mundo |
| player | Player, CharacterModel, RiggedModel, ThirdPersonCamera | acciones semánticas, cámaras foto |
| creatures | Dinosaur, species.ts, dinoModels, quatModels, Kiro real | observación, temperamento amable, confianza |
| items | inventario, Collectibles, catálogo | recetas, ítems no combate |
| building | Buildings.ts y refugio | planos, validación, colocar/mover/deshacer |
| combat | defensa existente | disuasión/escape seguro; eliminar incentivos caza en Android |
| survival | indicadores y descanso | dificultad, pausas, pérdida nula en modo amable |
| story | Story, NightAmbience, intro | capítulos versionados, misterio no terror |
| genesis | campaña M01–M05 | congelar, adaptar menú conservando modo propio |
| net | salas PeerJS | interfaz NetworkPort + OfflineNetwork en Android |
| ui | HUD, TouchControls CSS | componentes DOM legibles; HUD y hub distintos |
| audio | AudioManager | niveles, voz opcional, fallback sintetizado |
 
## Regresión mínima
Ejecutar build, typecheck, test:names, tests/e2e-profiles.cjs, e2e-shelter.cjs, e2e-story.cjs, e2e-old-save.cjs, e2e-kiro.cjs, e2e-genesis.cjs, e2e-combat.cjs, e2e-multiplayer.cjs (verificar existencia y precondiciones). Registrar fallos preexistentes antes de editar. No modificar tests históricos para ocultarlos.
