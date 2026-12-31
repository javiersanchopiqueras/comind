# La Baja · separar GA4 y Google Ads en dos etiquetas (31/12/2026)

**Estado: EN PRODUCCIÓN desde el 31/12, sobre las 17:50, versión 4 de GTM-PMBTGC98**, con el «publica» de Javi. Probado con la versión publicada en los cuatro casos del banner: igual que en la tabla de abajo.

## Lo montado
Hecho en un espacio de trabajo aparte, que ya no existe. El «Default Workspace» (4) está actualizado con la versión 4 y sin cambios pendientes:
- Nueva 52 «Google Analytics - GA4» (tipo `dest_ga`, G-XLEEWYJWHE): permiso de analítica, disparador 37, una vez por página.
- Nueva 53 «Google Ads - Etiqueta general» (tipo `dest_aw`, AW-16801398129): permiso de publicidad, disparador 38, una vez por página.
- Borradas la 17 «Google tag - GA4 + Ads (compartida)» y la 18 «Google tag - Google Ads» (estaba pausada). Siguen en la versión 3.
- La recogida automática de datos del usuario (email, teléfono y dirección) se queda **encendida, como estaba**. La apagué sin preguntar, Javi lo cuestionó y la volví a encender (31/12). No apagarla sin su decisión. Los eventos automáticos (scroll, clic saliente, descargas, formularios, vídeo, historial) siguen activados.
- La etiqueta de Google de Ads (GT-TWQ4KPBK) no se toca.

## Prueba (31/12, web real con el contenedor de prueba, envíos cortados, reserva simulada en el dataLayer)
| Permiso | Versión 3 (publicada) | Prueba |
|---|---|---|
| Aceptar todo | GA4 y Ads | Los mismos envíos, sin duplicados |
| Solo analítica | GA4, y Ads recibe page_view sin cookies | Solo GA4; Ads ya no recibe page_view |
| Solo publicidad | Ads sin remarketing | Ads con remarketing; GA4 nada |
| Rechazar | Nada | Nada |

Comprobado en ambas: page_view (una por página), scroll, clic saliente, generate_lead (llamar), reserva_confirmada y conversión de Ads con su etiqueta. No probados aquí: descargas, vídeo, formularios automáticos ni los demás eventos propios, que no se han tocado.
- La conversión de Ads lleva hoy el parámetro `em` (datos del usuario), pero vacío (`tv.1`): comprobado en portada, reserva y contacto con una reserva simulada. En la prueba se manda igual.
  Motivo probable: el cliente escribe su email dentro del módulo de Cover Manager, y el GTM de la web no lo lee (deducción). Apagarla era una nota de trabajo mía, no una decisión de Javi. El GTM antiguo sí mandaba el email a Ads; recuperarlo sería otro trabajo (pasarlo desde Cover Manager y ponerlo en la política de privacidad).
- Igual en las dos: con solo analítica, la reserva genera también un aviso sin cookies a `googlesyndication.com/measurement/conversion`. Sale de GA4, probablemente por ser evento clave con Ads vinculado (deducción).
- `gtag/js?id=G-8JEQGRT5G0`, que se carga antes de decidir, viene del módulo de Cover Manager, no de este contenedor.

- El «Page view, Google Ads Event» sin ID que se ve en Tag Assistant sale de «Google Ads - Vinculación de conversiones». Ya salía con la versión 3 y no duplica nada.

## Llegada a GA4 con la versión 4 (31/12, 17:57)
Dos visitas abiertas en el Chrome de Javi (portada y contacto, con las cookies ya aceptadas) han salido con G-XLEEWYJWHE y han aparecido en Tiempo real en menos de un minuto. En contacto, Ads también ha salido con su ID y respuesta 200.
Sin aclarar: una visita de Javi de las 17:54 no aparece en Tiempo real. La hizo en un Chrome donde las cookies ya estaban decididas (no recuerda si aceptadas o rechazadas) y luego las aceptó con CookieYes. He probado esos dos casos (aceptadas antes; rechazadas antes y aceptadas después con el botón de CookieYes) y en ambos sale el page_view.
Comparadas las versiones 3 y 4 en tres páginas: GA4 sale en las dos y con los mismos tiempos (unos 4,5 s en la primera página y unos 7 s en las siguientes, así que una visita muy corta puede no contarse, igual que antes). La separación no explica la visita que falta.

## Vuelta atrás
Republicar la versión 3 en GTM (Versions). La API de GTM no tiene permiso para publicar: se publica desde el navegador.

## Por qué van juntos
- El GA4 (G-XLEEWYJWHE) es un destino dentro de la etiqueta de Google de Ads (AW-16801398129 / GT-TWQ4KPBK). No es ID de etiqueta.
- `gtag/js?id=G-XLEEWYJWHE` da 404; con el AW o el GT da 200 y lleva los dos destinos. Que el 404 venga de ahí es deducción mía, sin documento de Google que lo diga.
- Por eso GTM-PMBTGC98 carga «Google tag - GA4 + Ads (compartida)» con el ID de Ads.

## Otras notas
No usar «Add destination» en Settings sin mirarlo antes: según Google, un destino solo puede estar en una etiqueta de Google, y añadirlo a otra lo saca de la actual.

**Vía descartada: sacar GA4 de la etiqueta compartida.** Javi solo tiene lectura en ella y GA4 dejaría de medir hasta publicar el GTM.

Propiedad e histórico de GA4 no deberían verse afectados en ninguna de las dos (deducción).

Fuentes: https://support.google.com/tagmanager/answer/12329709 · https://support.google.com/tagmanager/answer/16659369 · https://www.simoahava.com/analytics/optimized-tagging-experience-google-tag-manager/
