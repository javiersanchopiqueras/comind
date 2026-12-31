# La Baja · banner de CookieYes

Cambiado y publicado el 31/12/2026 en https://app.cookieyes.com/customize (encargo de Javi: el azul chocaba y se veía poco).
Es solo aspecto y texto. Probado después: sin elegir y al rechazar no sale nada; al aceptar salen GA4, Google Ads y Meta.

| Ajuste | Antes (para volver atrás) | Ahora |
|---|---|---|
| Formato (Layout) | Box, Bottom left, 440 px | Banner, Bottom, todo el ancho (después cambiado, ver abajo) |
| Tema (Colours) | Light | Custom |
| Borde del aviso | #F4F4F4 | #870204 |
| Aceptar todo y Rechazar todo, fondo y borde | #1863DC | #870204 |
| Personalizar, borde y texto | #1863DC | #870204 |
| Enlace a la política | #1863DC | #870204 |
| Preferencias: interruptor activado y «Guardar mis preferencias» | #1863DC | #870204 |
| Botón flotante | #0056A7 | #870204 |

## Cambio del 31/12, 17:53: centrado, con lo que entra en el Basic
Javi quiere que se tenga que elegir y no se ignore. Lo puso en Popup, que solo entra en el Pro. Ahora: Layout → **Box**, Bottom left, y este **Custom CSS** (incluido desde el Basic, según la tabla de precios):
```css
.cky-consent-container{top:0!important;right:0!important;bottom:0!important;left:0!important;margin:auto!important;max-width:100%!important;height:fit-content!important;transform:none!important}
.cky-consent-container::before{content:"";position:fixed;top:0;right:0;bottom:0;left:0;background:rgba(0,0,0,.6);z-index:-1}
```
Comprobado en la web, en escritorio y móvil: centrado, fondo oscuro, no deja pulsar la página hasta elegir, y «Personalizar» y guardar funcionan. Rechazar y aceptar siguen iguales entre sí. Al aceptar sale GA4; al rechazar, nada.
Vuelta atrás: borrar el Custom CSS y elegir Layout → Banner, Bottom.

Sin tocar: fondo #FFFFFF, título y mensaje #212121, texto de los botones #FFFFFF, plantilla GDPR, mundial, sin botón de cerrar.
«Aceptar todo» y «Rechazar todo» siguen iguales entre sí. Vuelta atrás rápida: Colours → Light y Layout → Box, Bottom left.

## Textos anteriores
- Aviso: «Usamos cookies para mejorar su experiencia de navegación, mostrarle anuncios o contenidos personalizados y analizar nuestro tráfico. Al hacer clic en “Aceptar todo” usted da su consentimiento a nuestro uso de las cookies.»
- Preferencias: «Usamos cookies para ayudarle a navegar de manera eficiente y realizar ciertas funciones. Encontrará información detallada sobre cada una de las cookies bajo cada categoría de consentimiento a continuación. / Las cookies categorizadas como “Necesarias” se guardan en su navegador, ya que son esenciales para permitir las funcionalidades básicas del sitio web. / También utilizamos cookies de terceros que nos ayudan a analizar cómo usted utiliza este sitio web, guardar sus preferencias y aportar el contenido y la publicidad que le sean relevantes. Estas cookies solo se guardan en su navegador previo consentimiento por su parte. / Puede optar por activar o desactivar alguna o todas estas cookies, aunque la desactivación de algunas podría afectar a su experiencia de navegación.»

Ahora dicen lo mismo en «tú».

## Pendiente
- **Elegir plan antes del 12/1/2027** (ver «Fin de la prueba Pro»). Preguntado a Bernardo en el email del 31/12: el 16/12 se acordó el gratuito; ahora recomiendo el Basic, 10 $ al mes. Sin respuesta aún.
- El panel avisa de cookies sin categorizar («Uncategorised cookies detected»): sin revisar.
- «Mostrar más», en preferencias, sigue en azul.

## Fin de la prueba Pro (mirado el 31/12/2026, sin cambiar nada)
**No pasa sola al plan gratuito.** La cuenta está a nombre de La Baja y tiene una tarjeta guardada (Billing & Invoices). Según CookieYes, al acabar los 14 días
se suscribe al plan elegido y se cobra, salvo que se cancele antes. Elegido: Pro, 25 $/mes más impuestos en pago mensual (sin ver si se eligió mensual o anual). El panel da 12 días: hacia el 12/1/2027.

| | Gratis | Basic | Pro |
|---|---|---|---|
| Precio al mes por dominio, sin impuestos | 0 $ | 10 $ | 25 $ |
| Colores propios | **No** | Sí | Sí |
| Diseños | 2 | 2 | 3 (añade Popup) |
| Textos propios | Sí | Sí | Sí |
| Varios idiomas a la vez | No | Sí | Sí |
| Consent Mode v2 y GTM | Sí | Sí | Sí |
| Páginas vistas al mes | **5.000** | 100.000 | 300.000 |
| Al pasar el límite | El banner deja de salir hasta el mes siguiente | 0,30 $ por cada 1.000 más | Igual que Basic |

- **Gratis**: se pierde el rojo. La franja debería quedarse (un artículo de CookieYes dice que los 2 diseños son caja y franja; la tabla de precios no los nombra). El español, uno solo, también. No dicen qué pasa con los colores ya puestos.
- **Páginas vistas** (GA4, 2026, con el GTM antiguo, sin banner): unas 1.000 al mes de julio a diciembre; máximo, 4.029 en marzo. Hoy cabe en 5.000, pero una campaña puede pasarlo. CookieYes cuenta todas las cargas, también las de quien rechaza.
- **Riesgo de pasarse en Gratis**: sin banner nadie nuevo puede aceptar, y en modo básico sin aceptar no se mide nada.
- **Recomendación: Basic**. Conserva todo lo que usa La Baja; de Pro no se usa nada que falte en Basic.

Fuentes: https://www.cookieyes.com/pricing/ · https://www.cookieyes.com/documentation/pageview-pricing/ · https://www.cookieyes.com/documentation/what-happens-after-free-trial-ends/ · panel de la cuenta · GA4 514618034
