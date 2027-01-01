# Tareas

## La Baja · lista para «vamos con La Baja» (a 17/12/2026)

Cómo se usa: cuando Javi diga «vamos con La Baja», se le da **la primera tarea no hecha y su primer
paso**, y se para hasta que confirme. Al confirmar, siguiente paso. Al acabar una tarea, se marca ✅ aquí,
se apunta en `clientes/la-baja/estado.md` y se sube al repo.

Base: email «Comind / La Baja · Siguientes pasos» (mío, 16/12 17:27) y respuesta de Bernardo (16/12 19:34,
hora de Madrid), verificada en Gmail. Bernardo lo aprueba todo. Ver `decisiones.md` (17/12).

Horas: 10 h en total (400 € + IVA). Bernardo: «vamos viendo lo de las horas». Apuntar el tiempo de cada
tarea en la tabla de horas de `clientes/la-baja/estado.md`.

### Hasta publicar (a 30/12/2026, noche) · previsto el jueves 31/12

Bernardo da el OK el 29/12 a las 13:55. ✅ **31/12, 11:14-11:17: publicado y puesto en la web y en Cover Manager por Javi.** Faltan las pruebas con reserva.
**Fecha: mañana, jueves 31/12**, propuesta por Javi el 30/12 por la noche; Bernardo le ha dicho que cuanto antes. **Hora: 11:00** (Barcelona), confirmada por Javi. Pruebas: `clientes/la-baja/pruebas-antes-de-publicar.md`.

1. ✅ 30/12: repasado GTM-NGK54H7K y simulado y corregido el nuevo, sin publicar (`clientes/la-baja/gtm/repaso-y-simulacion-30-12.md`).
2. ✅ Hora fijada por Javi: 31/12, 11:00.
3. **Del tirón** (Javi, 30/12): guardar header.php, publicar los dos contenedores con su «publica», cambiar el antiguo por el nuevo en la web y en Cover Manager, y probar en real enseguida. Si va bien, los enlaces. Guion: `clientes/la-baja/pruebas-antes-de-publicar.md`.
4. ✅ 31/12: publicados los dos contenedores (versión 2) y cambiado el GTM en la web y en Cover Manager. Pruebas de rechazar, aceptar y aceptar con reserva, bien. Rechazar con reserva, bien también (nada en GA4, Meta ni Ads). **Cancelar las 3 reservas de prueba** (Javi ya se las ha pasado a Poncho; una, el 01/03/2027 a las 13:30, «Prueba Reserva»; las otras dos, sin fecha apuntada).
5. ✅ Reserva comprobada y `reserva_confirmada` marcada como evento clave en GA4 (31/12). ✅ Regla Purchase de Meta quitada (31/12).
6. ✅ Banner en español (30/12). Después de publicar: completar el texto de la política de cookies (tarea 9; el enlace ya está), teléfono y email como enlaces (tarea 7) y desactivar la
   recogida automática de email en la etiqueta de Google (era una nota mía: no apagarla sin que Javi lo decida). Confirmar también el evento de Meta, ahora «Schedule» (tarea 5).
7. ✅ 31/12, sobre las 12:47: email de estado enviado a Bernardo (tarea 14), en el hilo «Siguientes pasos».
8. ✅ 31/12: publicados `generate_lead` y `click_cta` (versión 3) y registrados `lead_type` y `cta_type` en GA4. `click_cta` visto en GA4 Tiempo real con un clic de Javi (31/12); `generate_lead` aún no se ha visto llegar (`clientes/la-baja/gtm/eventos-generate-lead-click-cta.md`). ✅ Casilla de privacidad en el formulario (31/12).
9. **Esperar a Bernardo: plan de CookieYes**, antes del 12/1/2027. Recomendado el Basic, 10 $ al mes (el 16/12 se acordó el gratuito).
10. **Esperar a Bernardo: qué mejoras de la web quiere.** Ninguna aprobada; no tocar la web hasta su sí: política de privacidad (email de Poncho y herramientas), botón «Reservar» en el móvil, cabecera en una línea, pie más compacto y horario alineado con el mapa (`clientes/la-baja/estado.md`).
11. ✅ 1/1/2027: **comprobado en Meta** con las dos reservas posteriores a quitar la regla (31/12 18:19 y 1/1 14:15): entra Schedule y ningún Purchase.
12. ✅ 1/1/2027: **`generate_lead` ha llegado a GA4**: 1 evento, del 31/12. Sin saber si es de un cliente o de una prueba.
13. ✅ 31/12: programada la vigilancia diaria de la medición, 8:35, desde el 1/1/2027 (`clientes/la-baja/vigilancia/vigilancia-diaria.md`). Mira también los puntos 11 y 12.
14. ✅ 31/12: **GA4 y Ads en etiquetas separadas**, publicado (versión 4 de GTM-PMBTGC98) (`clientes/la-baja/gtm/separar-ga4-y-ads.md`).

La copia de SiteGround no hace falta para este cambio (Javi, 30/12): se guarda header.php antes de tocarlo.

No bloquean la publicación, porque no están en el email aprobado: Search Console (3, ✅ 30/12), histórico y conversiones antiguas de Ads (10; ✅ la etiqueta
de conversión que usa el GTM es la buena: «Reserva de cita», comprobado el 30/12), CAPI con Addingwell (12) y Ágora (15).

### Orden

| # | Tarea | Quién | Depende de / bloqueo | Estado |
|---|---|---|---|---|
| 1 | Email a Poncho (Bernardo en copia): admin de GTM, CookieYes y Addingwell | Javi | — | ✅ Enviado 19/12 (marin.poncho@gmail.com). Recordatorio enviado 28/12, 9:00, en el mismo hilo: no reenviar. Sin respuesta de Poncho a 28/12. ✅ Admin de GTM y acceso a Addingwell conseguidos (Javi, 29/12). ✅ Script de CookieYes, 29/12 |
| 2 | Ver cómo se carga GTM-NGK54H7K y hacer inventario de lo que mide | Javi | Nada | En curso (19/12): pegado a mano en header.php de Divi. Su «reservar» de GA4 salta solo a los ~5 s de cargar /landing-page/, sin interacción ni parámetros: NO es una reserva. Detalle en clientes/la-baja/estado.md |
| 3 | Search Console: crear, validar y dar acceso a Poncho y Bernardo | Javi | Nada | ✅ 30/12: propiedad de dominio verificada por DNS; Poncho propietario, Bernardo permiso completo; sitemap ya enviado. Falta: ver que salen datos (31/12, 19:00: Google aún los procesa; volver a mirar el 2/1), y decidir si la vinculación con GA4 (hoy, a la propiedad de Ana García) se cambia a la nueva |
| 4 | GA4: revisar propiedad, volumen de eventos y configurar | Javi | Nada | En curso (19/12): revisada (sin eventos clave ni dimensiones personalizadas; «reservar» falso). Nombre decidido (19/12): reserva_confirmada (cambiado en GTM-PMBTGC98, sin publicar). Dimensión «ID de reserva» (reserva_id) creada en GA4. Falta marcar reserva_confirmada como evento clave el día del cambio, cuando llegue el primer evento (Javi, a mano: Administrar → Eventos clave → Nuevo evento clave) |
| 5 | Meta: revisar usuarios y cuenta publicitaria, y crear la conversión de reserva | Javi | Nada (no borrar a nadie) | Pendiente |
| 6 | GTM nuevo (GTM-PMBTGC98): replicar lo antiguo + GA4 + Meta + Consent Mode v2 | Javi | 2, 4, 5 | Pendiente. ✅ Admin en el GTM de La Baja desde el 29/12: ✅ creado ahí el contenedor definitivo de Cover Manager, **GTM-5GMKJ5CZ** (29/12), copia del provisional GTM-W6GDJ5VL; sin publicar y sin probar con una reserva |
| 7 | Teléfono y email de la web como enlaces (y cómo llegar), con los clics medidos como eventos | Javi | «Publica» de Javi | ✅ **Hecho el 31/12** en el pie y en 3 entradas; los tres clics salen en GA4 y nada al rechazar. Falta ver `Contact` en Meta. Detalle en `clientes/la-baja/web/enlaces-telefono-email.md`. ✅ OK de Bernardo (29/12, 13:55) |
| 8 | Botón de WhatsApp | — | Poncho no puede atenderlo (salvo automatizarlo). Bernardo: por ahora no se mete | Descartada por ahora |
| 9 | CookieYes: instalar banner y conectarlo a Consent Mode v2 | Javi | — | ✅ En producción y probado el 31/12, en modo básico y español; colores de La Baja y franja a todo el ancho (`clientes/la-baja/web/banner-cookieyes.md`). Falta: texto de la política de cookies y **elegir plan de CookieYes antes del 12/1/2027**: hay tarjeta de La Baja guardada y se cobrará Pro (25 $/mes) si no se cambia; recomiendo Basic (10 $/mes). El gratuito no permite el rojo |
| 10 | Google Ads: acceso, sacar el histórico, revisar las conversiones de reserva que ya existen y crear las que falten | Javi | Nada: acceso desde el 29/12 | Pendiente. ✅ Acceso conseguido el 29/12 (administrador, cuenta 328-495-0321). Falta revisar «Reserva Cover» y «Reserva de cita» **antes de crear otra**: Javi lo deja para más adelante (29/12): no empezar hasta que lo pida. Falta también el histórico |
| 11 | Cover Manager: email a Hospitality (acceso y GTM en el módulo con el paquete Standard) y, con respuesta, medir la reserva | Javi | Nada: acceso desde el 19/12 | En curso: prueba segura del cambio de GTM (paso 3) |
| 12 | Meta CAPI con Addingwell (GTM server-side) | Javi | **Poncho: subir el rol de Javi en Addingwell** (hoy «Member», no puede configurar); pedido por email el 30/12 (Bernardo en copia, hilo «Comind / La Baja»): **no reenviar, esperar respuesta** | Aplazada: el 31/12 se publica sin CAPI (Javi, 30/12). Fecha **propuesta, sin confirmar por Javi**: probada y activa antes del 15/1. ✅ GTM server GTM-WRLKM4TK montado, sin publicar. Falta: rol, subdominio en el DNS, token de Meta, cambios en GTM-PMBTGC98 (`clientes/la-baja/gtm/capi-web-cambios-PMBTGC98.md`), prueba y «publica» de Javi. Alternativa sin Addingwell: conexión directa de Meta (ver `clientes/la-baja/estado.md`) |
| 13 | Publicar el GTM nuevo en la web y quitar GTM-NGK54H7K | Javi | «Publica» de Javi y pruebas de 6, 9 y 11 | ✅ OK de Bernardo (29/12, 13:55), con límite: **publicado antes del 7/1**. Falta el «publica» de Javi y acabar las pruebas (ver «Hasta publicar»). Apuntar la fecha del cambio: los datos de antes y después no serán comparables |
| 14 | Avisar a Bernardo y a Carles (Mister Ads) de las conversiones listas | Javi | 10, 13 | Bloqueada |
| 15 | Ágora (venta) | Javi | 1 a 14 funcionando y horas que sobren | Más adelante |

✅ SiteGround, 29/12: Javi ha entrado (dominio y web están ahí), ve copias diarias (número sin confirmar) y tiene el móvil de Poncho para los códigos. Lo que sigue es el histórico.

SiteGround (21/12): revisar copias de seguridad antes de tocar la web en producción (solo mirar). Bloqueado: el acceso pide un código que recibe Poncho. Bernardo (28/12): escribir directamente a Poncho con él en copia. Le contesté a las 17:13 pidiendo que, al hablar con Poncho el 29/12, le saque día y hora para el código y su móvil para WhatsApp. Contesta a las 17:15 que se lo comenta y me avisa: esperar su aviso; no hay que contestarle. ✅ Resuelto el 29/12: Javi tiene el móvil de Poncho. Procedimiento para cambios en producción: clientes/la-baja/web/cambios-en-produccion.md.

Lo que hace Bernardo (no son tareas mías; solo seguimiento): Google Ads con Poncho (llamada 17/12, 17 h),
seguimiento a Poncho de mi email. Cover Manager: el 17/12 abrió un grupo de WhatsApp con Alejandra
(Cover Manager) y ella nos manda a Hospitality (ver tarea 11).

### Pasos de cada tarea

**1. Email a Poncho** (Bernardo lo aprueba: «tú manda el mail y me copias»)
1. Buscar el email de Poncho en Gmail (invitaciones de accesos del 16/12). Si no aparece, pedírselo a Bernardo.
2. Redactar el borrador (asunto «Comind / La Baja», Bernardo en copia) con dos cosas:
   a) registrarse gratis en CookieYes (https://www.cookieyes.com/) y darme acceso;
   b) registrarse gratis en Addingwell (https://www.addingwell.com/) y darme acceso;
   (WhatsApp ya no va: Poncho le dijo a Bernardo que no puede atenderlo; por ahora no se mete.)
3. Enseñárselo a Javi. Solo se envía con su «envíalo» sobre el texto final.
4. Apuntar en el repo que está enviado.

**2. GTM antiguo: cómo se carga y qué mide**
1. Entrar en WordPress: https://www.labajamarisqueriamexicana.com/wp-admin/
2. Mirar en Plugins si hay uno de GTM o de cabeceras, y en Apariencia > Editor de temas (header.php)
   si el snippet GTM-NGK54H7K está a mano. Apuntar dónde está.
3. Buscar dónde se dispara el Purchase del píxel de Meta en /gracias-por-reservar/ (plugin, tema o GTM).
4. Con Tag Assistant (https://tagassistant.google.com/) sobre la web, apuntar todo lo que dispara
   GTM-NGK54H7K: page_view a AW-16801398129 y G-XLEEWYJWHE, las dos «Conversion» de Ads y lo que haya más.
5. Dejar el inventario en `clientes/la-baja/estado.md`: es lo que hay que replicar en la tarea 6.

**3. Search Console** (Bernardo: «Tú, adelante»)
✅ Hecho el 30/12 con propiedad de dominio y registro TXT, no con fichero. Detalle en `clientes/la-baja/estado.md`.

**4. GA4**
1. Ir a https://analytics.google.com/ y localizar las propiedades de La Baja; confirmar cuál es la de
   Poncho (G-XLEEWYJWHE u otra) antes de crear nada.
2. Informes > Interacción > Eventos, últimos 30 días: apuntar el «Event count» total (+10-20 %) para
   confirmar que Addingwell gratis (100.000/mes) basta.
3. Administrar > Recogida y conservación de datos: retención a 14 meses.
4. Administrar > Flujos de datos: revisar la medición mejorada y apuntar el ID de medición.
5. Crear como eventos clave: la reserva (nombre a definir en la tarea 6) y los clics de contacto.
6. Usuarios: comprobar que Ana García ya no está (Poncho dijo que la quitaba).

**5. Meta**
1. Ir a https://business.facebook.com/settings/ y revisar personas, cuentas publicitarias y el píxel
   814326154178661. No borrar a nadie hasta validar accesos.
2. Comprobar que Bernardo tiene acceso (Poncho tenía que repetirlo con él).
3. En el Administrador de eventos (https://business.facebook.com/events_manager2/) revisar el píxel y
   el Purchase actual sin valor ni moneda.
4. Definir la conversión de reserva (evento estándar) que se mandará desde GTM y luego por CAPI.

**6. GTM nuevo GTM-PMBTGC98** (cuenta 6260276072)
1. Ir a https://tagmanager.google.com/ y abrir el contenedor GTM-PMBTGC98.
2. Replicar todo el inventario de la tarea 2.
3. Etiqueta de Google con el GA4 bueno y Consent Mode v2 por defecto denegado.
4. Píxel de Meta solo con consentimiento de marketing.
5. Eventos: reserva, clics en llamar y cómo llegar (y WhatsApp si se activa).
6. Probar en modo vista previa sin publicar. No se publica en la web hasta la tarea 13.

**7. Botones de llamar y cómo llegar** (Bernardo: «Mejor hazlos tú, incluidos los botones»)
0. Opcional: conectar WordPress a Claude Code (Bernardo da el OK, siempre que no se comparta la info
   para mejorar el modelo de Anthropic: comprobar antes que esa opción está desactivada).
1. Entrar en https://www.labajamarisqueriamexicana.com/wp-admin/
2. Hacer clicables el teléfono (`tel:`), el email (`mailto:`) y la dirección (enlace de Google Maps) donde aparezcan. Medir los
   clics como eventos, no como conversiones. ✅ Evento de clic en el email añadido el 30/12 en GTM-PMBTGC98, sin publicar.
3. Comprobar en móvil y escritorio. Apuntar el tiempo (cuenta en las 10 h).

**8. Botón de WhatsApp**: descartado por ahora (17/12). Solo volvería si Poncho lo automatiza.

**9. CookieYes**: ✅ montado por GTM el 29/12, sin publicar (detalle en `clientes/la-baja/estado.md`); no pegar el script también en WordPress. Falta probar y revisar
categorías de cookies y textos legales. Plan gratuito.

**10. Google Ads**: ✅ acceso desde el 29/12 (datos de la cuenta en `clientes/la-baja/estado.md`). El conector de Claude
solo lee: crear conversiones se hace en la interfaz o por otra vía, sin probar. Entrar en https://ads.google.com/. Primero sacar el
histórico de campañas y gasto (sobre todo enero-junio de 2026): Bernardo cree que la pauta explica la
mejora de ventas del primer semestre. Después revisar por qué
la reserva da dos «Conversion» (AW-16801398129), crear las conversiones (las creo yo, confirmado) y
no quitar al usuario «F.». Carles (Mister Ads) gestiona las campañas sobre mis conversiones, sin crear otras.

**11. Cover Manager** (lo más crítico)
1. ✅ Email a Hospitality@covermanager.com (gestor directo de la cuenta), Bernardo en copia: acceso de
   usuario y si con el paquete Standard se puede meter GTM en el módulo de reservas y con qué coste.
   Enviado el 17/12 (14:45 aprox., hora de Madrid) con el OK de Javi.
2. ✅ Respuesta (18/12, leída 19/12): GTM solo con Premium, 199 €/mes (179 € en promoción de diciembre). Si hay coste extra, lo negocia Comind con Hospitality: avisar a Bernardo antes de aceptar nada.
3. ✅ Acceso a Cover Manager (19/12): Javi ya entra y ha visto dónde se cambia el GTM. Riesgo: el campo
   admite un contenedor; si se cambia, deja de cargar el que hay hoy. Plan de prueba segura (19/12):
   a) apuntar el ID que hay hoy y los otros campos de la pantalla (sin tocar);
   b) Tag Assistant en el módulo con reserva de prueba: qué dispara el GTM de Cover Manager y qué la web;
   c) el módulo es un iframe (verificado 19/12): contenedor aparte y mínimo en Cover Manager que pasa la
      reserva a la web por postMessage; GTM-PMBTGC98 en la web la recibe y dispara (decisión de Javi 19/12);
   d) cambio en hora sin reservas, reserva de prueba, comprobar y, si algo falla, volver al ID anterior;
   e) liberar la reserva y apuntarlo aquí.
4. Medir la reserva confirmada y que llegue a GA4, Google Ads y Meta (y luego CAPI).
5. Probar con una reserva de prueba y liberarla.

**12. Meta CAPI con Addingwell**: antes, en el Administrador de eventos, ver si hoy llegan eventos por la API de conversiones (19/12: PixelYourSite no los manda). Con el acceso a Addingwell (✅ 29/12), crear el contenedor server-side, el
subdominio en SiteGround (https://my.siteground.com/) y la etiqueta de CAPI con deduplicación.

**13. Publicar**: (el GTM antiguo se quita **a la vez** de la web y de Cover Manager, o seguiría midiendo sin consentimiento) antes, prueba de reserva con GTM-5GMKJ5CZ (vista previa) en Cover Manager. Con todo probado, publicar GTM-5GMKJ5CZ y ponerlo en el campo KEY de Cover Manager, publicar GTM-PMBTGC98 y cambiar en WordPress GTM-NGK54H7K por GTM-PMBTGC98 y verificar con
Tag Assistant que todo dispara.

**14. Avisar** (✅ enviado el 31/12): email a Bernardo (hilo «Comind / La Baja») con lo que está listo; enseñarlo antes.

## Otras tareas

| Fecha | Tarea | Fuente |
|---|---|---|
| 11/12 | Contestar a Bernardo (audio del 09/12) sobre el precio para sus 2-3 primeros clientes. Antes, pedirle sus números: fee del cliente, inversión en Meta y coste de redes | Fireflies 09/12 |
| 11/12 | restauWant: confirmar si hay reunión el viernes (Bernardo la propuso; Stephanie no ha contestado) | Gmail 09/12 |
| antes del 31/12 | La Baja: detectar si alguna cuenta es de Blended para traspasarla antes de que salgan | Gmail 10/12 |
| confirmar | Contactos de paid media para Bernardo (pendiente desde el 03/11). El 16/12 Bernardo dice que Carles (Mister Ads), recomendación mía, hará la gestión de La Baja: confirmar con Javi si esto la cierra | Gmail 16/12 |

- ✅ 21/12: Bernardo da el OK a la propuesta de conversiones (solo reserva; teléfono/email como eventos; chatbot de WhatsApp en fase 2).
- ✅ 29/12: Javi confirma que ya es administrador en el GTM de La Baja.
- ✅ Cover Manager contestó el 21/12 (9:45): GTM exige Premium; con él pasan el manual y ayudan. No responde a las 3 preguntas técnicas del 19/12.
- 05/01: Bernardo vuelve y retoma los pendientes con Poncho (viaja del 30/12 al 4/1; disponible por WhatsApp). Ese día, comprobar qué accesos han llegado.
- 07/01 (jueves): Bernardo presenta a Poncho el diagnóstico y el plan de marca. Fechas tentativas de Bernardo: Google Ads después del 11/01 (si Poncho aprueba, con Carles), sesión de fotos el 12/01 y Meta después del 15/01.
- ✅ La Baja: «eventos automáticos» de Meta rechazados el 30/12 (OK de Javi). Ya no se activan solos el 07/01.
