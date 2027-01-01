# La Baja Marisquería Mexicana

- Web: https://www.labajamarisqueriamexicana.com/ (WordPress)
- Reservas: Cover Manager. TPV: Ágora. Sin banner de consentimiento hoy.
- Primer cliente de Comind. Factura ~50.000 €/mes; 4,8 de valoración; quizá un segundo local.
- Agencia anterior: Blended.
- Campañas de Comind: diagnóstico y setup en diciembre; Google Ads y Meta desde enero. Inversión
  estimada 600-800 €/mes (Bernardo recomienda un mínimo de 1.000 €).

## Condiciones (reunión del 09/12, Fireflies)

Setup de medición: **400 € + IVA**, hasta 10 h; si hace falta más, aviso antes de seguir.

## Alcance acordado (mi email del 09/12 + respuesta de Bernardo del 10/12)

1. Revisar lo que hay: GA4, GTM, píxel de Meta y Google Ads. *OK.*
2. Consentimiento: **cumplir la ley** (Bernardo se lo sugiere al cliente). Hay que poner CMP y Consent
   Mode v2.
3. GTM en el WordPress; GA4, Google Ads y Meta con la reserva online como conversión, por canal.
   *Bernardo añade*: **API de conversiones de Meta** y eventos de clic en **llamar, WhatsApp y cómo
   llegar**.
4. Cover Manager: que la medición llegue al proceso de reserva. *OK.*
5. Hasta la venta (reserva ↔ pago en Ágora o Cover Manager, GCLID a Cover Manager, venta a Google Ads
   y Meta). *Bernardo propone*: primero la reserva de punta a punta y la venta con lo que quede de las
   10 h; si no da, le digo qué falta.

## Compromiso enviado el 10/12 (respuesta a Bernardo en el hilo)

Con los 400 €, salvo algo extraño al entrar:
1. Pixelado completo: accesos y traspaso de Blended, revisión, CMP + Consent Mode v2, GTM, GA4/Ads/Meta
   con la reserva por canal, clics en llamar, WhatsApp y cómo llegar.
2. Meta CAPI con GTM server-side. Servidor externo (p. ej. Stape) a cargo del cliente; coste según
   tráfico. Hay que comprobar que el hosting permite el subdominio.
3. Cover Manager: medición hasta la reserva.
Si sobran horas: GCLID en Cover Manager y asociación reserva ↔ ticket. Fuera: subir conversiones offline.

Fecha: una semana desde tener todo (admin GA4/GTM/Ads/Meta, WordPress, DNS u hosting, info de Cover
Manager, servidor contratado u OK para contratarlo a su nombre). Si veo algo raro, aviso ese día.

Estimación interna (no enviada): revisión 1 h, implementación 2-3, Blended y accesos 1-2, Cover Manager
1,5-2, CAPI 2-3 → 7,5-11 h.

## Reunión de accesos (16/12, Fireflies 01M9TJCBQ7J7YCHWWD440VGK5E)

Poncho mantiene la titularidad de todo; Bernardo y yo, permisos operativos.
- Google Business Profile: propietario principal Víctor Ruiz Carmona (pendiente de regularizar). Poncho nos añade como gestores.
- GA4: Poncho nos añade como editores y quita a Ana García (aviso de acceso recibido el 16/12).
- Search Console (✅ hecho el 30/12, ver el final; sí existía una de Ana García): no existe. La creamos nosotros y le damos a Poncho el permiso de propietario (min. 19:13-20:12). El «crear propiedad de GA4» del resumen de Fireflies es en realidad esto: GA4 ya existe.
- GTM: tengo acceso (16/12) a la cuenta «La Baja Marisqueria Mexicana» (6260276072), con un único contenedor GTM-PMBTGC98 (creado en dic. 2024), vacío y NO instalado en la web. La web carga GTM-NGK54H7K, que no está en esa cuenta: es de otra persona. Plan: montar todo en GTM-PMBTGC98 y, ya probado, cambiar el snippet en WordPress (al quitar NGK54H7K se van la conversión de Ads y la GA4 que dispara).
- Google Ads: Poncho nos invitó con acceso estándar, pero le pide llave de acceso (passkey); Google le manda el enlace de recuperación en 6 horas. El usuario «F.» (está en México) creó la cuenta, invitó a Poncho y entró hace dos días: no quitarlo por ahora. Bernardo cierra con Poncho el último paso mañana o pasado (10 min).
- WordPress: acceso admin. Hosting en SiteGround: acceso para el subdominio de la CAPI.
- Meta: yo entro como administrador (a mi Gmail); Poncho tenía que repetirlo con Bernardo. Dos personas entraron hoy en la cuenta: no borrar usuarios hasta validar accesos.
- Reparto (recap mío, min. 57:02): yo reviso sobre todo las cuentas publicitarias; Bernardo, la página.
- Cover Manager: paquete estándar. Bernardo pregunta a su ejecutiva si permite GTM y me pone en copia. Pedí también que Poncho nos pase usuario y contraseña de Cover Manager.
- Ágora: perfil «Consulta» con permisos limitados para Bernardo; él confirma acceso para externos.
- Cookies: vía legal confirmada por Poncho. Yo elijo herramienta (básica o avanzada) y le paso el registro.
- 16/12 (tarde): tengo aceptados todos los accesos: Business Profile, Meta, GA4, GTM, WordPress (usuario y contraseña) y SiteGround (usuario y contraseña). Falta Google Ads y Cover Manager.
- 21/12: para entrar en SiteGround hace falta un código de verificación que le llega a Poncho: hay que coordinarse con él cada vez (o pedirle que añada mi correo como colaborador con acceso propio). Revisión de copias de seguridad pendiente de ese código.
- Contrato COMIND-Poncho entre hoy y mañana; primer mes se factura en enero. Bernardo quiere avanzar el diagnóstico antes de agendar la siguiente sesión (intenta antes de Navidad). Vacaciones de Bernardo aprox. 30/12-3/1.
- Quedé en escribir a Bernardo después para coordinarnos (min. 59:22).

## Siguientes pasos enviados a Bernardo (16/12, email «Comind / La Baja · Siguientes pasos»)

Reparto en 10 puntos. Lo mío: GTM nuevo (antes de cambiarlo en la web, replico lo que mide el antiguo), GA4, conversiones de Ads y Meta (le pido reconfirmar que las creo yo, como dijo el 10/12), CAPI con Addingwell gratis (100.000 peticiones/mes; La Baja ~3.000) a nombre del cliente, Cover Manager (lo más crítico).
Le pregunto: quién crea Search Console (validación con fichero en el servidor), quién hace los cambios de web que no son los botones (los botones, él), y quién pide a Poncho el registro en CookieYes y Addingwell (propongo escribirle yo con Bernardo en copia).
Cookies: CookieYes gratis (5.000 páginas vistas/mes; La Baja 971-1.153 en sep.-nov. y 19 páginas); si se pasa, Basic 9 € + IVA/mes (90 €/año anual). En el gratis, al llegar al límite el banner deja de salir. Complianz descartado (no me gusta).
Ágora: cuando los 9 puntos funcionen y se vea la carga de horas. Contrato y factura fuera (ya pactado).
Javi le avisa por WhatsApp.

## Respuesta de Bernardo a «Siguientes pasos» (16/12, 19:34 hora de Madrid, Gmail)

Verificada en el hilo «Comind / La Baja · Siguientes pasos». Punto por punto:
1. Google Ads: lo ve él con Poncho el 17/12 temprano.
2. Search Console: «Tú, adelante» (la hago yo).
3. CookieYes plan gratuito: aprobado.
4. GTM nuevo, replicando antes lo del antiguo: de acuerdo.
5. GA4: de acuerdo.
6. Cambios en la web: «Mejor hazlos tú, por favor, incluidos los botones, y vamos viendo lo de las horas».
   WhatsApp: antes hay que verlo con Poncho; si no quiere o no puede contestar, no se activa. Va en el email a Poncho.
7. Conversiones de Ads y Meta: las creo yo. Carles (Mister Ads), recomendación mía, hará la gestión y
   monta las campañas sobre mis conversiones, sin crear otras.
8. CAPI con Addingwell a nombre del cliente: de acuerdo.
9. Cover Manager: el 17/12 temprano lo ve con la ejecutiva y me avisa.
10. Ágora, después: de acuerdo.
Email a Poncho (CookieYes, Addingwell, WhatsApp): lo mando yo con Bernardo en copia; él hace el seguimiento.
Lo suyo: Google Ads con Poncho, ejecutiva y accesos de Cover Manager, seguimiento de mi email a Poncho.

Tareas en orden y con pasos: [tareas.md](../../tareas.md).

## Cover Manager: grupo de WhatsApp (17/12)

Bernardo abrió un grupo con Alejandra (Cover Manager) y le preguntó si con el paquete Standard puedo poner
mi GTM en el módulo de reservas sin pagar extra. Respuesta (13:26): esas dudas van a **Hospitality**, el
gestor directo de la cuenta, que es con quien se negocia un posible extra; mandar email a
Hospitality@covermanager.com pidiendo la información. Fuente: captura del grupo que me pasó Javi.
Email enviado el 17/12 (14:45 aprox., hora de Madrid) a Hospitality@covermanager.com, Bernardo en copia,
asunto «Comind / La Baja Marisquería Mexicana · Cover Manager»: pido usuario de acceso y si con el paquete
Standard puedo meter GTM en el módulo de reservas, y si no, qué coste tendría. Pendiente de respuesta.

## Cover Manager: acceso (19/12)

Javi ya tiene acceso a Cover Manager y ha visto dónde se cambia el GTM del módulo de reservas. No se ha
tocado nada. Riesgo que señala Javi: si cambia el contenedor, se quita el que hay hoy y lo que mida.
Sin verificar aún: qué ID hay hoy en ese campo (¿GTM-K5SP3SZ?), de quién es y qué dispara. Del 11/12 se
sabe que GTM-K5SP3SZ carga G-8JEQGRT5G0, que no enviaba hits; las dos «Conversion» de Ads y el Purchase
de Meta pueden venir de la web (/gracias-por-reservar/) y no del módulo: confirmarlo antes del cambio.
Plan de prueba segura en tareas.md (tarea 11, paso 3).

Verificado el 19/12 (código de la home): el módulo es un **iframe** de
https://www.covermanager.com/reservation/module_restaurant/la-baja-marisqueria-restaurante-mexicano-madrid/spanish
dentro de un módulo de código de Divi, con iframeResizer de Cover Manager. La home carga GTM-NGK54H7K y gtag
de AW-16801398129.
Decisión de Javi (19/12): no poner el mismo GTM en la web y en Cover Manager, porque con el módulo integrado
duplica (page_view y sesión propios dentro del iframe). Propuesta: en Cover Manager, un contenedor aparte y
mínimo que solo pase los eventos de la reserva a la web por postMessage; en la web, GTM-PMBTGC98 los recibe y
dispara GA4, Ads y Meta (una sesión, consentimiento de CookieYes de la web). La conversión de reserva, desde un
solo sitio (se quitará la de /gracias-por-reservar/). Pendiente: ver qué eventos mete Cover Manager en el
dataLayer del iframe.

Email a Poncho enviado el 19/12 (asunto «Comind / La Baja», Bernardo en copia, con el «envíalo» de Javi):
1) cambiar mi usuario de GTM a Administrador para crear el segundo contenedor (el de Cover Manager);
2) registrarse en CookieYes (gratis) y darme acceso; 3) registrarse en Addingwell (gratis) y darme acceso,
por si hace falta. Mientras tanto, Javi monta la configuración en un GTM suyo y luego la exporta e importa.
**Campo GTM en Cover Manager (captura de Javi, 19/12)**: «Analítica y fidelización > Activar Google Tag
Manager: Sí», KEY = **GTM-NGK54H7K** (el mismo GTM ajeno de la web). O sea, el campo funciona hoy con el
paquete Standard, aunque Hospitality diga que GTM es de Premium.
Lo que carga el módulo (iframe), leído el 19/12 sin reservar: GTM-NGK54H7K (GA4 G-XLEEWYJWHE page_view y
scroll; Ads AW-16801398129 page_view), GTM-K5SP3SZ con G-8JEQGRT5G0 (sí envía page_view; parece de Cover
Manager), píxel de Meta 814326154178661 (origen sin confirmar: NGK54H7K u otro campo de Cover Manager).
Hoy ya hay doble page_view (web + iframe) en G-XLEEWYJWHE y AW. Hipótesis sin verificar: una de las dos
«Conversion» de Ads de la reserva sale del módulo vía NGK54H7K. Si se cambia el campo, se pierde todo lo de
NGK54H7K dentro del módulo.
Prueba del 19/12 (~10:30 hora de Madrid): Javi cambió el campo a GTM-W6GDJ5VL unos minutos. Carga bien
(con Standard) y desaparecen NGK54H7K y el píxel de Meta del módulo (el píxel venía de NGK54H7K). Con Tag
Assistant, de fecha/hora/zona al formulario de datos Cover Manager **no mete eventos propios en el dataLayer**
(solo Consent Initialisation, Initialisation, Container loaded, DOM Ready, Window Loaded). Sin reserva hecha.
Consecuencia: la reserva no se puede escuchar del dataLayer del módulo. Vía probable: la página de la web
/gracias-por-reservar/ (cs_est=true), donde ya dispara el Purchase de Meta (11/12); verificar que se llega ahí
al confirmar.
Reserva de prueba con el módulo abierto suelto (no dentro de la web), 19/12: «Pepe Gonzalez», 17-02-2027 13:30,
2 personas, Terraza (hay que cancelarla). La confirmación («Gracias por reservar…») se pinta en la misma URL,
sin parámetros, y **tampoco mete ningún evento en el dataLayer**. Ojo: W6GDJ5VL estaba vacío, sin activadores
de clic, formulario ni visibilidad, así que GTM no generaba eventos automáticos.
Opciones para marcar la reserva: (a) la redirección de la web a /gracias-por-reservar/ (vista el 11/12 desde
la web; ver si es un ajuste de Cover Manager); (b) en W6GDJ5VL, activador de visibilidad del texto «Gracias por
reservar» y postMessage a la web.
**Puente que ya existe (leído en la home el 19/12)**: la web tiene un Custom HTML (estilo GTM, seguramente de
GTM-NGK54H7K) que escucha postMessage del iframe. Si llega {type:"event", event:"reservar", parameters:{event_category,
event_label, email, phone, value}, redirectUrl}, hace dataLayer.push({event:"reservar", ...email, phone, value})
y redirige a redirectUrl a los 400 ms (de ahí /gracias-por-reservar/?cs_est=true). Ojo: mete email y teléfono
en claro en el dataLayer. Falta saber quién envía el mensaje desde el iframe: si es GTM-NGK54H7K dentro del
módulo, al cambiar el campo de Cover Manager se pierden la redirección, el Purchase de Meta y las conversiones.
En Cover Manager no hay ajuste de redirección (pestañas «Analítica y fidelización» y «Datos para integrar»).
Prueba 2 (19/12, ~10:43): en GTM-W6GDJ5VL, activador de visibilidad del elemento con ID info_end_txt
(observar cambios del DOM). En la vista previa, tras una segunda reserva de prueba, aparece el evento
gtm.elementVisibility: **el activador detecta la confirmación dentro del iframe.** Siguiente: etiqueta que mande
postMessage a la web con el mismo formato que ya escucha la web ({type:"event", event:"reservar", parameters,
redirectUrl}), sin email ni teléfono en claro. Hay dos reservas de prueba que cancelar.
Montado por mí en GTM-W6GDJ5VL (cuenta javiersanchopiqueras.com 1016500972, contenedor 328588504, espacio 2),
19/12, sin publicar: activador 4 «Visibility - Reserva confirmada (info_end_txt)» (una vez por página, Click Text
contiene «Gracias por reservar») y etiqueta 5 «cHTML - Puente reserva a la web (postMessage)» (código en gtm/).
En GTM-PMBTGC98 (espacio 2), 19/12, sin publicar: activador 3 «Pageview - Todas las páginas», etiqueta 5
«cHTML - Receptor reserva Cover Manager (postMessage)» (solo acepta origen https://www.covermanager.com; mete
reserva_confirmada en el dataLayer y redirige a la URL recibida si es de la web, a los 800 ms) y activador 4
«CE - reserva_confirmada», donde irán GA4, Ads y Meta. Código en gtm/. Mientras la web cargue NGK54H7K, el
receptor que actúa es el de NGK54H7K (mismo formato de mensaje).
Implementación completa en GTM-PMBTGC98 con IDs FALSOS (19/12, sin publicar; compila en vista rápida):
- Constantes: C - GA4 ID medición (G-TEST000000), C - Google Ads ID (solo número) (000000000), C - Google Ads
  etiqueta conversión reserva (TEST_LABEL_RESERVA), C - Meta píxel ID (000000000000000), C - Meta evento reserva
  (Schedule, por decidir). Para pasar a real: cambiar solo esas constantes.
- Google tag GA4 y Google tag Ads (Initialization), vinculación de conversiones; GA4 eventos reserva
  (transaction_id = reserva_id), click_llamar, click_como_llegar, click_whatsapp; conversión de Ads de reserva
  (orderId = reserva_id); Meta base + PageView, Meta reserva (eventID = reserva_id) y Meta Contact, las de Meta
  solo con ad_storage concedido.
- El receptor genera reserva_id único por reserva.
- Ojo: el Google tag de GA4 activó solo la recogida automática de datos proporcionados por el usuario
  (email/teléfono/dirección): revisar y desactivar en el Google tag antes de producción.
- CMP: CookieYes montado el 29/12 sin publicar (ver «29/12 — CookieYes»). Las etiquetas de Meta solo disparan con consentimiento.
Pendiente: probarlo desde la web y confirmar la URL de redirección contra NGK54H7K.
Contenedor de Cover Manager: **GTM-5GMKJ5CZ** (cuenta de La Baja, creado el 29/12, sin publicar). El provisional era GTM-W6GDJ5VL (cuenta de Javi, 19/12). El de la web es GTM-PMBTGC98.
Respuesta de Hospitality (Bárbara Muñoz, Loyalty Specialist, 18/12 09:08 hora de Madrid, en el hilo del 17/12;
en copia Bernardo, info@ y admin@labajamarisqueriamexicana.com), leída el 19/12:
- Usuario: lo crean si les digo correo y contraseña (Javi ya tiene acceso por otra vía).
- GTM: solo con el **paquete Premium** (todas las integraciones). 199 €/mes, en promoción en diciembre a
  179 €/mes. Incluye además integración con TPV (ticket medio y consumido), política de cancelación con
  tarjeta, prepago, lista de espera, cross-selling, email marketing y Cover AI.
- Sin contestar todavía. Si hay coste extra, lo negocia Comind: avisar a Bernardo antes de aceptar nada.
- Duda abierta: Javi ve en su acceso dónde se cambia el GTM. Comprobar si ese campo funciona con Standard
  o solo con Premium (y si GTM-K5SP3SZ del módulo es de Cover Manager).

## WhatsApp con Bernardo (17/12, 13:41-13:56)

- Cover Manager: «adelante» a que escriba yo a Hospitality y le copie.
- WordPress con Claude Code: OK, siempre que no se comparta la info para «mejorar el modelo de Anthropic».
- WhatsApp: Poncho dice que se podría si se automatiza; ahora no tiene forma de atenderlo. Bernardo:
  por ahora no se mete.
- Google Ads: Bernardo pasa un gráfico de ventas mensuales (crecimiento en 2026 concentrado en el primer
  semestre) y pide intentar sacar el histórico de Ads: cree que la pauta explica esa mejora. Yo: primero
  el acceso. Bernardo tiene llamada con Poncho a las 17 h.

## Horas (máx. 10 h)

| Fecha | Qué | Horas |
|---|---|---|
| 16/12 | Reunión de accesos con Poncho (11:30-12:30) | 1 |
| | Resto: sin apuntar aún (revisión 11/12, emails) | ? |

## Revisión desde fuera (11/12, Tag Assistant)

| Etiqueta | Dónde | Qué se ve |
|---|---|---|
| GTM-NGK54H7K | Web (snippet en la página) | Sin acceso. Carga la etiqueta de Google con AW-16801398129 y G-XLEEWYJWHE |
| AW-16801398129 | Dentro de GTM-NGK54H7K | Envía page_view |
| G-XLEEWYJWHE | Dentro de GTM-NGK54H7K | Envía page_view |
| GTM-K5SP3SZ | Probablemente el módulo de reserva de Cover Manager (sin confirmar) | Carga G-8JEQGRT5G0 (GT-KVFVJGS) |
| G-8JEQGRT5G0 | Módulo de reserva (1 de 2 páginas) | No envía hits |

Reserva de prueba (11/12; la liberación ya la gestioné yo) al completar en Cover Manager:
- Google Ads AW-16801398129: dos hits «Conversion» (posible duplicado o dos acciones; mirar en Ads).
- GA4 G-XLEEWYJWHE: solo page_view y user_engagement; la reserva no llega a GA4.
- Meta: píxel 814326154178661 con PageView y Purchase. El Purchase lo dispara la web en
  /gracias-por-reservar/ (configurado a mano, parámetro cs_est=true), sin valor ni moneda.
- Todo se dispara sin banner de consentimiento.

Formulario de contacto (/contacto/, 11/12): el envío no se mide en ningún sitio. GA4 solo recoge scroll,
form_start y page_view; Google Ads, page_view; Meta, PageView y un SubscribedButtonClick detectado
automáticamente (no configurado). No estaba en el alcance acordado.

Clics de contacto: no hay botón de WhatsApp ni enlace de cómo llegar; teléfono, email y dirección no son
clicables. Para medirlos hay que añadirlos en la web (no estaba en el alcance): decírselo a Bernardo.

Formulario de contacto: no tiene casilla de aceptación ni aviso de privacidad (fuera de medición; a
revisar con quien lleve lo legal).

Informe de la revisión (11/12), con estilo COMIND: https://claude.ai/artifact/QVk5aVBMB8iJz4iJcrQU1x
(copia con logo y capturas en informe-revision-2026-12-11/, con la versión PowerPoint para enviar). Privado, sin compartir aún.

Hipótesis (sin confirmar): el GTM de la web es GTM-NGK54H7K; G-XLEEWYJWHE es dudoso (va dentro de ese GTM,
pero puede ser de la agencia de enero-junio). Confirmar propietarios con Poncho el 16/12. Preguntar a Poncho de quién son GTM-NGK54H7K, las dos GA4 y la
cuenta de Ads, y si GTM-K5SP3SZ es suyo o de Cover Manager.

## Accesos (lo que pedí y cómo está)

| Qué | Estado |
|---|---|
| Admin de GA4, GTM, Google Ads y Meta Business | Irán a javier@comind.es, que crea Bernardo |
| Google Ads (328-495-0321) | ✅ Administrador desde el 29/12 con info@javiersanchopiqueras.com |
| WordPress | Acceso admin (16/12) |
| Cover Manager: paquete, API, GTM/GCLID/UTM en el widget | Acceso de Javi desde el 19/12; GTM en el módulo, en prueba |
| Ágora: cómo se asocia reserva y ticket | Lo investiga Bernardo |
| Blended: qué cuentas son de quién y traspaso | Videollamada solo con el cliente, sin Blended. Blended sale el 31/12; si aparece algo suyo, se traspasa |
| Hosting (subdominio de la CAPI) y Ágora | Pedidos el 10/12 |

## Pendiente de Bernardo

- A quién facturo (dijo que lo confirma el lunes o martes).
- Respuestas a los 8 puntos del 10/12 y OK para la revisión desde fuera.

## Historial

- 09/12: reunión con Bernardo (Fireflies). Email con plan y accesos enviado ese día, con el asunto
  equivocado («La Baja · Medición: qué voy a hacer y qué necesito»).
- 10/12: Bernardo responde punto por punto en ese hilo.
- 10/12: le contesto en el hilo con el compromiso de alcance y la fecha.
- 10/12 (noche): Bernardo responde a los 8 puntos. Tendré acceso a todo; la agencia actual lleva pocos
  días y solo hace redes, no tiene nada. La duda es una agencia anterior (enero-junio). Píxeles y
  conversiones nuevas los creo yo. Hosting: lo gestionan ellos. Cover Manager y Ágora: los pide al
  cliente (Poncho, el dueño). Tráfico: lo vemos en GA4. Revisión desde fuera: adelante; avisa al cliente.
- 11/12: invitación «COMIND x LA BAJA | Acceso a Cuentas», miércoles 16/12, 11:30-12:30, con Poncho
  (ficha de Google, Meta, Google Ads, GA4/GTM/Search Console, WordPress/hosting/dominio, Cover Manager,
  Ágora). Cuenta dentro de las 10 h.
- 11/12: le mando el informe (PowerPoint) como primera visión. Bernardo responde: los botones de llamar,
  WhatsApp y cómo llegar los pone él (con Claude) o le ayudo; pregunta por Stape con plan gratuito.
- 11/12: le contesto: botones los pone él, como enlaces estándar (tel:, wa.me, Google Maps), y los marco
  cuando estén; para la CAPI propongo Addingwell (gratis hasta 100.000 solicitudes/mes, frente a 20.000 de
  Usercentrics y 10.000 de Stape), explicando que soy partner de los tres. A nombre del cliente; confirmo
  volumen con GA4.
- 10/12: Bernardo acepta. Le mando 8 puntos: reuniones por mi calendario, reuniones dentro de las horas,
  accesos (Ads, Meta, GA4, GTM, quién crea píxeles, hosting), qué tiene hoy la agencia, contacto con
  Cover Manager, acceso a Ágora, tráfico, y empezar ya con una revisión desde fuera con datos de prueba.

### Prueba en la web (19/12)
- GTM-NGK54H7K está pegado a mano en header.php del tema Divi (tema padre, sin hijo): script tras `<meta charset>` y noscript tras `<body>`. Una actualización de Divi lo borraría. No se toca.
- Para probar, Javi ha añadido GTM-PMBTGC98 en Divi → Opciones del tema → Integración → código del `<head>` (formato nuevo con gtag('js')). Verificado: la home carga NGK54H7K y PMBTGC98 a la vez. PMBTGC98 sigue sin publicar (solo vista previa).
- Etiquetas de Meta en PMBTGC98 cambiadas a fbq('trackSingle', píxel) para no mandar eventos al píxel real.
- La web tiene el plugin PixelYourSite (probable píxel de Meta): revisar duplicados antes de pasar a real.
- Para deshacer: desactivar «Habilitar código de la cabecera» en Divi → Integración.

### IDs reales que usa hoy NGK54H7K (vistos por Javi en Tag Assistant, 19/12)
- GA4: G-XLEEWYJWHE.
- Google Ads: AW-16801398129, etiqueta de conversión ygjuCPClscgbEPH6w8s- (en /gracias-por-reservar/, con datos de usuario mejorados: parámetro em).
- Meta: píxel 814326154178661, Purchase en /gracias-por-reservar/.
- Estos IDs van en las constantes de GTM-PMBTGC98 solo al pasar a real (con IDs reales, la vista previa también manda datos reales y duplicaría con NGK54H7K).
- Prueba de punta a punta del 19/12: con W6GDJ5VL en Cover Manager, la web recibe el mensaje y en PMBTGC98 disparan GA4 reserva y Ads reserva (vista previa). El receptor antiguo empuja también «reservar».
- Borrada la etiqueta «Google Analytics G-TEST000000» (destino creado solo por Google, con el ID fijo).
- 19/12 10:23: puestos los IDs reales en las constantes de GTM-PMBTGC98 (G-XLEEWYJWHE, 16801398129, ygjuCPClscgbEPH6w8s-, 814326154178661). Sin publicar. Javi vuelve a poner NGK54H7K en Cover Manager y quita PMBTGC98 de Divi hasta el cambio definitivo.

### WordPress conectado a Claude y PixelYourSite (19/12)
- Claude entra en WordPress por la API REST (usuario claude-bot, administrador). Probado el 19/12. Detalle en [web/wordpress-y-pixelyoursite.md](web/wordpress-y-pixelyoursite.md).
- PixelYourSite 11.4.8 (gratis) está activo pero **sin ID de píxel**: no manda nada a Meta, ni navegador ni CAPI. El píxel lo pone GTM-NGK54H7K.
- El «Conversions API System User» que vio Bernardo no sale de PixelYourSite. Falta mirar en el Administrador de eventos si hoy llega algo por servidor.

### GA4: el evento «reservar» actual NO es una reserva (verificado 19/12)
- Propiedad GA4 La Baja: properties/514618034 (G-XLEEWYJWHE). Sin dimensiones personalizadas ni eventos clave.
- Eventos desde 2025: page_view, session_start, first_visit, user_engagement, scroll, click, file_download, form_start, form_submit y «reservar» (504).
- «reservar» solo sale en /landing-page/ (landing de campañas de Google, iframe de Cover con ?source=campaign_google) y casi 1:1 con sus page_view (feb-jun 2026: 493 reservar / 578 pv).
- Prueba en navegador: al cargar /landing-page/ sin tocar nada, GA4 manda page_view y ~5 s después «reservar», sin parámetros. Lo dispara NGK54H7K (probablemente un temporizador o visibilidad). No mide reservas.
- Consecuencia: no hay histórico real de reservas en GA4; no conviene reutilizar el nombre «reservar» para la reserva confirmada.
- 19/12: Javi decide el nombre del evento de reserva en GA4: **reserva_confirmada** (con transaction_id = reserva_id y reserva_origen). Ya cambiado en la etiqueta de GTM-PMBTGC98, sin publicar. Va como evento clave.

### 19/12 15:00 — Google Ads y GA4
- Etiqueta de conversión de reserva corregida: es `ygjuCPClscgbEPH6w8s-` (L minúscula, copiada del hit de Tag Assistant). En GTM-PMBTGC98 estaba con I mayúscula; corregida sin publicar.
- Las «dos conversiones» de Ads al reservar son un único envío doble de la etiqueta de Google: mismo Transaction ID y mismo random, una a /pagead/conversion/ y otra a /ccm/conversion/. Google Ads cuenta una.
- Comprobado: cargar /landing-page/ sin reservar NO dispara la conversión de Ads (solo el «reservar» falso de GA4).
- GA4 (vía Chrome de Javi, cuenta info@, propiedad «La Baja Marisquería»): creada la dimensión personalizada de evento «ID de reserva» = parámetro `reserva_id`. En GTM-PMBTGC98 (etiqueta 20, sin publicar) el evento manda ahora `reserva_id` además de `transaction_id` (que GA4 no muestra fuera de comercio electrónico).
- Evento clave `reserva_confirmada`: la interfaz nueva de GA4 solo deja marcar con la estrella eventos ya recibidos. Hay que marcarlo el día del cambio, en cuanto aparezca en Administrar → Eventos → Eventos recientes. En la propiedad solo existe `purchase` como evento clave por defecto (sin datos).

### 19/12 16:09-16:12 — Emails a Bernardo (hilo «Comind / La Baja · Siguientes pasos»)
- Resumen enviado: estado actual (sin cookies; «reservar» de GA4 falso; Ads y Meta como purchase), lo hecho (GTM nuevo, segundo GTM en Cover Manager por el ID de reserva para cruzar a futuro con TPV, Meta y CAPI por GTM) y lo que falta (de Poncho: admin GTM, CookieYes, Addingwell; acceso a Google Ads). Lo técnico de Cover Manager se contesta aparte.
- Segundo email: web conectada a Claude (cambios de código/estilo a petición) y propuesta de conversiones: solo la reserva como conversión; teléfono y email clicables y medidos como eventos; WhatsApp según si lo atienden (chatbot como posible fase 2). Bernardo da el OK el 21/12 (ver abajo).
- 19/12 16:18: respuesta enviada a Cover Manager (Bárbara Muñoz, hospitality@), con copia a Bernardo y a info@/admin@ de La Baja. Explica el montaje con segundo GTM y postMessage, y pregunta: 1) si es como lo montan sus clientes; 2) si el módulo puede lanzar un evento propio al confirmar la reserva, con el ID (hoy se detecta por el texto en pantalla); 3) si hay eventos en los pasos intermedios (día/zona/hora → datos personales → envío). Hilo marcado como leído y con estrella. No se preguntó por el campo GTM en plan Standard frente a Premium.

### 21/12 — Respuesta de Bernardo y mis contestaciones (hilo «Comind / La Baja · Siguientes pasos», Gmail 1a27fae78c854877)
- Bernardo (12:01, hora de Madrid): OK a que solo la reserva sea conversión, con teléfono y email como eventos, y al chatbot de WhatsApp en una fase 2 (Poncho no tiene ahora cómo atenderlo). Pregunta si Cover Manager se puede conectar sin Premium y si tengo el código de la web en local.
- Le contesto (12:39): el GTM en Cover Manager funciona con el plan actual y está montado, sin publicar; sin el paquete Premium no hay integración avanzada, con cada paso de la reserva como evento. Trabajo directamente en producción: antes de cada cambio compruebo que hay copia en SiteGround y después reviso la web (procedimiento en [web/cambios-en-produccion.md](web/cambios-en-produccion.md)). Le pregunto cómo coordinarnos con Poncho para el código de acceso a SiteGround.
- Segundo email (12:40): le recuerdo que sigo esperando el acceso a Google Ads.
- Bernardo contesta el 28/12, después de que le vuelva a escribir por Google Ads (ver abajo).

### 28/12 — Recordatorio a Poncho (hilo «Comind / La Baja», Gmail 1a28d9c50fc07490)
- Enviado a las 9:00 (Barcelona) a marin.poncho@gmail.com, con Bernardo en copia. Pide lo mismo que el 19/12: administrador de GTM, CookieYes y Addingwell. Poncho no había contestado al del 19/12. **No reenviarlo.**
- No hay en Gmail invitación de La Baja a CookieYes ni a Addingwell (28/12).
- Mi rol en GTM está **sin confirmar**: el conector no puede leer roles. Se mira en https://tagmanager.google.com/ > Administrar > Gestión de usuarios.

### 28/12 — Seguimiento de Google Ads a Bernardo (hilo «Comind / La Baja · Siguientes pasos», Gmail 1a27fae78c854877)
- Enviado a las 9:02 (Barcelona) a bernardo@comind.es: le pregunto si pudo ver con Poncho el acceso a Google Ads, pido que inviten a info@javiersanchopiqueras.com cuando lo tengan y ofrezco mirarlo juntos si hay problemas para recuperarlo. **No reenviarlo.**
- El acceso a Google Ads sigue pendiente.

### 28/12 — Respuesta de Bernardo (16:53, hora de Madrid, mismo hilo)
- Lo que pedimos a Poncho sigue pendiente. Bernardo habla con él el 29/12 y espera que termine accesos y altas esta semana, empezando por Google Ads. A 28/12 no ha llegado ninguno.
- Bernardo viaja el miércoles 30/12, vuelve el lunes 4/1 y retoma los pendientes con Poncho el martes 5/1. Mientras, está en WhatsApp.
- Espera que esa semana Poncho lo haya dado todo y yo haya podido terminar, para pasar a la ejecución de campañas.
- Código de SiteGround: escribir directamente a Poncho, con Bernardo en copia.
- Le contesto a las 17:13 (Gmail 1a2bd6db63552ac5): por mi parte no hay problema; para terminar dependo de Poncho (administrador de Tag Manager, CookieYes, Addingwell y Google Ads). Le pido que el 29/12, al hablar con él, le saque: 1) qué día y hora le va bien pasarme el código de SiteGround (tenemos que coincidir); 2) su móvil, para escribirle por WhatsApp. **No reenviar.**
- Bernardo, 17:15 (Gmail 1a2bd6f81f0128a4): «Claro, se lo comento y te aviso». Pendiente de su aviso tras hablar con Poncho el 29/12. No hay que contestarle.

### 21/12 — Respuesta de Cover Manager (Bárbara Muñoz, 9:45, hora de Madrid, Gmail 1a2844034dc448ba)
- Repite que la integración con GTM exige el pack Premium; una vez contratado, pasan el manual y ayudan con la integración.
- No responde a las 3 preguntas técnicas del 19/12. El puente montado en GTM-W6GDJ5VL se probó con el paquete Standard (19/12). Corrección del 29/12: ese contenedor sí tiene una versión publicada (ver 29/12).

### 29/12 — Google Ads: acceso conseguido
Leído el 29/12 con el conector de Google Ads (solo lectura). No se ha cambiado nada en la cuenta.
- Cuenta **328-495-0321**, «La Baja Marisquería | Restaurante Mexicano Madrid». Moneda **MXN** (pesos mexicanos, no
  euros: ojo con los valores de conversión y los costes). Zona horaria Europe/Madrid. No cuelga de ningún MCC en el listado.
- info@javiersanchopiqueras.com es administrador desde el 29/12 a las 12:30 (invitó Poncho); bernardo@comind.es, desde las 12:29.
- El conector solo lee. Para crear conversiones hay que hacerlo en la interfaz o por otra vía, aún sin probar.
- Últimos 30 días: sin gasto ni clics. Campañas en pausa: PMAX, Campaña de Búsqueda, Auténticos Sabores de México,
  [Talent] Local, [Talent] Campaña Búsqueda y [Talent] Campaña Inglés.

| Conversión | ID | Categoría | Estado |
|---|---|---|---|
| Reserva Cover | 7060418137 | SIGNUP | Web, habilitada y principal |
| Reserva de cita | 7399559920 | BOOK_APPOINTMENT | Web, habilitada y principal |
| Envío de formulario para clientes potenciales | 6947026724 | Sin anotar | Web, habilitada y principal |
| Reservacion | 7060489368 | Sin anotar | Eliminada |
| Importadas de GA4 (dos purchase y una reserva) | Sin anotar | Sin anotar | HIDDEN |

- ✅ **Comprobado el 30/12 (solo lectura)**: `ygjuCPClscgbEPH6w8s-`, la etiqueta que usa GTM-PMBTGC98, es la de **«Reserva de cita»** (7399559920), con el
  ID 16801398129 de esta cuenta. Habilitada, principal, cuenta todas las conversiones y sin valor (0 MXN). Es la que sigue el GTM antiguo, así que el
  histórico continúa en la misma acción. No hay que crear otra para publicar.
- «Reserva de cita» registró 122 conversiones atribuidas a anuncios de enero a junio de 2026 (34, 12, 28, 12, 17 y 19); desde julio, ninguna.
  «Reserva Cover» usa otra etiqueta (`TomRCNnc1aYaEPH6w8s-`) y no registra ninguna en 2026.
- Pendiente: revisar las de reserva antes de crear otra, para no duplicar. Javi lo deja para más adelante (29/12): no empezar hasta que lo pida.

### 29/12 — Email a Bernardo: qué falta de Poncho (12:33, hilo «Comind / La Baja · Siguientes pasos»)
- Enviado con el «envíalo» de Javi. **No reenviarlo.** Resuelto el mismo día: los cuatro puntos están (ver el email de las 13:19).
- Le digo que ya tengo acceso a Google Ads y que faltan cuatro cosas de Poncho, a ser posible antes de su viaje (30/12):
  1. Registro en CookieYes y acceso.
  2. Registro en Addingwell y acceso.
  3. Su móvil, para coordinar la entrada a SiteGround.
  4. Administrador en Google Tag Manager. Mi rol actual sigue sin comprobar: el conector da error de permisos al leer usuarios.

### 29/12 — GTM: administrador conseguido
- Javi confirma que ya tiene administrador en el GTM de La Baja (cuenta 6260276072). Confirmado por él; el conector no
  puede leer los roles. Resuelve el punto 4 del email a Bernardo de las 12:33 y lo que estaba «sin confirmar» el 28/12.
- De Poncho quedan tres cosas: CookieYes, Addingwell y su móvil para SiteGround.
- El segundo contenedor (el de Cover Manager) ya se puede crear en la cuenta de La Baja. Creado el mismo día con el OK de Javi (ver abajo).

### 29/12 — Addingwell: acceso conseguido
- Javi confirma que ya tiene acceso a Addingwell. Resuelve el punto 2 del email a Bernardo de las 12:33. No se ha configurado nada.
- De Poncho quedan dos cosas: CookieYes y su móvil para SiteGround (hace falta también para el subdominio de la CAPI).

### 29/12 — GTM: contenedor definitivo de Cover Manager creado (GTM-5GMKJ5CZ)
- Con el «sí» de Javi. Cuenta de La Baja 6260276072, contenedor 330126704, espacio 2, nombre «labajamarisqueriamexicana.com - Cover Manager».
- Copiado del provisional GTM-W6GDJ5VL: activador 3 «Visibility - Reserva confirmada (info_end_txt)», etiqueta 4
  «cHTML - Puente reserva a la web (postMessage)» y las 13 variables integradas. Código en gtm/emisor-cover-5GMKJ5CZ.html.
- Comprobado por API: misma configuración que el provisional y compila en vista rápida. **Sin publicar** (solo existe la
  versión 1, vacía). **Sin probar** con una reserva: lo probado el 19/12 fue el provisional.
- No está puesto en Cover Manager. En el cambio definitivo hay que publicarlo y poner GTM-5GMKJ5CZ en el campo KEY.
- **Corrección**: el provisional GTM-W6GDJ5VL no estaba «sin publicar»: su versión 2, con el puente, está publicada desde el
  19/12 a las 11:11 (hora de Madrid). No consta quién la publicó. Solo actúa donde esté instalado ese ID. Sin comprobar hoy qué ID
  hay en Cover Manager; según lo apuntado el 19/12, Javi volvía a poner GTM-NGK54H7K. El provisional no se ha tocado.

### 29/12 — CookieYes: montado en GTM-PMBTGC98 (sin publicar)
- Javi ya tiene el script de CookieYes (lo pega él el 29/12). Clave del sitio: `31b8575d457631ca2adc75241071d906`
  (script: https://cdn-cookieyes.com/client_data/31b8575d457631ca2adc75241071d906/script.js). No consta si Javi tiene además
  acceso al panel de CookieYes ni quién creó la cuenta.
- Puesto por GTM, no pegado en la web, porque Consent Mode v2 va en el GTM nuevo (tareas 6 y 9). **No pegar también el script en
  la web**: se cargaría dos veces.
- En GTM-PMBTGC98 (espacio 2): plantilla oficial «CookieYes CMP» de la galería (cookieyeshq, versión 1cbd2d6; permisos: cargar su
  script, leer su cookie, consentimiento y tres ajustes del dataLayer), activador 33 «Consent Initialization - Todas las páginas» y etiqueta 34
  «CookieYes - CMP + Consent Mode v2». Por defecto todo denegado salvo security_storage; espera de 2.000 ms.
- Activador 35 «CE - cookie_consent_update (CookieYes)», añadido a «Meta - Píxel base + PageView» para que mida también la página
  en la que se acepta el banner (una vez por página).
- Compila en vista rápida. **Sin publicar y sin probar en la web.** GTM-PMBTGC98 no está instalado en la portada (comprobado el
  29/12: solo carga GTM-NGK54H7K), así que el banner no se ve todavía.
- Al probar: el banner sale; al rechazar no dispara Meta; al aceptar, Meta PageView una sola vez; y la reserva.
- Script leído el 29/12 (sin abrir el panel): está registrado para www.labajamarisqueriamexicana.com; ya manda el consentimiento a
  Google y el evento `cookie_consent_update`; publicado **solo en inglés**, sin enlace a la política de cookies; y con el modo avanzado de Google **desactivado**.
- Por cambiar en el panel (https://app.cookieyes.com/): idioma español y enlace a la política de cookies
  (https://www.labajamarisqueriamexicana.com/politica-de-cookies/). «Allow Google tags to fire before consent» se queda
  **desactivado** (modo básico, ver abajo).
- Fuera del alcance del banner: lo que carga Cover Manager dentro de su iframe (GTM-K5SP3SZ), que es otro dominio.

### 29/12 — Consent Mode en modo básico y accesos
- **Decisión de Javi (29/12): modo básico, no avanzado**, por el poco tráfico. Si se acepta, se mide; si no, no se dispara nada, tampoco Google.
  Los datos bajarán respecto a hoy, que se mide sin banner.
- Aplicado en GTM-PMBTGC98, **sin publicar**: GA4 exige analytics_storage; Google Ads, vinculación de conversiones y Meta exigen
  ad_storage. Las etiquetas base disparan al cargar si ya hay consentimiento, o al aceptar el banner, una vez por página (activadores corregidos el 30/12, ver abajo).
- GTM-5GMKJ5CZ no necesita cambios: solo avisa a la web de la reserva; no mide ni guarda cookies.
- **Consentimiento y reserva**: el módulo es un iframe de www.covermanager.com en 7 páginas (portada, /reserva/, 4 landings y
  /restaurante-mexicano-en-madrid/; código leído el 29/12). El consentimiento no llega al iframe, pero no hace falta: el iframe avisa por
  postMessage y las etiquetas disparan en la web, donde está el consentimiento. No hay enlaces a Cover Manager fuera del iframe en el código de las páginas.
- **Hoy el campo de Cover Manager lleva GTM-NGK54H7K** (HTML del módulo leído el 29/12). El día del cambio hay que ponerlo a la vez que en la
  web: si se queda ahí, GA4, Ads y Meta seguirían disparando dentro del iframe sin pasar por el banner.
- GTM-K5SP3SZ aparece fijo en el código del módulo, además del nuestro; todo apunta a que es de Cover Manager. Carga sin pasar por
  el banner de La Baja y no lo puedo controlar desde nuestros contenedores.
- No se mediría la reserva hecha fuera de la web (enlace directo a Cover Manager, p. ej. desde la ficha de Google o Instagram).
- Por probar: reserva aceptando (una de cada en GA4, Ads y Meta), rechazando (nada) y sin tocar el banner (nada); y aceptar solo
  publicidad, porque CookieYes asocia gtag.js a la categoría de analítica y podría bloquear Google Ads en ese caso.
- Accesos confirmados por Javi (29/12): móvil de Poncho (no se guarda en el repo), SiteGround (están el dominio y la web), administrador de
  GTM, CookieYes y Addingwell. Ha visto copias de seguridad diarias en SiteGround; número y retención sin confirmar.
- Paso a producción: OK de Bernardo el 29/12 a las 13:55 (ver abajo); falta el «publica» de Javi.

### 29/12 — Email a Bernardo: OK para pasar a producción (13:19, hilo «Comind / La Baja · Siguientes pasos», Gmail 1a2c1bd6ef781b95)
- Enviado con el «envía» de Javi. **No reenviarlo.** Estado: contestado con su OK el mismo día, a las 13:55 (ver abajo).
- Le digo que ya tengo todos los accesos: móvil de Poncho, SiteGround, copias diarias, GTM, CookieYes, Addingwell y Google Ads.
- Lo que propongo:
  1. Cambiar el GTM antiguo de la web por el nuevo y poner el de Cover Manager, después de probarlos.
  2. Mantener lo que ya se mide. En GA4, Google Ads y Meta, la conversión será la reserva real, como reserva y no como «purchase».
  3. Poner yo el teléfono y el email de la web como enlaces y medir los clics como eventos (tarea 7).
  4. Aviso de cookies en modo básico: si se acepta, se mide; si no, no.
- Le aviso de que los datos bajarán y de que el antes y el después no serán comparables: se deja de medir a quien no acepta, y el
  «reservar» actual de GA4 no mide reservas. Hay que apuntar la fecha del cambio.
- Le pregunto si quiere más cambios en la web, y si lo hago lo antes posible o lo sincronizamos.
- Antes, a las 12:35, Bernardo había contestado al email de las 12:33: el punto 4 (GTM) ya estaba y faltaban del 1 al 3.

### 29/12 — Calendario de Bernardo (mensaje pegado por Javi en el chat; no está en el hilo del email)
Todo tentativo, según Bernardo («así es más o menos como lo visualizo»):
1. Jueves 7/1/2027: se reúne con Poncho para presentarle el diagnóstico y el plan de marca, que incluye qué campañas hacer y
   su presupuesto variable. Si Poncho lo aprueba, Bernardo le da el brief a Carles para empezar la gestión.
2. Google Ads: seguramente después del 11/1, según lo que tarde Carles en configurarlas.
3. 12/1: sesión de fotos para las campañas y las redes.
4. Meta: después del 15/1, más o menos.
- Este mensaje no contesta a lo del email; el OK llegó aparte, por email (ver abajo).
- Objetivo propuesto a Javi, sin confirmar: tener la medición publicada y probada antes del 7/1.

### 29/12, 13:55 — OK de Bernardo a producción (Gmail 1a2c1df17478522f, mismo hilo)
- «Tienes mi OK para pasar la medición a producción con lo que describes en este email y que quede publicada antes del 7 de enero.»
- Cubre lo del email de las 13:19: GTM nuevo en la web y en Cover Manager, reserva como conversión, teléfono y email como enlaces, y
  aviso de cookies en modo básico. No pide más cambios ni sincronizarlo.
- **Javi aún no ha dicho que se publique**: nada en producción hasta que lo diga. Lo que falta, en orden, en `tareas.md` («Hasta publicar»).

### 30/12 — Fecha de publicación y simulación del GTM nuevo
- **Fecha propuesta a Bernardo, sin decidir**: jueves 7/1; alternativas, hoy 30/12 o el sábado 2/1 (email enviado el 30/12 con el «envía» de Javi). Falta que elija. Su límite era antes del 7/1. Días en que Javi no está: por confirmar (dijo 5 y 6/1; en el email, 4 y 5/1).
- Javi había dicho antes el sábado 2/1; este email lo sustituye. No reenviarlo.
- Repasado lo que mide GTM-NGK54H7K, y simulado GTM-PMBTGC98 sin tocar la web. Tenía fallos: no medía la página donde se acepta el
  banner, podía contar dos veces la reserva y el ID de GA4 no cargaba solo. Corregidos y **sin publicar**; GTM lo compila sin errores.
- Detalle, resultados y lo que queda por comprobar en real: `gtm/repaso-y-simulacion-30-12.md`. Pasos del cambio y vuelta atrás:
  `pruebas-antes-de-publicar.md`.

### 30/12, noche — Plan para el 31/12 y Meta
- Bernardo le ha dicho a Javi que cuanto antes y, si puede ser, el 31/12, para empezar el año con datos nuevos. Sustituye a las fechas de
  arriba. Montaje y pruebas a las 11:00 (Barcelona), confirmado por Javi; falta su «publica», después de las pruebas.
- Decide Javi: el banner en español va después; sin copia de SiteGround (se guarda header.php); Meta sin Addingwell por ahora.
- **Meta, mirado en modo lectura**: PixelYourSite no manda nada. El píxel sale solo de GTM-NGK54H7K, sin consentimiento. En los últimos 7 días,
  224 PageView y 2 Purchase; por servidor, nada, nunca.
- **El Purchase de /gracias-por-reservar/** es una regla del píxel creada a mano en Meta el 26/11/2025 (herramienta de configuración de eventos,
  id 1193932619496312): salta al abrir esa página con el píxel cargado. No se salta el consentimiento con el GTM nuevo, porque el píxel
  solo carga si se acepta; pero se sumaría a Schedule. Quitarla justo después de publicar.
- El píxel tiene activada la coincidencia avanzada automática (email, teléfono y otros datos de formularios). Por revisar con Javi.
- GTM-NGK54H7K está en dos sitios de la cabecera: `web/cabecera-gtm-antes-del-cambio.md`.
- **Banner de CookieYes en español** (30/12, 21:45): cambiado en el panel el idioma por defecto, de inglés a español, a petición de Javi. Comprobado
  con el script real. Solo hay español: /en-landing-baja-marisqueria-mexicano-en-madrid/ también lo mostrará en español.
- CookieYes está en prueba del plan Pro, que caduca en 13 días (hacia el 12/1/2027). Lo decidido es seguir con el gratuito: revisar el banner ese día.
- **El 31/12 se sale sin CAPI** (Javi, 30/12, 21:52): solo GA4, Google Ads, Meta con píxel y banner.
- **Enlace a la política de cookies puesto en el banner** (30/12, 21:48): /politica-de-cookies/, que abre y tiene contenido. Comprobado con el script real.
  El botón para cambiar el consentimiento también sale.
- Pendiente, no bloquea: esa página no nombra Google Ads, Meta ni CookieYes, ni lista las cookies concretas (dice que se pidan al responsable). Hay que
  completarla; es un cambio en la web, con OK de Javi, y el texto legal lo debe validar La Baja.

### 30/12, noche — CAPI de Meta: GTM server creado, falta permiso en Addingwell
- **Decide Javi (30/12, 21:52)**: el 31/12 se sale sin CAPI. Se pide el permiso a Poncho por email, sin urgencia. Antes había dicho activarla el 31/12.
  Fecha propuesta, sin confirmar por Javi: probada y activa antes del 15/1.
- **Email a Poncho enviado el 30/12**, con Bernardo en copia, en el hilo «Comind / La Baja»: pide cancelar las reservas de prueba (Javi se las pasa
  por WhatsApp) y el rol de administrador en Addingwell. No reenviar; esperar respuesta.
- **Salir sin CAPI no quita nada**: revisado el píxel el 30/12, ningún evento por servidor desde el 4/12, y Meta no registra ninguno anterior.
- **Addingwell**: Javi entra, pero como «Member», que no puede configurar. El único «Owner» es Poncho. Hasta que le suba el rol
  (https://app.addingwell.com/containers/la-baja/invite) no se puede montar el servidor. Plan Sandbox, 100.000 peticiones; 0 usadas.
- **GTM server**: creado GTM-WRLKM4TK (cuenta 6260276072, contenedor 330388888, espacio 2), **sin publicar**. Tiene un cliente propio que recibe
  en /ev (solo del dominio de La Baja y con consentimiento), la etiqueta oficial de Meta y un activador que exige el consentimiento.
  El token está como «PENDIENTE» en la variable «C - Meta token CAPI»: se pega solo ahí.
- Envía PageView, Schedule y Contact con el mismo event_id que el píxel. No manda email ni teléfono, solo lo del navegador (IP, user agent, _fbp, _fbc).
- Probado en local con datos falsos: lógica del cliente, rechazo sin consentimiento y mismos ID en píxel y servidor. **Sin probar en un servidor real ni con Meta.**
- Cambios que necesita GTM-PMBTGC98, escritos y sin aplicar: `gtm/capi-web-cambios-PMBTGC98.md`. Código del cliente: `gtm/cliente-capi-server-WRLKM4TK.tpl`.
- **SiteGround**: se entra al editor de DNS; el dominio usa sus servidores de nombres. Subdominio propuesto: sgtm.labajamarisqueriamexicana.com, sin crear.
- **Meta**: se llega al píxel y el botón de generar el token está activo (no pulsado). No confirmado que se pueda quitar la regla de Purchase.
- **Eventos automáticos de Meta: rechazados el 30/12** con el OK de Javi (Meta los iba a activar el 7/1/2027). Comprobado al recargar la Configuración
  del píxel: interruptor en «No» y sin el aviso. No se ha tocado nada más del píxel.

### 30/12, noche — CAPI sin Addingwell: opción de un clic de Meta (mirada, no activada)
- Javi pregunta si se puede sin Addingwell. En Configuración del píxel, Meta ofrece «API de conversiones con Meta» > «Conectar ahora». **No está activada.**
- Según la ayuda de Meta (https://www.facebook.com/business/help/433493041367251 y https://www.facebook.com/business/help/1861378164396295): gratis,
  solo web, manda por servidor los mismos eventos y parámetros que comparte el píxel y deduplica sola. No se configura. Se puede desconectar.
- Conecta todos los píxeles del porfolio de La Baja, presentes y futuros; hoy hay uno.
- Consentimiento: la ayuda leída no lo trata. Deducción: si el píxel solo carga al aceptar, sin aceptar no debería salir nada. Comprobarlo al probar.
- Coincidencia avanzada automática activada: los datos que el píxel recoja de formularios (email, teléfono, cifrados) irían también por servidor.
- **No activarla antes de publicar el GTM nuevo**: copiaría lo del píxel actual, que mide sin consentimiento y manda el Purchase antiguo.
- No usarla a la vez que GTM-WRLKM4TK: serían dos vías de servidor. PixelYourSite obligaría a pasar el píxel del GTM al plugin. La pasarela de Google es para etiquetas de Google.
- No se elige ahora: la CAPI queda aplazada. Esta vía sigue disponible si Addingwell se retrasa.

## 30/12/2026 (noche) · Enlaces de teléfono y email, preparados
- Javi confirma que se hacen el 31/12. Irían después de publicar y comprobar la medición. Cambio exacto y vuelta atrás en `web/enlaces-telefono-email.md`.
- El teléfono y el email están en un solo módulo del pie común (18 de 26 páginas); el teléfono, además, en tres entradas del blog. Las landings no tienen pie.
- GTM-PMBTGC98 no medía el clic en el email: añadidos el activador 39 y la etiqueta 40 (`click_email`, solo GA4), sin publicar.
- La política de privacidad tiene un hueco sin rellenar: «Email de contacto: (añadir email oficial)».
- **Orden del 31/12, decidido por Javi (30/12, 21:59)**: del tirón, en lugar de probar antes en vista previa con los dos GTM. Guion rehecho en
  `pruebas-antes-de-publicar.md`. Matiz mío: publicar los contenedores justo antes de ponerlos, para no dejar ningún rato sin medir.

### 30/12, noche — Search Console configurado
- Propiedad de dominio `sc-domain:labajamarisqueriamexicana.com`, creada con la cuenta info@ de Javi y **verificada** por DNS. Cubre www, sin www, http y https.
- DNS en SiteGround: solo se ha añadido un TXT, `google-site-verification=aWZSbSiiZ_tFZxj7_zq5EAF7ln-mmtxLvj78q9HMbyI`. **No borrarlo**: se perdería la
  verificación. Los demás registros no se han tocado.
- Usuarios: Javi, propietario verificado; Poncho (marin.poncho@gmail.com), propietario; Bernardo (bernardo@comind.es), permiso completo (nivel propuesto por Claude).
- Sitemap: no ha hecho falta enviarlo. Ya constan `sitemap_index.xml` (enviado el 4/6/2026, leído el 24/12, correcto, 19 páginas) y `sitemap.xml`
  (29/12/2025, correcto). `blog/sitemap_index.xml` da error de lectura; no se ha tocado.
- Rendimiento: «Processing data, please check again in a day or so». **Sin datos todavía**: el 31/12 a las 19:00 sigue
  con el mismo aviso. Volver a mirar el 2/1/2027 y ver si trae histórico.
- **Ya existía otra propiedad**, `https://www.labajamarisqueriamexicana.com/` (prefijo de URL), a la que Javi no tiene acceso. GA4 (cuenta 376269034, propiedad 514618034)
  está vinculado a ella desde el 22/2/2026, por ana.garcia@talent-class.com. No se ha tocado. Para usar la nueva habría que quitar esa vinculación: pendiente de Javi.
- Hay otros códigos de verificación de Google: dos TXT antiguos (uno, `_eFDV…`, de admin@labajamarisqueriamexicana.com; el otro, sin identificar) y una
  metaetiqueta en la web. No borrarlos: pueden servir a Google Workspace u otros servicios.
- El conector de Search Console de Claude usa otra cuenta de Javi y no ve esta propiedad.

## 31/12/2026 · Cambio de medición, en producción
Los pasos los hace Javi a mano, de uno en uno; yo solo miro desde fuera. Horas de Barcelona.
- ✅ 11:14: publicados GTM-PMBTGC98 y GTM-5GMKJ5CZ, los dos en la versión 2 (comprobado en gtm.js).
- ✅ 11:15: header.php de Divi con GTM-PMBTGC98 en los dos sitios (líneas 90 y 119).
- ✅ 11:17: Cover Manager, campo KEY, con GTM-5GMKJ5CZ (comprobado en el módulo).
- ✅ Las 27 páginas públicas llevan el nuevo y ninguna GTM-NGK54H7K. Javi decide no purgar la caché de SG; no hacía falta.
- ✅ Prueba 1, rechazar: nada a GA4, Ads ni Meta (Javi en su navegador y yo desde el mío, también en /reserva/).
- ✅ Prueba 2, aceptar, solo en la portada (Javi): page_view a G-XLEEWYJWHE, etiqueta AW-16801398129 y un único PageView del píxel 814326154178661.
- ✅ Prueba 3, aceptar y reservar (Javi, con capturas): una sola reserva, `cm-1798712571831-mk6ni3`, con el mismo ID en GA4 (`reserva_confirmada`, recibida en
  Tiempo real), Meta (`Schedule`) y Google Ads (etiqueta `ygjuCPClscgbEPH6w8s-`), con consentimiento (`gcs=G111`). Sale también el Purchase de la regla antigua, como se esperaba.
- ✅ Prueba con UTM (`prueba` / `test` / `prueba_javi`), aceptando y reservando: el page_view y la reserva `cm-1798713067239-c7ei6n` van en la misma sesión
  (sid 1798712907) y la reserva lleva los UTM en la URL. **Sin probar**: cambiar de página antes de aceptar. En modo básico no se manda nada hasta
  aceptar, así que ahí es de esperar que se pierda el origen de la campaña.
- ✅ Prueba 4, rechazar y reservar, **en GA4**: la reserva llega a /gracias-por-reservar/ y no sale `reserva_confirmada` (0 de 137 peticiones).
  ✅ En Meta y Google Ads tampoco sale nada (Javi). **Las cuatro pruebas, superadas.**
- **Tres reservas de prueba por cancelar** (Javi, 31/12: ya se las ha pasado todas a Poncho, falta que las cancele): una el 01/03/2027 a las 13:30 (2 personas, terraza, «Prueba Reserva») y otras dos de fecha sin apuntar.
  Las dos hechas aceptando salen en la medición como reservas reales; hay que descontarlas al mirar los datos del 31/12.
- ✅ **Teléfono, email y dirección como enlaces** (encargo de Javi, 31/12): pie común (18 páginas) y entradas 870, 864 y 857. Comprobado desde fuera: aceptando salen
  `click_llamar`, `click_email` y `click_como_llegar` a GA4; rechazando, nada. **Sin comprobar**: `Contact` de Meta (Facebook está bloqueado en mi entorno). Mis clics de prueba pueden haber dejado algún evento en GA4 el 31/12.
- ✅ **Banner con los colores de La Baja** (encargo de Javi, 31/12): franja a todo el ancho abajo, rojo #870204, textos en «tú». El consentimiento funciona igual. Detalle y vuelta atrás en `web/banner-cookieyes.md`.
- ✅ **`reserva_confirmada` marcada como evento clave en GA4** (encargo de Javi, 31/12): una vez por evento y sin valor por defecto. No salía aún en eventos
  recientes, así que se creó por su nombre con «Crear evento → Crear con código». Comprobado tras recargar. Los eventos clave son ahora ese y `purchase` (el de serie, sin datos).
  Las reservas de prueba hechas antes de marcarlo no cuentan como evento clave en Tiempo real (visto: 1 evento, 0 eventos clave).
- **Lo que había antes en GA4**: `reservar` saltaba solo al cargar /landing-page/ (509 veces entre 11/2025 y 12/2026, todas ahí), no era una reserva y nunca fue evento clave.
  Ningún evento ha contado nunca como clave. `reservar` sigue en la lista, sin marcar, y ya no se envía.
- ✅ **Regla Purchase de Meta quitada** (31/12, 12:14, autorizada por Javi). Comprobado en la herramienta («ningún evento en esta página») y en Meta: el píxel no tiene ya ninguna regla.
  Era la única. Ninguna campaña está activa y ningún conjunto de anuncios de la cuenta 8007052742682115 usaba Purchase. Capturas de antes y después: `web/capturas/meta-regla-purchase-*.jpg`.
  - Para rehacerla: evento Purchase, sin parámetros, creada con la herramienta de configuración de eventos, id 1193932619496312, URL
    `https://www.labajamarisqueriamexicana.com/gracias-por-reservar/`. En 28 días (3/12 a 31/12): 48 Purchase, 1.262 PageView y 2 Schedule. Son cargas de la página, no compras.
  - **No tocar** la conversión personalizada «Gracias por reservar» (818721217826022): cuenta PageView de esa página, no Purchase, y la usan campañas en pausa
    (tipo CompleteRegistration). Con el banner solo cuenta a quien acepta. Si se reactivan campañas, pasarlas a Schedule.
- Dentro del módulo sigue GTM-K5SP3SZ, que carga G-8JEQGRT5G0 sin pasar por el banner. Parece de Cover Manager; no se le han visto envíos.

### 31/12 — Eventos `generate_lead` y `click_cta`, y casilla de privacidad
- **GTM-PMBTGC98, versión 3 publicada por Javi**: `generate_lead` (con `lead_type`) sustituye a los `click_*` y mide también el formulario; `click_cta` (con `cta_type`) mide los botones. Probado en la web ya publicado; dimensiones `lead_type` y `cta_type` registradas en GA4. `click_cta` visto en GA4 Tiempo real con un clic de Javi (31/12); `generate_lead` aún no se ha visto llegar. Detalle: `gtm/eventos-generate-lead-click-cta.md`.
- **En producción**: casilla obligatoria de privacidad en el formulario de contacto. Detalle: `web/formulario-contacto.md`.
- **Pendiente**: el email que falta en la política de privacidad (dos sitios).

### 31/12 — Propuesta para Bernardo: botón «Reservar» en la cabecera, solo en móvil
- **Es una propuesta, no está en la web.** Javi quiere enseñársela antes a Bernardo; solo se pone si él dice que sí.
- Montaje: `web/capturas/propuesta-boton-reservar-movil.png`.
- Si se pone: comprobar que `click_cta` lo mide como `reservar` (lo hace si el enlace acaba en `#reserva`, `#iframe` o `/reserva/`).

### 31/12, sobre las 12:47 — Email de estado a Bernardo
Enviado en el hilo «Siguientes pasos», con el OK de Javi y el montaje del botón adjunto.
- **Esperamos que Bernardo decida**:
  1. Plan de CookieYes, antes del 12/1/2027. El 16/12 se acordó el gratuito; ahora se recomienda el Basic, 10 $ al mes (`web/banner-cookieyes.md`).
  2. Qué mejoras de la web quiere.
- **Mejoras propuestas, ninguna aprobada. No tocar la web hasta su sí**:
  1. Completar la política de privacidad: email de Poncho y herramientas que se usan.
  2. Botón «Reservar» en la cabecera del móvil.
  3. Cabecera en una línea: «Sobre La Baja» cae ahora a una segunda.
  4. Pie más compacto, con blog y textos legales alineados.
  5. Horario alineado con el mapa en la portada.
- **Por comprobar en Meta**, con las próximas reservas: que no entra ningún Purchase nuevo.

### 31/12 — Vigilancia diaria de la medición
Encargo de Javi: revisión automática cada mañana a las 8:35 (Madrid) desde el 1/1/2027, solo lectura, que avisa solo si algo falla.
Primera pasada bien; la web, GA4, Meta y Google Ads se alcanzan desde la nube. Pasos, criterios y límites: `vigilancia/vigilancia-diaria.md`.

### 31/12 — GA4 y Google Ads en etiquetas separadas: PUBLICADO (versión 4)
Petición de Javi, publicado con su «publica» sobre las 17:50. GA4 sale con el permiso de analítica y Ads con el de publicidad, cada uno con su ID. Detalle y vuelta atrás: `gtm/separar-ga4-y-ads.md`.
La recogida automática de email sigue encendida, como estaba: decide Javi. Ahora se puede apagar desde este contenedor, sin un administrador de la etiqueta de Google.

### 31/12 — Banner de cookies centrado, válido para el plan Basic
Javi lo puso centrado (formato Popup) para que la gente elija y no lo ignore. Popup solo entra en el Pro (25 $), así que, a petición suya, está montado con el formato Caja y CSS propio, que entran en el Basic (10 $): se ve igual, oscurece el fondo y no deja usar la web hasta elegir. Detalle: `web/banner-cookieyes.md`.

### 1/1/2027 — Primera reserva que parece de un cliente
Entró a las 14:15 desde la ficha de Google (gmb / organic, campaña gmb_website), con Safari en móvil y desde Castelldefels. Recibida en GA4, Meta (Schedule) y Google Ads,
sin Purchase ni duplicados. **Sin contrastar con Cover Manager.** La del 31/12 a las 18:19 puede ser una prueba: Javi no lo ha confirmado. Tabla con las cuatro: `vigilancia/vigilancia-diaria.md`.
