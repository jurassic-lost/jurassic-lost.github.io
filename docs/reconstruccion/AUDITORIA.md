# Fase 0 — Auditoría (23 de diciembre de 2026)

Punto de partida para aplicar el kit de reconstrucción (`docs/reconstruccion/kit/`, hecho con ChatGPT) sobre el juego real.

## Estado del repositorio

- Rama de partida: `main` en `7f1e07d` («Botón de ataque táctil en la esquina de abajo a la derecha»), el mismo commit que vio el kit.
- Trabajo de esta fase en la rama `claude/project-thread-ca7cn6` (el entorno no permite otra). **No se ha tocado `main` ni el juego publicado.**
- Dependencias: three 0.169.0, peerjs 1.5.5, vite 5.4.10, typescript 5.6.3, @types/three 0.169.0, peer 1.0.2 (solo pruebas). Node 22.24 en las pruebas.

## Lo que el kit suponía y cómo es de verdad

| El kit dice | En el código real | Decisión |
|---|---|---|
| Añadir experiencia y niveles | Ya existen: `stats.xp` por partida y `levelFor()` en `src/profile/experience.ts` (100 XP el nivel 2, +25 % cada nivel) | Se mantiene la curva actual para no cambiar el nivel de nadie. La curva del kit (80 + 10 × nivel) queda para cuando se definan los desbloqueos por nivel. |
| XP por perfil (compartida entre modos) | La XP va dentro de cada partida (historia, `~abierto` y `~genesis` por separado) | Se mantiene por partida. Compartirla exigiría migrar partidas: se deja para una fase con fixtures de partidas reales. |
| Dinopedia desde cero | Ya había `stats.dinosDiscovered` (nombres en español) y 30 XP por dinosaurio nuevo | La Dinopedia adopta esa lista: las partidas antiguas conservan sus dinosaurios **sin volver a cobrar XP**. |
| Regiones `selva`, `valle`… | Las regiones reales son `claro`, `lago`, `gigantes`, `helechos`, `compis`, `tirano`, `este`, `oeste`, `norte`, `sur` y `selva` (`src/world/regions.ts`) | Las expediciones usan los ids reales. |
| Recursos `madera`, `piedra`… | Los ids reales son `wood`, `stone`, `fiber`, `leaves`, `berries` (`src/items/items.ts`) | Se usan los ids reales. |
| Especies `ceratosaurus`, etc. | `species.ts` usa nombres (`Triceratops`, `Apatosaurio`, `Alosaurio`…), sin id | Catálogo nuevo `src/progress/catalog.ts` con id estable + `gameName` para enlazar. |
| Guardado con `schemaVersion` y migraciones | `GameSave` v1 en IndexedDB, copia `current` + `backup`, `migrateSave()` vacío | El diario es un campo **opcional y aditivo** (`journal`); no hace falta subir la versión ni migrar. Se repara si llega dañado y conserva campos desconocidos. |
| Kiro: rescate con lianas, 3 bayas, seguir, avisar, acariciar | Existe así (`src/story/Kiro.ts`, `Story.ts`) | No se toca. Llevarlo al refugio ahora también cuenta como expedición. |
| Génesis con su propia partida | Existe (`<perfil>~genesis`) | El diario no hace nada en Génesis. |

## Pruebas antes de cambiar nada (commit `7f1e07d`)

Navegador sin tarjeta gráfica (SwiftShader, unos 2 fotogramas por segundo).

| Prueba | Resultado |
|---|---|
| `npm run typecheck` | correcto |
| `npm run build` | correcto |
| `npm run test:names` | 26 buenos, 39 malos, 0 fallos |
| `e2e-profiles` | 27 de 27 |
| `e2e-shelter` | 23 de 23 |
| `e2e-story` | 17 correctas y luego **se detiene** con `TypeError: object null is not iterable` después de «Se puede recoger la pieza metálica» (fallo del propio script de prueba). Con los cambios de la entrega 1 pasó entero (24 de 24), así que parece intermitente |
| `e2e-kiro` | 17 correctas, **1 fallo que ya existía**: «Kiro chilla cuando hay un depredador cerca» |
| `e2e-combat` | 11 de 11 |
| `e2e-genesis` | 18 de 18 |
| `e2e-multiplayer`, `e2e-old-save` | no ejecutadas: necesitan un servidor PeerJS local y una versión antigua publicada en el puerto 5190 |

## Riesgos anotados

- **Nombre «Jurassic»**: parecido a marcas de Universal. Puede hacer que Google Play rechace la app. Lo tiene que decidir Ivan.
- **PeerJS con niños**: en la versión de Android hay que quitar el multijugador al compilar (el kit lo pide y es lo más seguro).
- **Terror del capítulo 1**: hay que suavizarlo a misterio para la clasificación familiar.
- **Combate y carne de dinosaurio**: el kit pide no premiar matar animales. Hoy los dinosaurios sueltan carne al vencerlos. Pendiente de decidir para la versión familiar.
- **Fallos que ya existían**: `e2e-kiro` («Kiro chilla cuando hay un depredador cerca») y el corte intermitente de `e2e-story`. Arreglarlos antes de cambiar la historia.

## Pruebas después de la entrega 1

perfiles 27/27 · refugio 23/23 · historia 24/24 · Kiro 17/18 (el mismo fallo de antes) · combate 11/11 · Génesis 18/18 · diario nuevo 21/21 en el navegador y 21/21 de lógica · typecheck, build y filtro de nombres correctos.
