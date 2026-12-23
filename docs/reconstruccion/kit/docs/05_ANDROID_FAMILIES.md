# 05 — Android / Google Play Families (referencias verificadas 23/12/2026)

Esto es una guía de diseño y release, no asesoramiento legal ni garantía de aprobación. Google y las leyes varían; reconfirmar en Play Console justo antes del envío.

## Estrategia Android
Empaquetar código y contenido local con Capacitor + Vite (evaluar versiones actuales compatibles, no imponer un número). No es un simple wrapper cargando la URL. Implementar lifecycle/Back/pause/audio y offline real, splash corto, orientation landscape configurable por accesibilidad, safe areas, Android app bundle. Mantener web deploy independiente. Fijar applicationId único con aprobación del propietario, versionCode ascendente, keystore fuera de repo, firma mediante configuración segura. No crear credenciales ni publicar automáticamente.
 
Plan: npm ci -> npm run typecheck -> npm test según package -> npm run build (dist) -> Capacitor init y Android add si no existe -> sync android -> Android Studio/Gradle assembleDebug para QA -> bundleRelease firmado por titular. Consultar https://capacitorjs.com/docs/android y versiones oficiales. No ejecutar comandos de instalación sin inspeccionar package. Requerimiento oficial consultado: desde 31 agosto 2026 apps nuevas/updates para teléfonos deben target API 36 Android 16 o superior; verificar posibles cambios y compatibilidad minSdk. https://developer.android.com/google/play/requirements/target-sdk
 
## Política familiar
- Público: 8–12, seleccionar grupos reales de Console que cubran estas edades (6–8 y 9–12 según opciones vigentes), contenido apropiado también para el grupo más joven declarado. Declarar correctamente público, Data Safety, IARC y publicidad. No declarar 13+ para evitar reglas.
- Sin anuncios ni SDK de monetización en v1; sin compras. Si se monetiza después, revisión de Families + políticas de monetización, Play Billing para productos digitales cuando aplique, precio/contenido claros, acción de adulto/confirmación; nada de compra aleatoria ni presión.
- No pedir AD_ID, location, camera, microphone, contacts, phone; quitar permisos innecesarios incluso de manifest merged. Evitar Android identifiers prohibidos. Foto virtual render a textura; no hardware de cámara, ni subir foto.
- Sin cuentas ni analytics externos. Los datos locales, alias predefinidos, configuración, guardado y foto virtual se mantienen en dispositivo. Revelar prácticas reales; auditar cada llamada de red, dependencias y endpoints. Política de privacidad pública, accesible, precisa y área adulto. No inventar datos para llenar Data Safety.
- Families requiere SDK/API permitidos para servicio infantil; quitar PeerJS/WebRTC y toda conexión de la compilación familiar inicial (no sólo botón). Si se añade futura red, redactar evaluación de privacidad y consentimiento/control parental, minimizar y documentar IP/logs, revisar COPPA, GDPR aplicable y leyes locales con asesor.
- No chat libre, voz, DMs, rankings, búsqueda de personas, perfil público, ubicación, UGC público ni compartir sin adulto. Filtro alias actual no sustituye controles. Links externos y eliminación/exportación en área adulta.
- Riesgos contenido: suavizar acecho/latidos y oscuridad; no gore, sustos bruscos o violencia gráfica; defensa no premiada, animaciones de alejamiento no caza. IARC responder honestamente según build, no asumir rating.
- Sin rachas perdidas, notificaciones de regreso, timers reales, castigos por ausencia o presión a los padres. Estas son decisiones de producto protectoras, no afirmar que cada diseño prohibido aquí sea por sí solo una infracción expresa de Play.
 
## Gates de release
[ ] AAB firmado por titular, tests internal/cerrado y requisitos de cuenta vigentes (consultar en Console).
[ ] Manifest y dependencias auditados, tráfico capturado offline/online, sin red al jugar y sin permisos sensibles.
[ ] Declaraciones de Ads, target audience, IARC, Data Safety, acceso, política privacidad.
[ ] Store listing con icono 512, feature graphic 1024×500, screenshots reales landscape, textos localizados, no afirmar features no implementadas; comprobar requisitos actuales.
[ ] 20 min en dispositivos físicos, pausa y save, pérdida contexto, Back, modo avión, primera instalación/update.
[ ] Derechos de assets documentados, no modelos/música ajenos sin permiso.
[ ] Reporte de pruebas familiares supervisadas voluntarias, sin recolectar identificadores de niños.
[ ] Revisión final propietario, análisis jurídico si se añaden datos/monetización/red. Aprobación Google no garantizada.

## Fuentes oficiales
- Families: https://support.google.com/googleplay/android-developer/answer/9893335
- Target audience: https://support.google.com/googleplay/android-developer/answer/9867159
- Prepare review: https://support.google.com/googleplay/android-developer/answer/9859455
- Content rating: https://support.google.com/googleplay/android-developer/answer/9859655
- Target SDK: https://developer.android.com/google/play/requirements/target-sdk
