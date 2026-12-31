# La Baja · cambios del GTM web para la CAPI (sin aplicar)

> **Aviso del 31/12, resuelto**: los cambios generate_lead y click_cta ya están publicados por Javi (versión 3 de GTM-PMBTGC98, según el hilo que los montó). Desde las 17:50 está publicada la versión 4 (GA4 y Ads en etiquetas separadas); las de Meta (25, 26 y 27) no han cambiado.
> Al retomar la CAPI, partir de la versión publicada y revisar que las etiquetas 25, 26 y 27 siguen igual.

Se aplican en GTM-PMBTGC98 **después** de la salida del 31/12, ya comprobada (la CAPI está aplazada, sin fecha confirmada), y en una segunda publicación con el OK de Javi.
Cada evento sale con el mismo event_id por el píxel y por el servidor, para que Meta cuente uno.

Variable nueva «C - URL servidor»: constante `https://sgtm.labajamarisqueriamexicana.com` (subdominio propuesto, sin crear).

Los disparadores y el requisito de consentimiento (ad_storage) no cambian. Sin publicidad aceptada estas etiquetas no se ejecutan,
así que no sale nada al servidor.

## Etiqueta 25 · Meta - Píxel base + PageView
```html
<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
(function () {
  function cookie(n) {
    var m = document.cookie.match('(?:^|; )' + n + '=([^;]*)');
    return m ? decodeURIComponent(m[1]) : '';
  }
  window.__bajaCapi = function (nombre, id, intentos) {
    // La cookie _fbp la crea el píxel al cargar: el PageView la espera hasta 1 s
    if (nombre === 'PageView' && !cookie('_fbp') && (intentos || 0) < 5) {
      setTimeout(function () { window.__bajaCapi(nombre, id, (intentos || 0) + 1); }, 200);
      return;
    }
    try {
      fetch('{{C - URL servidor}}/ev', {
        method: 'POST', keepalive: true, credentials: 'include',
        headers: {'Content-Type': 'text/plain'},
        body: JSON.stringify({
          event_name: nombre, event_id: id, consent_ad: 'granted',
          page_location: location.href, page_referrer: document.referrer,
          fbp: cookie('_fbp'), fbc: cookie('_fbc')
        })
      })['catch'](function () {});
    } catch (e) {}
  };
  var id = 'pv-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
  fbq('init', '{{C - Meta píxel ID}}');
  fbq('trackSingle', '{{C - Meta píxel ID}}', 'PageView', {}, {eventID: id});
  window.__bajaCapi('PageView', id);
})();
</script>
```

## Etiqueta 26 · Meta - Evento - reserva
```html
<script>
if (window.fbq) {
  fbq('trackSingle', '{{C - Meta píxel ID}}', '{{C - Meta evento reserva}}', {}, {eventID: '{{DLV - reserva_id}}'});
}
if (window.__bajaCapi) { window.__bajaCapi('{{C - Meta evento reserva}}', '{{DLV - reserva_id}}'); }
</script>
```

## Etiqueta 27 · Meta - Evento - Contact
```html
<script>
(function () {
  var id = 'ct-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
  if (window.fbq) { fbq('trackSingle', '{{C - Meta píxel ID}}', 'Contact', {}, {eventID: id}); }
  if (window.__bajaCapi) { window.__bajaCapi('Contact', id); }
})();
</script>
```
