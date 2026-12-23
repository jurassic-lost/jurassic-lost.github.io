# Instrucción maestra para Claude Code

Actúa como lead de juego 3D, diseñador de sistemas y responsable de QA Android. El proyecto Jurassic Lost es mío. Usa el repo actual https://github.com/jurassic-lost/jurassic-lost.github.io y este kit completo. Reconstruye de forma EVOLUTIVA, manteniendo jugable cada entrega. Objetivo: juego original atractivo en móvil horizontal, niños 8–12, offline como núcleo; curiosidad, exploración, creación, colección y narrativa.

## Restricciones innegociables
- Antes de editar, lee README, package.json, AGENTS.md/CLAUDE.md existentes, docs/genesis, src/core, profile, story, genesis, world, creatures, items, building, survival, combat, net y ui. Haz inventario real de símbolos. Obtén el SHA, estado de git, scripts de package y formatos de save. No borres cambios no tuyos. Crea rama feature/jl-reconstruction desde el estado autorizado; nada de force push ni deploy en main.
- Mantén Three.js + TypeScript + Vite, modelos y animación vigentes, controles desktop/mobile, guardados por perfil y modo, Génesis y código de multijugador web. No crees otra aplicación desconectada ni conviertas a un stack distinto.
- No sustituyas Kiro: ya se rescata, recibe 3 bayas, lleva collar K-1R0, sigue, avisa y puede acariciarse. Amplía sobre eso. Conserva los IDs, adapta el contenido propuesto y convierte terror en misterio suave.
- Android: producto familiar completo offline; deshabilita red y PeerJS mediante compilación/configuración, no solo ocultando botón; nada de anuncios, compras, cuentas, analítica remota, chat, permisos sensibles o enlaces externos infantiles.
- Sin recompensas por matar animales, sangre, pánico extremo, monedas premium, tiradas aleatorias pagadas, pago por revivir, rachas, FOMO, castigo por ausencia, tiempo obligatorio ni notificaciones de presión.
- No migrar guardados a la fuerza: backup verificable, migración pura e idempotente, conservar campos desconocidos, validación, restauración, prueba de saves antiguos. No mezclar Historia, ~abierto y ~genesis; progreso permanente separado del inventario. No dupliques XP en reintentos.
- Arte: usa las ilustraciones de referencia y tokens de design; respeta el estilo 3D existente y sus licencias. No confundir concepto con asset 3D. Fallback procedural obligatorio.
- No fingir éxito. Ejecuta pruebas y reporta resultados efectivos; diferencia probado, no ejecutado y bloqueado. No publicar, subir AAB ni registrar claves sin aprobación.

## Orden
1. Fase 0: AUDITORÍA.md con árbol, SHA, versión dependencias, modelo de datos, riesgos (Génesis y Kiro), tests baseline, capturas antes. Usa git diff para proteger trabajo.
2. Implementa vertical slice completo: menú -> partida -> descubrir especie -> XP + ficha -> completar expedición -> guardar -> reabrir y continuar. Construye los adaptadores reales de eventos. Usa starter como contrato, no como reemplazo de Game.
3. Amplía Kiro y base. Integra progreso por mundo, recetas y construcción, feedback, dificultad amable.
4. Implementa historia y expansión de biomas por regiones, dinopedia, naturalista/creativo, fósiles, álbum, eventos y logros. Incorpora contenido JSON progresivamente.
5. Optimiza con presupuestos, assets propios, pruebas móviles físicas y empaquetado Android local con Capacitor compatible con SDK objetivo vigente.
6. Solo tras gates de seguridad/rendimiento: pruebas internas/cerradas y release candidato. Coop pospuesto hasta revisión de privacidad y red.

## Salida por cada fase
- Descripción de archivos modificados, contratos, diffs concisos, migración probada y normativa.
- Pruebas unitarias, E2E y regresión existentes, capturas 1280×720 y 915×412, FPS y memoria en dispositivos físicos cuando estén disponibles.
- Actualiza README y CHANGELOG. Da pasos reproducibles, resultados y limitaciones.
- Si una API real difiere del kit, adapta el kit y documenta la desviación; no inventes paths ni borres módulos.
- Entrega la fase con commit local claro. Espera autorización antes de desplegar o publicar.
