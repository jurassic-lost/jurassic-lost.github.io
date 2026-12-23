# 03 — Architecture decision record y contratos
## ADR-001: mantener motor
No reconstruir con Unity/React ni introducir ECS de golpe. Game es raíz de composición y único propietario del renderer, mundo, cámara, input y ciclo de frame. Separar dominio puro de presentación Three.js/DOM y persistencia. Usar adaptadores a código real tras auditoría, sin importar renderer desde dominio.

```text
main / router / profile selection
  └─ ApplicationSession (un perfil + un modo + un mundo)
      ├─ Game existente (fixed-step / render interpolation)
      │   ├─ world, creatures, player, items, combat, building, story, genesis
      │   └─ GameEventAdapter -> validación después de operación exitosa
      ├─ ProgressionService / ExpeditionService / DiscoveryService / CompanionService
      │   ├─ ContentRegistry (JSON validado, IDs estables)
      │   └─ StateReducer (sin DOM ni Three.js)
      ├─ SaveCoordinator -> profile/persistence existente -> IndexedDB
      ├─ UI selectors -> Hub / HUD / Dinopedia / Journal / Camp
      └─ PlatformPort -> WebPlatform | AndroidOfflinePlatform
```

## Nuevos módulos sugeridos (no archivos ya existentes)
src/domain/events.ts, progression.ts, quests.ts, discoveries.ts, companion.ts, rewards.ts; src/content/registry.ts; src/application/session.ts, actionDispatcher.ts, saveCoordinator.ts; src/platform/ports.ts, web.ts, androidOffline.ts; src/ui/hub/, screens/, controls/; src/world/regions.ts, worldEvents.ts; src/building/BlueprintRegistry.ts. Usar directorios existentes cuando encaje; no duplicar el catálogo de items ni species.

## Flujo transaccional
1. Input emite intención interactuar (no premio). Game verifica distancia/cooldown y colisión.
2. Si acción exitosa, adaptador transforma a DomainEvent con actionId estable, targetId lógico, event.type, mode, scope, worldTick.
3. Reducer puro determina cambios en descubrimientos, misiones, confianza, XP; evita premiar actionId repetido y el rewardId lógico repetido.
4. Game y dominio mantienen snapshot consistente; una transacción IndexedDB almacena nueva revisión de mundo y perfil (o un journal con commit id si almacenes no pueden unificarse). Reintentos idempotentes. UI emite feedback después de commit o indica pendiente claramente. Si quota/commit falla, mantener estado visible y permitir reintento; no simular persistencia.
5. El siguiente render lee selectors, no muta estado. Audio/partículas una vez por revisión.

## Eventos
| type | payload mínimo | condición |
|---|---|---|
| resource.collected | resourceId, quantity, nodeId | inventario incrementado |
| building.placed | blueprintId, buildingId | colocado con coste |
| species.observed | speciesId, encounterId | distancia segura y ventana de observación |
| species.documented | speciesId, encounterId | foto virtual válida o rastro confirmado |
| poi.discovered | poiId | primera visita |
| companion.helped | interactionId | objetivo de historia/expedición completado |
| chapter.completed | chapterId | Story real confirmó |
| expedition.completed | expeditionId | objetivos requeridos satisfechos |
| rescue.completed | rescueId | cría en sitio seguro |
Nunca emitir por clicks UI, cronómetro real, daño infligido o login. Events del cliente son suficientes para offline; coop futuro exige autoridad host/servidor.

## Persistencia y migración
Conservar formato y keys observadas: perfil Historia, perfil~abierto, perfil~genesis. Creativo y naturalista tienen sus propios keys; no transformar archivos al abrir. Auditar keys, schemaVersion actual y campos que ya existen (XP, regiones, Kiro) para no duplicarlos. Proponer extensión versionada y aditiva: profileProgress conteniendo xp, rewardLedger, unlockedBlueprintIds, unlockedCosmetics y completedAchievements; modeProgress con activeExpeditionIds, objective progress, discoveredSpecies, photoMetadata, companion, worldTick, regions, worldSeed. Guardar snapshot del mundo y progreso compartido de manera atómica, preservar datos desconocidos, no usar Date.now para eventos. Nunca compartir materiales, posición, construcciones ni storyFlags entre modos. IDs sintéticos de test no son IDs reales.
 
- Antes de cambiar schema, capturar fixture JSON de cada revisión real: perfil nuevo, isla, abierto, Génesis M05, Kiro rescatado, partida corrupta, partida vieja.
- Migración pure function: read legacy -> validate old -> clone preserving unknown, map supported fields using actual contract -> hydrate defaults only missing -> validate new -> transaction with older backup -> reopen and compare. Reject future schema with explanation; do not overwrite. Guardar backup original aparte, test idempotencia y rollback.
- Ledger de recompensas por ámbito: por perfil para primera especie/región/logro, por mundo para capítulos/edificios. Evitar XP doble si acción recreada, cerrar y reabrir o multi-pestaña. Claves canónicas profile/mode/rewardId, no usar index o nombre localizado. Limitar ledger de eventos efímeros sólo tras checkpoint seguro; no eliminar ledger permanente.
- Export/import manual, desde área de adulto, JSON local validado (sin identificadores reales, no red). No afirmar que una WebView podrá leer IndexedDB del navegador; migrar voluntariamente via archivo solo después de pruebas. Separar web y app.
 
## Catálogos
IDs stable ASCII, schemaVersion=1, contenido local. Validar unicidad, referencias, prerequisitos acíclicos, límites, costes enteros >=0, species assets fallback, rewards conocidos, ningún objetivo ofensivo. i18n mediante claves/español, preparación para otros idiomas. GameMode switch explícito para dificultad/flags. Si un ID legado no coincide usar tabla de alias; nunca renombrar guardados.
 
## Simulación / mundo
Tick fijo 30/60 Hz según profiling; clamp delta tras focus, máximo 5 pasos por frame, pausa al ocultar, no recuperar horas offline. Render interpolado con requestAnimationFrame. Spatial grid/chunks para POIs, bichos, recursos y estructuras; usar instancing vigente y LOD. No multiplicar mapas por tamaño: regiones lógicas de isla inicial con accesos; introducir niveles/chunks posteriores sólo tras tests. Construcciones máscaras y colisiones ya existentes. Seed persistente y catálogo region layout versionado.

## Red / fronteras de confianza
Android offline PlatformPort devuelve unsupported para multiplayer, no importa dinámicamente PeerJS ni intenta señalización, no cuenta/voz/cámara real. Verificar APK y tráfico. Web legado con flags independientes. Futuro co-op: host autoridad única sobre dinosaurios, eventos, colisiones y puntos; mensajes allowlist + validación longitud/tipos, rate limit, session nonce/código no suficiente como control, aprobación adulta, aliases predefinidos, reportar/bloquear/expulsar, salir y timeout, revisar IP/metadatos ICE/STUN/TURN y términos. No sincronizar historia ni usar valor XP remitido por otro jugador. No habilitar en family build hasta auditoría y revisión.
 
## Calidad
No dependencias nuevas sin justificar tamaño, licencia, SDK y soporte. Tipos estrictos, lint si existente, tests de dominio deterministas, E2E real con control mouse/táctil, save corruption, browser hidden/resume, offline y Android lifecycle. Aprobar diseño por vertical slice antes de ampliar.
