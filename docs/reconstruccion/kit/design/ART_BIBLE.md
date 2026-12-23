# Dirección de arte — Jurassic Lost: Atrapado en el tiempo
Propuesta original: aventura cinematográfica de escala prehistórica, con elementos realistas estilizados, geometrías suaves, luz cálida, vegetación legible y toque tecnológico CRONOS. No copiar franquicias ni referencias protegidas. Conceptos adjuntos definen aspiración, no screenshot del motor.

## Paleta
Selva profunda #10382F; bosque #28624A; menta #7BAE83; marfil #F7E8C9; arena #D6B78D; ámbar #F3A73D; contraste texto #17261F, cian CRONOS #48CBD6. Peligro suave terracota #B85D3E con icono/forma; nunca sólo color. Tipos: sans redondeada legible de licencia OFL o sistema, peso 700 títulos 600 botones 400 textos. Primer diseño conserva avatar/malla actual y no exige logo nuevo. Artes son ilustraciones originales; logo oficial si existe, no extraer el logo inventado en mockup.

## Personajes
Kiro ya existe en el juego. Concepto visual nuevo de referencia, piel menta, vientre crema, cresta naranja, ojos expresivos y proporciones claras, añadir su collar CRONOS K-1R0 de la historia. Confirmar si el dueño quiere modificar el modelo actual. Mantener rigor del mismo modelo/diseño en todas animaciones; no cambiar anatomía aleatoriamente. Rig simple: root, pelvis, spine, neck, head, jaw, 4 miembros (si aplica), tail segments, ojos. Clips idle, walk, run, call, investigate, happy, rest, pet, follow, alert. Evitar labios humanos, gritos y ojos amenazantes. Explorer personalizable (niño/niña y variantes), mantener controles existentes. No usar visual infantil estereotipado ni ventajas por elección.
 
## Biomas
- Selva: esmeralda, luz filtrada, tierra ocre, claro y agua.
- Valle: hierba dorada, gigantes a distancia, sombra y rutas.
- Pantano: verde azul, bruma ligera, pasarelas con seguridad.
- Cueva: azul/cian, minerales emisivos suaves, señales cálidas.
- Volcán: terracota y negro suave; lava visible, puentes.
- Costa: azul turquesa, espuma, roca clara, conchas.
- CRONOS: estructura orgánica antigua, paneles cian, patrones.
 
## Arte 3D: especificaciones objetivo
Terreno/chunks existentes, props compartidos. LOD0/1/2 como presupuesto inicial: criatura grande 12k/5k/1.5k tris; Kiro 6k/3k/1k; humano 10k/5k/1.5k; estructura 2k/1k/300; plantas instanciadas 150–600. Ajustar según medición. Escalas metros, Y-up, GLB, materiales PBR low-cost, atlas 1k o 2k excepcional, evitar transparencias en multitud, baked AO, pivots en suelo, collider simplificado separado. Texturas KTX2 si loader offline; fallback PNG/WEBP. 24/30 fps clips, no motion blur obligatorio. Mantener modelos actuales licenciados donde funcionen; nuevos assets no reemplazan todo.
 
## Audio 
Instrumental original suave de aventura (marimba, cuerda ligera, percusión orgánica), 3 loops: menú, selva, descubrimiento. Aviso breve y separable; voces opcionales y subtítulos. Mezcla con control de música/efectos/voz, sin picos angustiosos, volumen inicial moderado, reduce motion y mute.
 
## Imágenes
Usar 01_key_art como fondo de menú provisional; 02 sheet modelado; 03 tablero ambientes; 04 camp layout; 05 diseño hub. No generar assets reales mediante simple recorte de UI. Todos textos de navegación deben ser DOM, no incrustados. Verificar licencias y coherencia de fuentes antes de publicar.
