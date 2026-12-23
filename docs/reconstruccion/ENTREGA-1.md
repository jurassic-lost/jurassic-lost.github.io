# Entrega 1 — Diario del explorador (Dinopedia, fotos y expediciones)

Primera parte jugable del kit de reconstrucción («vertical slice»): ver una especie → ficha y XP → foto → expedición completada → guardar → volver a abrir sin perder ni duplicar nada.

## Qué hay nuevo en el juego

- **Dinopedia** (menú de pausa → 📖 Dinopedia): 10 especies. Cada una empieza como «???», pasa a **avistada** al acercarte y a **ficha completa** al hacerle una foto. La ficha muestra qué comía, la época real, el tamaño, un dato curioso comprobado y un consejo para la isla.
- **Cámara de fotos** (botón 📷 o tecla R): aparece cuando miras a un dinosaurio que ya has avistado. Es virtual: no pide permisos ni guarda imágenes.
- **Expediciones** (menú de pausa → 🎒 Expediciones): 16 encargos opcionales (recoger, construir, explorar regiones, fotografiar, llevar a Kiro al refugio). Siempre hay 3 sugeridas: una de historia, una de habilidad y una de exploración. **Ninguna caduca**, no hay temporizadores ni rachas, y la recompensa se ve antes de empezar.
- La experiencia de cada cosa se da **una sola vez**, aunque se repita, se recargue la partida o se cierre el navegador (registro de recompensas en la partida).

## Archivos

| Archivo | Qué hace |
|---|---|
| `src/progress/journal.ts` | Lógica pura del diario (sin Three.js ni DOM): eventos, registro de recompensas, expediciones, sugerencias, reparación de diarios dañados y adopción de partidas antiguas. |
| `src/progress/catalog.ts` | Datos: 10 fichas de especies y 16 expediciones, con los ids reales del juego. |
| `src/progress/PhotoCamera.ts` | Cámara de fotos en el mundo 3D (botón, tecla R, destello). |
| `src/ui/JournalScreen.ts` | Pantallas de Dinopedia y Expediciones. |
| `src/profile/session.ts` | `journalEvent()`: único punto por el que el juego avisa al diario. Avistar dinosaurios y descubrir regiones pasan por aquí (misma XP que antes, ahora sin poder duplicarse). |
| `src/profile/types.ts` | Campo opcional `journal` en la partida. |
| `src/core/Game.ts` | Avisa al diario al recoger, al terminar el refugio y al llevar a Kiro a casa. |
| `tests/journal.test.ts` | 21 pruebas de la lógica (`npm run test:journal`). |
| `tests/e2e-journal.cjs` | 21 pruebas en el navegador del recorrido completo, con capturas a 1280×720 y 915×412. |

## Cambios respecto al kit (y por qué)

- XP y curva de niveles: se mantienen las actuales (ver `AUDITORIA.md`).
- Las cantidades de XP del kit (50–250) se bajaron a la escala actual (30–120) para que el ritmo de niveles no cambie de golpe.
- Fotos: el kit pedía «observación segura»; aquí basta con tener al animal centrado a menos de 45 m. La distancia mínima se puede añadir si en las pruebas con niños se acercan demasiado.

## Pruebas

Ver los resultados en `AUDITORIA.md` (antes) y en el mensaje de la entrega (después).

## Lo que falta del kit (siguientes entregas)

2. Kiro con niveles de confianza, base con más construcciones y modo de dificultad amable.
3. Capítulos 3–5, puntos de interés, logros.
4. Modos Creativo y Naturalista, fósiles, museo, eventos.
5. Versión Android (Capacitor) sin red ni multijugador, funcionando sin internet.
6. Pruebas cerradas en Google Play.
