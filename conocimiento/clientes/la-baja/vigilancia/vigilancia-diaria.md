# La Baja · Vigilancia diaria de la medición

Encargo de Javi (31/12/2026). Tarea programada «Vigilancia diaria de La Baja»: cada día a las **8:35, hora de Madrid**, desde el 1/1/2027
(se pidió a las 9:00; se adelanta para evitar el retraso de las horas en punto). Corre en la nube: no necesita ningún ordenador encendido.
**Solo lectura. Avisa a Javi solo si algo falla o es raro; si todo va bien, no escribe.**

## Pasos

1. **Web**: `timeout 110 node conocimiento/clientes/la-baja/vigilancia/revisar-web.js` (desde la raíz del repo, unos 20 s). Mira 4 páginas, el módulo de Cover Manager,
   los dos GTM, el banner (con cualquier formato) y qué sale con cada permiso: sin aceptar, nada; todo, GA4, Ads y Meta; solo analítica, solo GA4; solo publicidad, Ads y Meta.
   Intercepta los envíos: no ensucia los datos. No hace reservas. Salida 2 («sin mirar»): no ha podido abrir la web, por ejemplo por el antibot de SiteGround. No es un fallo de medición:
   repetir más tarde y avisar solo si pasa dos días seguidos.
2. **GA4**, conector `GA4`, propiedad 514618034, últimos 7 días:
   - `date` + `eventName` con `eventCount` y `keyEvents`: page_view, reserva_confirmada, generate_lead, click_cta.
   - Duplicados: `date` + `customEvent:reserva_id` + `transactionId` con `eventCount`, filtrando reserva_confirmada.
3. **Meta**, conector `Meta_ads_-_jspcat_gmail_com`, `ads_get_dataset_stats`, píxel 814326154178661, por horas, últimas 72 h. Las horas vienen en
   hora del Pacífico: sumar 9 para la de Madrid (8 unos días en marzo y otoño).
4. **Google Ads**, conector `Google_Ads_y_Search_Console`, cuenta 328-495-0321:
   `SELECT conversion_action.name, conversion_action.status, metrics.all_conversions, metrics.conversion_last_received_request_date_time FROM conversion_action WHERE conversion_action.id = 7399559920` («Reserva de cita»).

## Cuándo avisar

- Cualquier FALLO del script que se repita al volver a lanzarlo. Una versión nueva de GTM no es fallo si está apuntada en el repo; si no lo está, avisar.
- GA4: 0 page_view en un día completo ya procesado (mirar anteayer, no ayer) o caída muy fuerte y sostenida frente a los días **posteriores** al 31/12.
- GA4: un mismo ID de reserva con más de 1 evento, o reservas sin ID.
- Meta: **cualquier Purchase** posterior al 31/12 a las 13:00, o 0 PageView en 72 h mientras GA4 sí tiene visitas a diario.
- Reservas: GA4 tiene **3 o más** reservas y Meta o Google Ads ninguna en los mismos días (o al revés), pasadas 48 h. Con 1 o 2 puede ser el permiso elegido.
- «Reserva de cita» deja de estar activa (ENABLED).
- 14 días sin ninguna `reserva_confirmada`: no prueba un fallo, pero conviene una reserva de prueba. Avisar una vez.

## No es un fallo

- Un día sin reservas, sin `generate_lead` o sin `click_cta`: hay unas 1.000 páginas al mes.
- Menos page_view que antes del 31/12: desde entonces solo se mide a quien acepta las cookies. No comparar con diciembre.
- Que GA4, Meta y Google Ads no cuadren entre sí: desde la versión 4 de GTM-PMBTGC98 (31/12, sobre las 17:50) GA4 sale solo con el permiso de analítica, y Ads y Meta solo con el de publicidad.
- Que cambie el aspecto o el formato del banner: Javi lo está ajustando el 31/12. Sí es fallo que no salga o que falte aceptar o rechazar.
- Que falten los datos de ayer en los informes de GA4: tardan 24-48 h.
- En Google Ads, `all_conversions` solo suma lo atribuido a anuncios, y las campañas están en pausa. Se mira la fecha del último envío recibido.
- El 31/12: 2 reservas de prueba (`cm-1798712571831-mk6ni3` y `cm-1798713067239-c7ei6n`), 2 Schedule y 2 Purchase entre las 11:00 y las 12:00.

## Límites

- No comprueba una reserva de verdad de punta a punta: haría falta reservar. El puente con Cover Manager solo se ve cuando entra una reserva real.
- Desde la nube, Facebook está bloqueado: el script ve que se pide el píxel; la llegada se mira en el conector.
- El conector «GTM - javieranalytics4people.com» tiene la sesión caducada. No hace falta: la versión publicada se lee en gtm.js.

## Primera pasada (31/12/2026, 12:50 aprox.)

| Qué | Llega | Resultado |
|---|---|---|
| Web y módulo | Sí | Las 24 comprobaciones, bien. GTM-PMBTGC98 en versión 3 y GTM-5GMKJ5CZ en versión 2 |
| GA4 | Sí | Tiempo real: 9 page_view y 3 click_cta. Los informes aún no traen las reservas de hoy (sin procesar): duplicados, sin comprobar con datos |
| Meta | Sí | Entre las 11:00 y las 12:00, 8 PageView, 2 Schedule y 2 Purchase, estos antes de quitar la regla. Ningún evento posterior todavía |
| Google Ads | Sí | «Reserva de cita» activa; último envío recibido hoy a las 11:31 |

## Ajuste del 31/12, 18:00 (versión 4 de GTM y banner)

Criterios y script adaptados a GA4 y Ads por separado (`../gtm/separar-ga4-y-ads.md`). Comprobado con la versión 4 publicada: todo bien, un solo page_view, y cada permiso envía solo lo suyo.
El script abre ahora la web como un navegador: con peticiones sueltas, SiteGround contestó una vez con un 202 (parece su antibot) y daba fallos falsos.

## Reservas vistas en GA4 (a 1/1/2027, 19:00)

| Cuándo (Madrid) | ID | Origen | Dispositivo | De quién |
|---|---|---|---|---|
| 31/12 11:22 | `cm-1798712571831-mk6ni3` | directo | Chrome, escritorio, Barcelona | Prueba de Javi |
| 31/12 11:31 | `cm-1798713067239-c7ei6n` | prueba / test | Chrome, escritorio, Barcelona | Prueba de Javi |
| 31/12 18:19 | `cm-1798737595378-yamd7n` | directo | Chrome, escritorio, Barcelona | Sin confirmar; puede ser una prueba |
| 1/1 14:15 | `cm-1798809318122-38eujx` | gmb / organic, campaña gmb_website | Safari, móvil, Castelldefels | **Parece la primera de un cliente**; sin contrastar con Cover Manager |

Las dos últimas coinciden con Meta (un Schedule en esa misma hora, sin Purchase) y con Google Ads (último envío recibido en ese minuto). Sin duplicados.
El ID se mira en `customEvent:reserva_id`: `transactionId` sale vacío en GA4 para este evento y no es un fallo.

## Datos de GA4 a 2/1/2027, 10:00 (revisión hecha desde el chat del proyecto)

| Día | Sesiones | Páginas vistas | reserva_confirmada | click_cta | generate_lead |
|---|---|---|---|---|---|
| 31/12 (con pruebas y, hasta las 11:15, el GTM antiguo) | 19 | 43 | 3 | 4 | 1 |
| 1/1 (aún puede subir) | 7 | 5 | 1 | 1 | 0 |
| 2/1 | sin datos todavía | | | | |

- **Dos sesiones google / cpc de origen desconocido**: 31/12 21:50 y 1/1 00:48, en la portada, Chrome de escritorio, sin campaña ni ciudad. No son clics de la cuenta
  328-495-0321: campañas en pausa y sin impresiones ni clics del 28/12 al 2/1. Si aparecen más, mirarlo.
- La reserva del 31/12 a las 18:19 sigue sin confirmar.
- La revisión automática de las 8:35 del 1/1 y del 2/1 salió bien, sin avisos.

## Incidencias

Ninguna.
