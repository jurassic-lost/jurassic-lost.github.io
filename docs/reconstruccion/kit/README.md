# JURASSIC LOST — Reconstrucción evolutiva / Kit para Claude Code
**Fecha:** 23 de diciembre de 2026 · **Objetivo:** desarrollar una versión Android y web original, familiar y de calidad, sin perder las partidas ni reescribir indiscriminadamente el motor.

## Empieza aquí
1. Abre el repositorio https://github.com/jurassic-lost/jurassic-lost.github.io en Claude Code.
2. Descomprime este kit fuera del repositorio inicialmente. Adjunta la carpeta completa.
3. Pega `PROMPT_CLAUDE.md`. Primero exige auditoría y pruebas de baseline; después implementa por fases.
4. Abre `prototype/index.html` localmente (sin servidor). Es una demostración conceptual de menú, expediciones, Dinopedia, perfil, campamento y modos; no es el juego ni toca tus partidas.
5. Consulta `assets/concept/` y `design/ART_BIBLE.md`. El arte es referencia original de dirección; no representa capturas ni modelos GLB terminados.
6. `content/` contiene catálogos JSON versionados para usar como datos iniciales y adaptar a los IDs reales.
7. `starter/` contiene un núcleo TypeScript de dominio independiente, sin Three.js, para integrar mediante adaptadores; no sobreescribir src/ a ciegas.
8. `tests/` contiene pruebas de referencia ejecutables en Node 22.6+ (Node 23+ recomendado) y aceptación de integración.

## Qué buscamos
Una aventura premium de misterio, exploración, supervivencia amable, amistad con Kiro y construcción. El niño vuelve porque quiere descubrir y crear, nunca por presión, castigo, rachas ni caducidad de recompensas. Primer lanzamiento offline, sin cuentas, anuncios, compras ni conexión PeerJS obligatoria. Web existente se mantiene compatible.

## Índice
- docs/01_BASELINE.md — evidencia del proyecto real y mapa de integración
- docs/02_GDD.md — mecánicas, modos, capítulos, prioridad
- docs/03_ARCHITECTURE.md — arquitectura, contratos y persistencia
- docs/04_IMPLEMENTATION.md — fases, entregables, pruebas y riesgos
- docs/05_ANDROID_FAMILIES.md — publicación y seguridad
- design/ART_BIBLE.md — sistema de arte y producción
- design/UI_SPEC.md — UX, móvil, HUD, navegación y accesibilidad
- design/ASSET_MANIFEST.md — arte incluido y pendientes 3D
- content/ — datos diseñados para primer vertical slice y expansión
- starter/ — núcleo de ejemplo; no es un parche probado en el repo
- prototype/ — prototipo visual autónomo
- tests/ — pruebas y matriz de aceptación

## Límites
Se consultó el README, árbol src y mensajes de commits públicos en GitHub, no se clonó ni ejecutó el repositorio por limitaciones del entorno. El commit observado es 7f1e07db6669ad60e10f46dd8c5b93d284a3bd2e. Claude debe reconciliar APIs, esquemas, recetas e IDs de la versión local antes de integrar. La campaña Génesis ya existe y debe protegerse. Ilustraciones conceptuales no son modelos riggeados ni assets finales de terreno. No se promete aprobación de Google Play.

### Verificación del kit
Ejecutado node --test tests/domain.test.mjs: 8/8 tests de referencia correctos. Prototipo de navegación local; sin integración con el juego. Los catálogos requieren validación de equilibrio, compatibilidad de IDs y precisión científica. Fase 0 y pruebas de build/juego/Android siguen pendientes de Claude.
