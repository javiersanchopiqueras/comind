# La Baja · guion del cambio de medición

**Jueves 31/12/2026, 11:00 (Barcelona).** Rehecho el 30/12 por la noche: Javi decide hacerlo **del tirón**, sin tener los dos GTM a la vez. **31/12: cambio hecho; pruebas 1, 2 y 3 superadas; la 4, superada en GA4 y pendiente de confirmar en Meta y Ads** (avance en `estado.md`).
Se sale con GA4, Google Ads, Meta con píxel y banner de CookieYes. Sin CAPI (tarea 12) y sin copia de SiteGround: se guarda header.php.

## 1. El cambio
1. Abrir header.php y **guardar una copia entera** en un archivo de texto:
   https://www.labajamarisqueriamexicana.com/wp-admin/theme-editor.php?file=header.php&theme=Divi
2. Con el **«publica» de Javi**, publicar GTM-PMBTGC98 y GTM-5GMKJ5CZ: https://tagmanager.google.com/
   Va antes de ponerlos porque aún no están en ningún sitio: publicarlos no afecta a nadie y así no hay ningún rato sin medir.
3. En header.php, cambiar `GTM-NGK54H7K` por `GTM-PMBTGC98` en los **dos** sitios (script y noscript) y guardar.
4. Enseguida, en Cover Manager, campo KEY: `GTM-NGK54H7K` por `GTM-5GMKJ5CZ`. Apuntar la hora.
5. Vaciar la caché de Speed Optimizer y comprobar en el código de la web que solo queda GTM-PMBTGC98.

## 2. Las pruebas, en la web real
Cada una en una ventana de incógnito nueva, mirando la pestaña de red (GA4: `collect`; Ads: `conversion`; Meta: `facebook.com/tr`).

| Prueba | Tiene que pasar |
|---|---|
| 1. Entrar, no tocar el banner y luego rechazar | Sale el banner en español. No se envía nada a GA4, Ads ni Meta, tampoco en la segunda página |
| 2. Aceptar todo y navegar | GA4 y Meta PageView, una vez por página, desde la página en la que se acepta |
| 3. Aceptar y **reservar** | Llega a /gracias-por-reservar/ y sale una sola reserva: `reserva_confirmada` en GA4, conversión de Ads y Schedule en Meta |
| 4. Rechazar y **reservar** | La reserva funciona, redirige y no se mide nada |

Cancelar las dos reservas de prueba. Son datos reales: la de la prueba 3 contará en GA4, Ads y Meta.
En la prueba 3 Meta enviará además un Purchase: es la regla antigua del píxel (paso 3.1), no un fallo del GTM.

**Volver atrás si** falla la reserva, no redirige o se mide al rechazar, y no se arregla en el momento.

## Vuelta atrás
1. Pegar el header.php guardado: https://www.labajamarisqueriamexicana.com/wp-admin/theme-editor.php?file=header.php&theme=Divi
2. Cover Manager, campo KEY: volver a `GTM-NGK54H7K`.
3. Vaciar la caché. No hace falta despublicar nada: sin estar puestos, los contenedores nuevos no hacen nada.

## 3. Si todo va bien
1. Meta: quitar la regla «Purchase» del píxel 814326154178661 en https://business.facebook.com/events_manager2/ Si se queda, cada reserva aceptada manda
   Schedule y Purchase. Probar en Configuración → «Abrir herramienta de configuración de eventos», con /gracias-por-reservar/. Sin confirmar que se pueda; no bloquea.
   Antes, aceptar el banner en esa página, o el píxel no carga. Y mirar que ninguna campaña ni conversión personalizada use Purchase.
2. Teléfono, email y dirección como enlaces: `web/enlaces-telefono-email.md`.
3. GA4: marcar `reserva_confirmada` como evento clave cuando aparezca en eventos recientes.

## Después
CAPI, cuando Poncho dé el acceso (tarea 12). Texto de la política de cookies. Aviso a Bernardo con el texto aprobado por Javi.
Casos menos frecuentes sin probar en real, solo en simulación: aceptar solo analítica o solo publicidad.
