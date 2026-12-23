# UX y UI — especificación de pantallas
Landscape first, layout 16:9 y 20:9; soportar tablet y desktop, barras safe-area. Prototipo en prototype/index.html es una maqueta visual funcional de navegación, no el render del juego.

## Menú
Fondo visual campamento/selva, héroe con botón Continuar, progreso visible y modo actual. Acciones: Expediciones, Dinopedia, Mi refugio, Explorador, Modos, Ajustes. Volver a continuar en máximo 1 toque. Nueva partida requiere confirmar ranura y nunca sobrescribir otra. Historia/Génesis/Aberto existentes como tarjetas distintas; Creativo/Naturalista sólo visibles si listos. Acción offline siempre disponible. Área de adultos sin anuncios ni enlaces en el flujo infantil.

## HUD del mundo
- Izquierda superior: cuatro indicadores compactos con símbolos y texto accesible; minimapa derecha superior; objetivo actual debajo o colapsable.
- Joystick izquierda inferior, cámara con gesto en zona derecha libre, acción contextual derecha inferior (mano/observar), salto y correr secundarios, botón defensa en modo que lo use, construir/bolsa/mapa accesibles.
- No tapar centro (crosshair/punto POI). Acciones interactivas min 48×48 CSS px objetivo, separación >=8 px. Safe areas, handedness opción.
- Tooltips en eventos de primera vez, texto breve, neutral. Ej: “Observa desde aquí” / “Nueva especie: Triceratops”. No modal simultáneo ni bloquear pausa. Fondo oscurecido si texto sobre imagen.
- Pause siempre visible, regreso seguro; al perder focus parar; no simular tiempo offline.
 
## Pantallas
Expediciones: 3 sugerencias, tab todas/archivo, avance x/y y recompensa exacta, cancelar/elegir sin pérdida. Detalle con instrucciones y marcar POI. Dinopedia grid 3 columnas (2 móvil estrecho), progreso, filtros herbívoro/carnívoro/otros y ficha con foto virtual, modelo giratorio, dato educativo y periodo. Campamento: módulos y coste, valida ubicación con preview, estado de recursos, modo mover/deshacer. Explorador: avatar, XP, nivel, próximo desbloqueo, cosméticos ganados. Kiro: amistad sin porcentaje de necesidad, habilidad siguiente, botón seguir/quedarse seguro. Mapa: fog-of-war que revela áreas, iconos + texto, zoom, leyenda. Ajustes: volumen, modo amable, vibración, sensibilidad, tamaño controles, contraste, reducir movimiento, texto/voz y calidad. Fin de misión: resumen, premio fijo, continuar o guardar y salir.
 
## Estados
Cada pantalla loading/cargada/vacía/error/reintentar; si guardado no confirmado, mostrar “No se pudo guardar. Reintentar” no “guardado”. Deshabilitado explica requisito. Ninguna tarjeta clickable sin funcionalidad real. Foco teclado claramente visible, navegación con flechas/Tab, Escape/Back, roles aria, indicador no depende color; contrast ratio objetivo WCAG 4.5:1 texto normal y 3:1 controles grandes. Reducir movimiento: sin sacudidas, partículas o zoom de logro; prefer-reduced-motion. Subtítulos y modo mono opcional.
 
## Motions
Entrada menú 150–220ms fade/slide corto; pulsación 100ms; feedback 400ms o menos, no espera obligatorio. No auto-rotar carruseles, no vídeo autoplay con audio. En juego rendimiento > adornos.
