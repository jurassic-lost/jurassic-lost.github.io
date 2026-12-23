# 04 — Roadmap / entregas para Claude

Orden por riesgo y funcionalidad. Cada fase es un PR/commit independiente con revisión y rollback. No estimar fechas de lanzamiento sin baseline.

| Fase | Entregable real | Gate |
|---|---|---|
| 0 | Auditoría SHA y modelos, pruebas existentes, backups, catálogo de IDs, dispositivo objetivo | build, typecheck, registro de fallos e informe |
| 1 | ActionDispatcher, progresión, expediciones, Dinopedia mínima, hub accesible | flujo vertical XP → ficha → búsqueda → save → reload idempotente |
| 2 | Kiro existente ampliado, base modular, mochila y recetas | rescate legado sigue funcionando, 3 estructuras nuevas, recuperación y modo amable |
| 3 | capítulos CRONOS 3–5, POIs, regiones iniciales, logros, fotografía virtual | no bloquear saves nuevos/antiguos, navegación y capacidad de pausar |
| 4 | regiones 4–7 por rendimiento, mundo libre/creativo/naturalista, museo, fósiles, eventos | todos modos aislados, final de campaña, sin exclusividad temporal |
| 5 | audio feedback, UI final, device quality profiles, Android Capacitor y offline bundle | APK en dispositivo real, pruebas permisos/red, AAB release firmado por titular |
| 6 | test interno/cerrado, Play Console, revisión de privacidad y contenido | checklist completo y aprobación usuario |
| 7 posterior | coop autorizado, minijuegos, nuevas especies | seguridad, moderación, sincronización, revisión normativa antes de activar |

## Vertical slice operativo
Historia nueva o existente -> main muestra continuar y nivel -> movimiento cerca de triceratops -> interactuar binoculares virtuales -> DomainEvent species.observed -> Dinopedia avistada y +50 XP una vez -> foto virtual (no permission) -> documentada +70 XP -> misión completar Q02, +80 -> nivel y plano -> pausa y guardado -> kill/reopen -> igual XP/fichas, sin duplicados. Repetir sin red y con save histórico.
 
## Checklist técnico por fase
- Reconciliar nuevas clases con APIs reales; preservar controles y física.
- Sin red para Android, localStorage solo settings no-critical, persistencia crítica en IndexedDB.
- Revisar diferencias web/Android: asset loading local, hash router o app route, pausa/audio/resume, Back Android va a menú de pausa antes de cerrar.
- Test desktop 1280×720, táctil 915×412, tablet 1280×800; safe area landscape ambos lados, gesto atrás, DPR alto, zoom 200% en menús.
- Device plan: gama baja (4 GB RAM), media (6 GB), Android 12/14/16 representativos, físico con sesión 20 min. Objetivos iniciales no garantizados: 30 FPS sostenidos en bajo, ≥45 ideal medio; p95 frame <=33 ms en bajo; picos memoria evitar >500 MB total; arranque al menú <6 s ideal; sin shutdown térmico/crash. Medir antes/después. Ajustar por hardware real, medir draw calls y GPU, colisiones y carga.
- LOD criaturas por distancia; animaciones lejos a frecuencia menor; configurar pixelRatio cap 1–1.5 bajo, sombras simples, texturas comprimidas KTX2 donde soporte, modelos GLB con Meshopt/Draco opcional; evitar BVH/decoders remotos. Desactivar bloom/FX en bajo, mantener legibilidad. Instancing original y culling.
- Asset audit: licencia, fuente, autor, ruta, tamaño, formato/versión. Sin hotlink CDN, fuente local con licencia. PNG conceptos no cargar todos al inicio.
 
## Riesgos
| Riesgo | Mitigación |
|---|---|
| README histórico y código no coinciden | lectura de interfaces, fixtures y tests reales |
| XP de doble premio | ledger persistido con transacción |
| migrate destruye saves | backup, future schema reject, fixtures Génesis y web import |
| motor lento con mapa nuevo | chunks, budgets y pruebas físicas antes de ampliar |
| arte conceptual no existe en 3D | reutilizar modelos + author 3D gradual, fallback |
| miedo excesivo | contenido familiar, ajustar audio/iluminación y revisión IARC |
| PeerJS datos de menores | no cargar en Android y auditar red antes de co-op |
| dependencia Play/SDK cambia | verificar documentación y Consola al release |
| menú promete algo aún no hecho | flags y mostrar sólo contenido funcional |
 
## QA
Ver tests/ACCEPTANCE.md. Registrar evidencia, versión, dispositivo, pasos, resultado, capturas y fallo. No hacer deploy automático. Probar cierre abrupto durante escritura, reversión de save, modo avión, falta memoria, múltiples perfiles, teclas y táctil, lectura de contraste/texto, render sin WebGL y pérdida contexto. Actualizar README y CHANGELOG.
