# restauWant + Comind (Bernardo) · preparación · 02/12/2026

Fuentes: Fireflies 03/11 y 25/11 con Bernardo; invitación de Calendar; email «Comind / Seguimiento de la llamada»; restauwant.com (home, pricing, integrations, app/attribution, app/optimization, about, legal/terms), leído el 01/12/2026. La demo interactiva no se ha abierto (pide email).

## Agenda

- **11:00-11:30** · «restauWant <> COMIND: Discovery Chat», Zoom, organiza **Stephanie Olson** (stephanie@restauwant.com). Invitados Bernardo y yo. Es un discovery comercial suyo, en inglés probablemente.
- **11:30-12:00** · Bernardo <> Javier (lo propuse yo el 26/11 y dijo que sí).
- Sin verificar: que Stephanie sea la «fundadora» de la que habló Bernardo.

## Qué quiere Bernardo

- Comind vende «todo se mide»: cada euro invertido trazado hasta la venta. Público: restaurantes de 2 a 15 locales, >100.000 € de facturación.
- Me pidió decir si restauWant es necesaria o si llegamos a algo parecido sin ella.
- Sus dudas: coste mensual (lo ve para grupos medianos) y la fundadora dejó de contestarle.

## Qué es restauWant (según su web)

- Cruza campañas con los **tickets del TPV** y devuelve las ventas verificadas a Meta y Google como conversiones.
- Tres niveles: Verified (solo coincidencias deterministas), Business (más probables), Total (con modelos).
- Además: resumen diario, campañas, pases de fidelidad, social, email/SMS y un «Studio» de agencia aparte.
- restauWant, LLC; términos bajo ley de Delaware y arbitraje en EE. UU.

## Precio real (web, en USD)

- 499 $/marca/mes (1-3 marcas), 5 locales incluidos, 35 $/mes por local extra.
- Únicos: 500 $ de plataforma + 250 $ por marca.
- Un cliente de 1 marca: 750 $ de entrada + 5.988 $/año = **6.738 $ el primer año**. Sin permanencia, aviso de 30 días.
- Bernardo tenía en la cabeza 500-600 € + ~400 €/mes: se queda corto.

## Lo que la hace dudosa en España

1. **Integraciones**: TPV conectados solo Toast y Square; Lightspeed y Clover «próximamente». Reservas: OpenTable, Tock, Resy. Ni CoverManager, ni TheFork, ni TPV españoles. Sin TPV conectado no hay atribución al ticket, que es todo su valor.
2. **Cobertura**: su propia demo atribuye el 46,6 % (233.000 atribuidos / 267.000 no). Walk-ins solo si dejan señal.
3. **Datos y RGPD** (corregido el 02/12 tras leer su DPA v1.0, 28/11/2025): sí hay DPA. Ellos son encargado y el restaurante responsable; cubre RGPD, transferencias con cláusulas tipo de la UE, herramientas para exportar y borrado a petición 30-60 días tras la baja. El restaurante garantiza tener los consentimientos. Lo que no dice: dónde se alojan los datos ni la lista de subencargados (solo «a petición»). Envían datos de contacto con hash a Meta/Google: la base legal es del restaurante.
4. **Sin prueba social real**: las marcas de la interfaz son de ejemplo; un caso nombrado (Northern China Eatery) y en redes, no en atribución.
5. **Coste frente al cliente de Comind**: con márgenes apretados y Bernardo pensando en precio variable, ~500 $/mes por marca es difícil de vender.

## Cómo llevo la reunión (Javi, 02/12)

1. Abre Bernardo: cuenta Comind y qué necesita.
2. Mi intervención, en inglés: «Bernardo needs every euro tracked to the sale. We're comparing options. At this price, we need to see what you give us that we can't get by combining GA4, our reservation system and the ad platforms. Convince us.» No digo que la alternativa es montarlo yo a medida: su Studio compite con Comind.
3. Preguntas, empezando por las integraciones con TPV y reservas españoles.
4. Se graba con Fireflies; con la transcripción, Claude prepara la conclusión para Bernardo.

## Funcionalidad a funcionalidad: qué hace y si lo monto sin ellos (repaso por voz, 02/12)

| Pieza | Qué hace | ¿Lo monto sin restauWant? |
|---|---|---|
| Advisory | Resumen cada mañana: qué funciona, qué falla, qué hacer | Sí: Data Studio con envío programado; recomendaciones con un agente sobre BigQuery |
| Attribution | Une reserva, pedido o visita con la campaña, por local y noche, hasta el ticket | Hasta la reserva, sí (GA4, GTM, integración de reservas). Hasta el ticket, solo si el TPV tiene API o exporta |
| Optimization | Devuelve ventas verificadas con importe a Meta y Google | Sí (CAPI offline, conversiones offline de Google), pero depende de tener el ticket; si no, reserva con importe estimado |
| Strategy & campaigns | Planificar promociones y medirlas después | Planificar es de Bernardo; la medición, códigos de campaña y Data Studio |
| Guest passes | Pases de Apple/Google Wallet con oferta, niveles y puntos; conviven con la fidelización de Toast y Square | No con herramienta propia: lo que más cuesta replicar. Lo diferencial es que van unidos a la atribución |
| Portfolio | Vista de varias marcas y locales | Sí, panel de Data Studio por marca y local |
| Advertising | Gestión y medición de Meta y Google | Medición sí; la gestión es paid media |
| Social | Programar y medir Facebook, Instagram, TikTok | Sí (Buffer + UTMs). Nada diferencial |
| Email y SMS | **No envían ellos**: se envía desde la herramienta del cliente (Mailchimp, Klaviyo, Attentive, Postscript); etiquetan enlaces y cruzan con los tickets del día en ese local | Sí, con UTMs; el coste de Mailchimp se paga igual con o sin restauWant |
| SEO y AEO | Posicionamiento en Google e IA, medido hasta la venta | El SEO es servicio; la medición, sí |
| PR e influencers | Medir colaboraciones y prensa | Sí, enlace o código por influencer |
| In-venue | QR, pases y recepción para identificar walk-ins | QR sí; identificar walk-ins va con pases y TPV |
| Studio | Su agencia: estrategia, contenido, anuncios, redes, SEO, email | Competencia directa de Comind |

## La demo (abierta el 02/12, sin pedir email; datos de ejemplo de «Ember & Ash»)

- Ventana de atribución de 7 días. 46,6 % atribuido (1.975 de 4.240 pedidos); 72 % de confianza media.
- **Cómo casan el ticket** (lo que no dice la web): 321 por email o teléfono, 706 por «Customer GUID» y **257 por proximidad en el tiempo**. Un trayecto «clic → cómo llegar → ticket» sale como «Verified · table and time»: es una coincidencia por mesa y hora, no un dato del cliente.
- Ellos mismos dicen que el 48 % de lo atribuido es modelado, no verificado. La palanca que proponen: hacer obligatorio el email en la reserva (Tock, Resy, OpenTable).
- Tres ROAS distintos en la misma demo: 5,7x «Business» en la portada, 4,20x «Verified» (151.200 $ verificados) y 233.000 $ «atribuidos». Hay que saber cuál se enseña al cliente.
- Trae además análisis de clientes (LTV, recurrencia, segmentos), que en una solución propia pide el TPV o un CRM.

## Preguntas para Stephanie (en inglés)

1. Which POS and reservation systems are live in Spain today (CoverManager, TheFork, Revo, Ágora, Glop, Lightspeed)? If ours isn't, what's the fallback and what match rate do you get with it?
2. What attribution rate do live clients get, not the demo's 46.6 %? And without an integrated reservation system, what's left to match on?
3. If a client cancels, who owns the data, how do they export it (format, history) and when is it deleted?
4. Your DPA leaves consent to the restaurant. In Spain, what do you recommend so guest data can go hashed to Meta and Google?
5. How do conversions go back: Meta CAPI offline events, Google offline conversion import or Enhanced Conversions? Can it coexist with an existing GA4 / server-side GTM setup?
6. Pricing in EUR for Spain, and is there a partner or agency tier (your Partners programme) for a group like Comind with several small clients?
7. In the demo, 257 matches are "time proximity" and a check shows as "Verified · table and time". Why does that count as verified, and what share of real clients' matches is time-based?
8. Which ROAS do you recommend showing a client: Business (5.7x) or Verified (4.2x)?
9. Where is data hosted, and can we see the subprocessor list?

## Mi opinión para Bernardo (11:30)

- La idea es buena (ticket real como conversión), pero **hoy en España no tiene con qué conectarse** salvo que confirmen integraciones. Sin eso, se paga mucho por un panel.
- Alternativa propia, pagada una vez y con los datos del cliente: GA4 + GTM server-side, UTMs bien puestas, reservas (CoverManager/TheFork) como conversión, Meta CAPI y conversiones offline de Google, BigQuery y Data Studio. Referencia que le di: ~1.000 € de setup por cliente, caso a caso.
- Límite honesto de la alternativa: llegar al ticket del TPV depende de que el TPV del cliente tenga API o exportación (por verificar caso a caso). La reserva sí se mide bien.
- Siguiente paso posible: elegir el primer cliente real de Comind, mirar su web, reservas y TPV, y presupuestar.

## Pendiente que arrastro

- Pasarle a Bernardo contactos de paid media (desde la reunión del 03/11).

## Lo que salió · reunión con Stephanie (02/12, 11:00, 38 min)

Fuente: Fireflies https://app.fireflies.ai/view/01M8NYXQXZ4PHBHVWRQ58H9NAY

- Stephanie lideró el desarrollo de la app y hace ella las reuniones con agencias. A cada agencia y marca le dan un canal de Slack para dudas y peticiones de funcionalidades. Bernardo me presentó como su colaborador de medición.
- **TPV en España**: hoy sus integraciones son de EE. UU. (Toast, Square). La ampliación a Europa la quieren resolver para clientes en el primer o segundo trimestre de 2027. Pidió saber la fecha del primer cliente, su TPV y si tiene programa de fidelización.
- **Plazo de integración**: unas 4 semanas si el TPV tiene documentación pública y API con todos los campos. Si hay que negociar con el soporte del TPV, varias semanas más. Último recurso: exportación CSV, normalmente semanal (con API, cada noche); se podría automatizar caso a caso. Pide aviso con antelación para revisar documentación y permisos.
- Bernardo citó TPV que verá en grupos pequeños: Revo, Last.app, CamareroApp, entre otros (nombres transcritos de la grabación, sin verificar). Su prospecto de hoy usa CoverManager; el TPV no lo sabe.
- **Reparto del trabajo**: el alta la guían ellos (llamada la primera semana, con la agencia o con el cliente, como prefiera la agencia). La app pide locales (se pueden traer de Google Business), accesos de Meta y Google, y **un script suyo para el contenedor de GTM** que escucha eventos que GA4 no captura por defecto. Tienen un generador de enlaces con UTM para anuncios, stories, QR y carteles.
- Caso raro: webs de restaurante que no dejan meter scripts (en EE. UU., BentoBox); hay que pedir al soporte que meta GTM.
- **RGPD**: pregunté tres veces quién pone y gestiona banner, GA4 y píxeles de Meta, Google Ads, TikTok o Pinterest. **No respondió sí o no.** Dijo que en el alta revisan que la web tenga políticas y banner, que cifran y anonimizan emails y teléfonos («user one») salvo que el cliente se apunte a la fidelización, que dan orientación sobre el texto de las políticas, y que el programa de fidelización está pensado para que el cliente acepte en la mesa o después de la visita. Le dejé claro que sin consentimiento de marketing no se puede enviar nada a Meta, TikTok o Pinterest, aunque vaya con hash, y que lo único sin cookies es Google con Consent Mode v2.
- Guest experience: pases y fidelización personalizables por marca (textos, recompensas, canjes), con QR en la mesa.
- No se llegó a hablar de: precio, tasa de atribución en clientes reales, coincidencias por mesa y hora, qué ROAS enseñar, propiedad y exportación de datos, ni cuántos clientes tienen en España.
- **Siguientes pasos**: Stephanie envía hoy un email con notas y respuestas a las preguntas del email de Bernardo. Bernardo y yo revisamos, preparamos más preguntas y le mandamos por email los TPV que no estén en el hilo. Ella revisa sus API antes del viernes. **Reunión el viernes 04/12, 11:00-12:00** (convocatoria «restauWant <> COMIND: Follow-Up», con el mismo enlace de Zoom).

## Lo que salió · Bernardo y yo (02/12, 11:30, 17 min)

Fuente: Fireflies https://app.fireflies.ai/view/01M8PKGWZREE8N39R3C15C6E7J

- Bernardo está copiando el modelo de una agencia de EE. UU. que vende «te mido todo hasta la venta» (me pasa el enlace). restauWant también tiene agencia propia, pero le dijo que lo suyo es la app y que trabajan en marca blanca para muchas agencias. Stephanie está en Barcelona para abrir Europa.
- Lo que le gustó: que separan lo atribuido, lo estimado y lo no atribuible. Me preguntó qué porcentaje acepta cookies: le dije que, con aceptar y rechazar al mismo nivel, lo que he visto es un 40-50 %.
- **Precio**: le parece caro para su público (grupos de 3-4 restaurantes; cree que el precio está pensado para más de 10). Ya lo dijo en su email: pedirá condiciones para agencias o un paquete para los tres primeros clientes. Si no hace falta, se descarta.
- Lo que no me cuadró: Stephanie no respondió si el banner, GA4 y las conversiones los ponen ellos. Bernardo entendió que no, que dan las piezas y llevan de la mano. Me queda por ver cómo se llega de verdad al ticket.
- **Captación de Comind**: Meta desde el jueves 26/11, unos 140 € gastados, una llamada (hoy por la tarde; cuenta a medias, porque el contacto ya le conocía de un chat de mexicanos en Madrid). El embudo filtra a quien factura menos de 50.000 €/mes; 2-3 clics por debajo. Google Search lo deja para más adelante por la competencia; le sugerí ir a búsquedas muy concretas. Sigue con Meta en diciembre y con red de contactos (creadores de contenido).
- El prospecto de hoy factura en el tramo bajo (50.000 €/mes), invirtió en Google de enero a julio y ha hecho Meta; siente que no le ha dado resultado. Escuchar y propuesta en uno o dos días.
- Acordado: cuando llegue el email de Stephanie, Bernardo me lo pasa, le mando mis preguntas, respondemos y vamos al viernes. Llamadas rápidas semanales para seguimiento.

## 03/12 · Preguntas para el viernes 04/12

- Stephanie no ha enviado el email de notas. Bernardo le escribió el 03/12 (hilo «Integrations for Spain…», conmigo en copia) con: quién pone GA4, Google Ads, Meta y banner; clientes en España y TPV; API revisadas (Revo, Last.app, Qamarero, ICG, Ágora, CoverManager) y plazos; fecha de WhatsApp; app y Advisory en español.
- **Enviado el 03/12** (responder a todos en el hilo de Bernardo, texto aprobado por mí). Solo lo que Bernardo no pregunta: (1) quién hace qué, partiendo de su pregunta: cómo se integra (solo su script por GTM o también código en la web), qué envía el script y si espera al banner, quién monta las API de conversiones (Meta CAPI, conversiones offline de Google) y quién controla Consent Mode, «you or us» en cada una; (2) tasa de atribución real y cuánto sale por mesa y hora; (3) qué ROAS enseñar, Business o Verified; (4) de quién son los datos: si la app genera datos propios o agrega GA4, Meta, Ads y TPV, y qué se pierde si el cliente deja de pagar.
- Criterio (Javi, 03/12): no corregir ni repetir lo que pregunta Bernardo; partir de su pregunta y añadir solo lo mío.

## 09/12 · Audio de WhatsApp de Bernardo

Fuente: Fireflies https://app.fireflies.ai/view/01M9D42W4EQCAHAVJHKDQGP6MX (4 min, subido por Javi)

- Stephanie le ha dado largas dos o tres veces y les reagendó sin consultar; lo ve como mala señal, pero sigue. Mañana (10/12) no puede; propone el viernes 11/12 a las 11:00 (Javi había ofrecido el 10/12 a las 14:30).
- **Primer cliente cerrado**: restaurante mexicano en el barrio de Salamanca (Madrid), factura ~50.000 €/mes (su ideal: 100.000 €). Presupuesto de marketing ya negociado, casi sin margen (también paga a una persona de redes y la inversión en Meta).
- **Pide a Javi** decir hasta dónde bajaría en los 2-3 primeros clientes («ganar poco al principio»).
- Opinión dada a Javi (09/12): el margen lo creó él al cerrar en el mínimo del filtro; precio de socio sin trato de socio; faltan sus números (fee del cliente, inversión, redes); restauWant descartada para este cliente por precio. Propuesta: no bajar la tarifa/hora, recortar alcance (setup mínimo a precio cerrado: GA4+GTM, reserva como conversión, Meta CAPI) y dejar por escrito que la tarifa normal aplica desde el cliente 3 o pasado un umbral de facturación.
