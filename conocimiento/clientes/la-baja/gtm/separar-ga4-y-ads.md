# La Baja · separar GA4 y Google Ads en dos etiquetas (31/12/2026)

**Estado: no se hace.** Javi, 31/12: «ahora funciona; si hay riesgo, déjalo». El riesgo es pequeño, pero no es cero. No se ha cambiado nada.

## Por qué van juntos
- El GA4 (G-XLEEWYJWHE) es un destino dentro de la etiqueta de Google de Ads (AW-16801398129 / GT-TWQ4KPBK). No es ID de etiqueta.
- `gtag/js?id=G-XLEEWYJWHE` da 404; con el AW o el GT da 200 y lleva los dos destinos. Que el 404 venga de ahí es deducción mía, sin documento de Google que lo diga.
- Por eso GTM-PMBTGC98 carga «Google tag - GA4 + Ads (compartida)» con el ID de Ads.

## Si algún día se quiere separar
**Vía recomendada: en GTM, con los tipos nuevos «Google Analytics» y «Google Ads»** (vistos en GTM-PMBTGC98 el 31/12; montaje sin probar).
1. Crear una etiqueta «Google Analytics» con G-XLEEWYJWHE (consentimiento de analítica) y otra «Google Ads» con AW-16801398129 (consentimiento de publicidad).
2. Pausar la compartida. Los eventos y la conversión de Ads siguen igual.
3. Probar en vista previa: aceptar todo, solo analítica, solo publicidad, rechazar y reserva. Mirar que no se duplique page_view y que sigan los eventos automáticos.
4. Publicar todo junto, con el «publica» de Javi. Vuelta atrás: republicar la versión 3.

No usar «Add destination» en Settings sin mirarlo antes: según Google, un destino solo puede estar en una etiqueta de Google, y añadirlo a otra lo saca de la actual.

**Vía descartada: sacar GA4 de la etiqueta compartida.** Javi solo tiene lectura en ella y GA4 dejaría de medir hasta publicar el GTM.

Propiedad e histórico de GA4 no deberían verse afectados en ninguna de las dos (deducción).

## Qué se pierde dejándolo como está
La etiqueta compartida espera al consentimiento de analítica. Quien acepta solo publicidad no la carga; quien acepta solo analítica hace que Ads reciba una señal sin cookies. La conversión de reserva va en su propia etiqueta, con consentimiento de publicidad.

Fuentes: https://support.google.com/tagmanager/answer/12329709 · https://support.google.com/tagmanager/answer/16659369 · https://www.simoahava.com/analytics/optimized-tagging-experience-google-tag-manager/
