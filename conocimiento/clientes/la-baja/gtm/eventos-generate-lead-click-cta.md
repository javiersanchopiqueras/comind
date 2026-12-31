# GA4: `generate_lead` y `click_cta` (31/12/2026)

Lo pidió Javi el 31/12: eventos más genéricos, medir el formulario de contacto y medir los botones.
**Estado: EN PRODUCCIÓN desde el 31/12, versión 3 de GTM-PMBTGC98, publicada por Javi.** Los eventos `click_*` de la versión 2 ya no se envían.

| Evento | Parámetro | Valores | Cuándo salta |
|---|---|---|---|
| `generate_lead` | `lead_type` | `llamar`, `email`, `como_llegar`, `formulario` | Al pulsar teléfono, email o dirección; el formulario, solo si WPForms confirma el envío |
| `click_cta` | `cta_type` | `reservar`, `ver_carta`, `carta_bebidas` | Al pulsar esos botones. `cta_text` lleva el texto del botón |

- `lead_type` también admite `whatsapp` (había etiqueta), pero hoy no hay enlaces de WhatsApp en la web.
- `reservar` incluye «Reserva ahora», «Reservar», «Book Now» y el enlace «Reserva» del menú. Los idiomas de la carta no cuentan (lo descartó Javi).
- Pulsar «Carta de bebidas» manda además `file_download`, que GA4 recoge solo.
- Ninguno es evento clave. La reserva sigue siendo `reserva_confirmada`.
- Solo con cookies de analítica aceptadas. Meta no cambia: `Contact` sigue en teléfono y dirección.

## Qué cambia en GTM
- Etiqueta 21: de `click_llamar` a `generate_lead` (activadores 13, 14, 15, 39 y 43). Quitadas la 22, la 23 y la 40.
- Nuevas: etiquetas 46, 47 y 48; activadores 43 y 49; variables 41, 50 y 51.
- **Volver atrás**: volver a publicar la versión 2.

## Prueba en vista previa (31/12)
Navegador simulado, sin mandar nada a GA4 ni enviar el formulario de verdad.
- Aceptando: teléfono, email, dirección, los tres tipos de botón y el formulario enviado, un evento cada uno. Formulario con error e idiomas de la carta, nada.
- Rechazando: teléfono y «Reserva ahora», nada.
- Primer intento: «Reserva ahora» no medía, porque Divi corta el clic en los enlaces con #. Por eso los botones van con código propio (etiqueta 48).

## Comprobado con la versión 3 publicada (31/12)
- Repetida la prueba en la web real: mismos resultados, aceptando y rechazando. Los envíos a GA4 se interceptaron para no meter datos falsos.
- Registradas en GA4 las dimensiones de evento «Tipo de contacto» (`lead_type`) y «Tipo de CTA» (`cta_type`). Solo cuentan desde el 31/12.
- `click_cta` visto en GA4 Tiempo real con un clic de Javi (31/12); `generate_lead` aún no se ha visto llegar.

## Código
Variable 41, `JS - lead_type`:
```js
function () {
  if ({{Event}} === 'formulario_contacto_enviado') return 'formulario';
  var u = String({{Click URL}} || '').toLowerCase();
  if (u.indexOf('tel:') === 0) return 'llamar';
  if (u.indexOf('mailto:') === 0) return 'email';
  if (/wa\.me\/|api\.whatsapp\.com|^whatsapp:/.test(u)) return 'whatsapp';
  if (/google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\./.test(u)) return 'como_llegar';
  return undefined;
}
```
Etiqueta 46, formulario enviado:
```html
<script>
(function () {
  if (window.__wpfLeadListener) return;
  window.__wpfLeadListener = true;
  var intentos = 0;
  function escuchar() {
    var $ = window.jQuery;
    if (!$) {
      if (intentos++ < 40) setTimeout(escuchar, 250);
      return;
    }
    $(document).on('wpformsAjaxSubmitSuccess', function (e) {
      if (String($(e.target).attr('data-formid')) !== '159') return;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'formulario_contacto_enviado' });
    });
  }
  escuchar();
})();
</script>
```
Etiqueta 48, botones:
```html
<script>
(function () {
  if (window.__ctaListener) return;
  window.__ctaListener = true;
  document.addEventListener('click', function (e) {
    try {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var u = a.href.toLowerCase();
      var boton = /(^|\s)et_pb_button(\s|$)/.test(a.className);
      var tipo = '';
      if (/(#reserva|#iframe|\/reserva\/?)$/.test(u)) tipo = 'reservar';
      else if (boton && /menu-alcohol\.pdf$/.test(u)) tipo = 'carta_bebidas';
      else if (boton && /\/carta\/?$/.test(u)) tipo = 'ver_carta';
      if (!tipo) return;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'cta_click',
        cta_type: tipo,
        cta_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100)
      });
    } catch (err) {}
  }, true);
})();
</script>
```
