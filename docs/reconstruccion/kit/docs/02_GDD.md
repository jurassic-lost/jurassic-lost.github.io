# 02 — Game Design Document: Atrapado en el tiempo

## Concepto
**Explora una isla olvidada. Construye tu refugio. Descubre el pasado con Kiro y resuelve el misterio de CRONOS.**
Público 8–12, idioma español, sesiones voluntarias de 5–15 min, modo paisaje. La supervivencia es legible, recuperable y opcional en creativo. Tono de maravilla, no indefensión. Las especies y épocas en Dinopedia son ciencia; la mezcla temporal es ficción. Kiro es personaje ficticio.

## Bucle
Elegir una expedición -> explorar -> observar/fotografiar/recolectar -> descubrir recurso/fósil/especie -> ampliar campamento/receta -> experiencia y descubrimientos -> decidir volver a base o guardar. Cada actividad acaba con un punto de descanso, sin temporizador externo. El jugador puede parar en todo momento. Nunca cobrar por seguir.

## Prioridades de implementación (P0 obligatorio antes de P1)
| Prioridad | Sistema | Inicio | Resultado |
|---|---|---|---|
| 1 P0 | Progresión | XP permanente ya tiene campo; auditar | 30 niveles, desbloqueos íntegros |
| 2 P0 | Kiro | rescate ya existe | 4 etapas de confianza, ayuda contextual |
| 3 P0 | Base | refugio existente | 8 estructuras, decoración, edición |
| 4 P0 | Dinopedia | especies y modelos existentes | observación/ficha + foto virtual |
| 5 P0 | Expediciones | Objectives | tablero opcional, persistente, 3 sugerencias |
| 6 P0 | Historia | CRONOS y Génesis | capítulos isla; Génesis separado |
| 7 P1 | Regiones | isla actual | mapas por zonas con POIs y nuevos materiales |
| 8 P1 | Modos | Historia y Mundo abierto | Creativo, Naturalista, desafíos offline |
| 9 P1 | Fabricación | catálogo e inventario | herramientas de exploración |
| 10 P1 | Rescates | Kiro | crías, santuario, recuperación ética |
| 11 P1 | Cosméticos/logros | perfil | metas transparentes, sin tienda ni sorteo |
| 12 P1 | Eventos | DayNight | anomalías, migraciones, lluvia de mundo |
| 13 P2 | Cooperación | PeerJS web | seguridad, sincronía y revisión antes Android |
| 14 P2 | Minijuegos | interacción | excavación, carreras no agresivas |
| 15 P2 | Museo | construcción/fósiles | exposición personal |
| 16 P0 transversal | Audio/feedback | sintetizado y clips | feedback amable, fallback accesible |
| 17 P0 | Menú/HUD | main.ts y ui | continuar primero, pantallas claras |

## Progresión
XP únicamente por acción significativa confirmada (primera región 120, especie 50, ficha 70, primera construcción 100, misión 60–200, capítulo 250). No XP por atacar, abrir pantalla, pulsar repetidamente o tiempo conectado. Una recompensa por objetivo lógico por partida/perfil según ámbito. XP nunca decrementa. Curva propuesta: niveles 1–30, coste siguiente = 80 + 10 × (nivel actual − 1); muestra barra con XP acumulado y umbral. Tras nivel 30 seguir coleccionando, no rebirth ni niveles perdidos. Catálogo oficial en content/levels.json.

## Expediciones
Tres recomendaciones por sesión: progreso narrativo, habilidad corta, exploración/creación. Se eligen de las disponibles según modo, unlock y prerequisitos; pueden sustituirse libremente sin penalidad. Tablero completo y archivo permanente, ninguna caduca; selección no depende de zona horaria. Los eventos rotan por ciclo simulado/día de juego; en días sin juego no avanza nada. Duración aproximada, nunca cuenta regresiva forzada. Recompensas conocidas.

## Kiro
No duplicar su rescate. Estados: found (lianas), rescued (ofrecer bayas y refugio), friend (12 acciones significativas de confianza), scout (25), expert (45). Tras rescate, confianza es acumulativa; por ausencia no cambia. Acciones únicas: encontrar huella, regresar al refugio juntos, ayudar a una cría, descubrimientos. Caricias decorativas sin farm. Sigue al personaje, evita obstáculos, si desaparece por streaming reaparece junto a ruta segura. Al desmayo reaparece en base, nunca muere. Modos sin historia permiten invitar a Kiro tras tarea equivalente; preservar estados independientes.
Habilidades: aviso visual + sonoro, señalar huellas, localizar recurso cercano, revelar ruta a POI (no teletransporte/solución obligatoria). Fallback brújula para accesibilidad.

## Base
Refugio documentado existente -> mesa -> almacén -> jardín -> mirador -> santuario -> museo -> estación CRONOS. Las zonas de construcción deben excluir senderos, POI, lagos, lava y spawn de criaturas; snap 0.5 m, rotación 15°, preview válido/inválido con texto+forma, confirmación/reembolso íntegro en mover/deshacer, cap configurable. No cobranzas temporales. Catálogo costos en content/buildings.json; la receta refugio debe reconciliarse con código.
 
## Dinopedia
Una ficha pasa desconocida -> avistada -> documentada (observación segura + fotografía virtual o rastros). Foto render interno, no cámara física. Ficha con silueta, nombre, dieta, periodo, modelo 3D arbitrado por catálogo, hábitat e información revisada. No capturar personas ni subir fotos. 12 entradas propuestas, ampliar a 24. Pterosaurios/reptiles marinos clasificados correctamente como no dinosaurios. Foto a disco opcional de adulto, local.
 
## Modos
- Historia: campaña isla actual, refugio, Kiro, CRONOS y capítulos. Guardado propio, conservar.
- Génesis: campaña existente fuera de isla. Guardado propio, mantener.
- Supervivencia libre: modo abierto offline; preservar ~abierto, no requiere crear sala.
- Creativo: guardado propio, recursos ilimitados, sin daño/hambre/sed; no transfiere recursos, XP/logros de supervivencia no se obtienen por trampas. Decidir progreso cosmético propio.
- Naturalista: sin combate, cámara/huellas y caminata segura, guardado propio; XP solo descubrimientos válidos según política, sin desbloquear recursos de supervivencia.
- Desafíos offline: circuito, fósil, rompecabezas CRONOS; reiniciar sin pérdida.
- Cooperativo (futuro): sala familiar aprobada, sin chat ni jugadores desconocidos; no forma parte del Android inicial.

## Primeros 15 minutos
0–2 min: intro omitible/retomar, movimiento accesible, ave/dinosaurio seguro.
2–5: recoge madera, bebe, tutorial contextual paso a paso.
5–9: construye/refuerza refugio, primera recompensa fija.
9–12: observa triceratops, Dinopedia muestra primer descubrimiento.
12–15: rastro o fragmento, Kiro si trama permite; tablero muestra sugerencias. Si el jugador ya está avanzado, saltar tutorial y conservar historia.
 
## Historia isla (no reemplaza Génesis)
1 Atrapado en el tiempo: primeros pasos. 2 Una voz entre los helechos: Kiro real. 3 Los fragmentos del tiempo: huellas y collar; 4 Valle de los gigantes: mirador; 5 Laboratorio abandonado: patrones; 6 Huevos perdidos: rescate; 7 La costa oculta: nuevo bioma; 8 Volcán despierta: ruta segura; 9 Proyecto CRONOS: reconstrucción de dispositivo; 10 El portal: decidir regresar o explorar. Adaptar el capítulo previo a misterio. No bloquear juego por días.
 
## Economía
Solo materiales de juego. No moneda premium. Recursos renovables simulados cuando se juega; construir consume inventario de modo concreto. Planos ganados permanentemente. Evita grindeo: primera base con recursos cercanos, no repetir tarea idéntica más de 3–5 veces. Si el usuario falla, ayuda opcional y conserva progreso esencial. Dificultad Amable (sin pérdida material), Aventura (desmayo seguro, como máximo pequeña pérdida de comunes, nunca especiales), Creativa. Ajustable sin castigo. No forzar transición desde antiguas reglas.
 
## Contenido y eventos
Cielo, lluvia ligera, rastros, manadas, fósiles visibles, señales CRONOS y luciérnagas. Se desencadenan por estado del mundo y tiempo jugado, con garantías deterministas y sin recompensas temporales exclusivas. Museo local: vitrinas, fósiles, fotos y datos; sin ranking ni exposición pública.
