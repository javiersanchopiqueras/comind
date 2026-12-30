# La Baja · repaso del GTM antiguo y simulación del nuevo (30/12/2026)

**Nada publicado.** La simulación se hizo con una página falsa, el script real de CookieYes, el código real de Google y una imitación del
contenedor; no se envió ningún dato. **No sustituye a la prueba en vista previa** con la web y Cover Manager de verdad.

## Qué mide hoy GTM-NGK54H7K (publicado, versión 6)
1. Conversión de Google Ads 16801398129 / ygjuCPClscgbEPH6w8s- al reservar, solo si llega un email; lo manda a Google (conversiones mejoradas).
2. GA4 `reservar`: falso, salta al cargar /landing-page/.
3. Vinculación de conversiones, con enlace entre dominios a covermanager.com.
4. Google tag AW-16801398129 en todas las páginas.
5. Código que escucha el aviso del iframe, mete `reservar` en el dataLayer con email y teléfono en claro, y redirige a la página de gracias.
6. Píxel de Meta 814326154178661: PageView. El Purchase de la página de gracias no sale de este contenedor: es una regla del propio píxel (ver `estado.md`, 30/12, Meta).

Diferencias del nuevo: no manda el email a Google Ads (sin conversiones mejoradas), cuenta todas las reservas con consentimiento y no
enlaza dominios con Cover Manager.

## Hallazgos
- **Cover Manager ya envía `reservar` por su cuenta** al acabar cada reserva (booking_thank_you_page.js), también en lista de espera. Junto
  con el aviso de GTM-5GMKJ5CZ serían dos. Corregido en el receptor: una por cada 10 s, y la lista de espera no cuenta.
- **GA4 y Ads comparten la misma etiqueta de Google** (GT-TWQ4KPBK). `gtag/js?id=G-XLEEWYJWHE` da 404; con AW-16801398129 carga y manda GA4 y Ads.
- La recogida automática de email está activada en esa etiqueta de Google. Pendiente de desactivar (Javi, a mano).
- CookieYes manda `cookie_consent_update` al cargar cada página y al elegir. Las etiquetas «una vez por página» que el consentimiento
  bloqueaba al cargar ya no volvían a disparar al aceptar: no se medía la página donde se acepta el banner.

## Cambios en GTM-PMBTGC98 (sin publicar)
- Variable `Cookie - cookieyes-consent` (36) y activadores 37 (analítica aceptada) y 38 (publicidad aceptada).
- Etiqueta 17: pasa a cargar AW-16801398129 (GA4 + Ads), con el 37. Etiqueta 18: en pausa, duplicaba. Etiquetas 19 y 25: con el 38.
- Etiqueta 5 (receptor): ver `receptor-web-PMBTGC98.html`.

## Resultado de la simulación con esos cambios

| Caso | Resultado |
|---|---|
| Sin tocar el banner | No dispara nada; la reserva redirige |
| Rechazar, reservar y segunda página | No dispara nada; la reserva redirige |
| Aceptar todo | GA4 y Meta disparan en la misma página y en la siguiente, una vez |
| Aceptar todo y reservar | GA4, Ads y Meta. En Ads, una conversión con su reserva_id. GA4 manda la reserva justo al salir hacia la página de gracias |
| Solo analítica | GA4, sin conversión de Ads ni Meta. Google manda además a Ads una señal sin cookies |
| Solo publicidad | Ads y Meta; nada a GA4 |
| Lista de espera | No cuenta como reserva |

## Por comprobar en la vista previa
- Que la reserva llegue de verdad a GA4 al redirigir: en la simulación se vio el envío, no la llegada.
- ✅ Simulado el 30/12 por la noche: la etiqueta 26 (reserva en Meta) dispara aunque la 25 ya haya disparado. Falta verlo con el píxel real.
- La reserva completa con Cover Manager real y la redirección.
