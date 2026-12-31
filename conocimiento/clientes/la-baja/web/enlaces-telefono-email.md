# La Baja · teléfono, email y dirección como enlaces

Preparado el 30/12/2026 mirando la web desde fuera (26 páginas y entradas). ✅ **Hecho el 31/12/2026** en el pie y en las tres entradas, sin purgar la caché: se ve desde fuera en las 18 páginas. Lo que había coincidía con el «Antes» de abajo; copia de las tres entradas en `copias/`. Clics probados: los tres salen en GA4 al aceptar y nada al rechazar; `Contact` de Meta, sin comprobar.

## Dónde estaban antes del cambio (ningún enlace `tel:` ni `mailto:` en toda la web)
| Sitio | Qué hay | Páginas |
|---|---|---|
| **Pie común de Divi** (plantilla 412 según la clase `tb-412`, primer módulo de texto, bajo el logo) | Dirección, teléfono y email | 18 de las 26: portada, carta (es, en, fr), reserva, contacto, gracias, blog, legales y 7 entradas |
| Entradas de Chueca (870), Salamanca (864) y Atocha (857), último párrafo del texto | 📞 919 48 52 35 | 3 |
| Aviso legal (663) y privacidad (3), dentro del texto | Teléfono | 2, no hace falta tocarlas |

Sin pie ni teléfono visible: landings 601, 714, 727 y 521, y entradas 789, 794, 801 y 807. Ahí no habrá nada que pulsar; añadirlo sería un cambio aparte, sin pedir.
/contacto/ no tiene otro teléfono ni email que el del pie.

## Cambio 1 · Pie común (un solo cambio para las 18 páginas)
1. Entrar en https://www.labajamarisqueriamexicana.com/wp-admin/admin.php?page=et_theme_builder
2. Editar el pie → primer módulo de texto → pestaña de texto (HTML), no la visual. **Copiar antes lo que haya** y comprobar que coincide con «Antes».
3. Sustituirlo por «Después», guardar el módulo, el pie y el Theme Builder, y vaciar la caché de Speed Optimizer.

Antes:
```html
<p style="text-align: center;">Ubicación:</p>
<p class="has-medium-font-size" style="text-align: center;">C. de Alcalá, 105, Madrid</p>
<p style="text-align: center;">Contacto:<br />+34 919 48 52 35<br />info@labajamarisqueriamexicana.com</p>
```
Después (mismo texto; `color: inherit` para que no cambie de color):
```html
<p style="text-align: center;">Ubicación:</p>
<p class="has-medium-font-size" style="text-align: center;"><a style="color: inherit;" href="https://www.google.com/maps/search/?api=1&amp;query=La+Baja+Marisquer%C3%ADa+Calle+de+Alcal%C3%A1+105+Madrid" target="_blank" rel="noopener">C. de Alcalá, 105, Madrid</a></p>
<p style="text-align: center;">Contacto:<br /><a style="color: inherit;" href="tel:+34919485235">+34 919 48 52 35</a><br /><a style="color: inherit;" href="mailto:info@labajamarisqueriamexicana.com">info@labajamarisqueriamexicana.com</a></p>
```

## Cambio 2 · Tres entradas del blog
En cada una, tercer módulo de texto de Divi: `📞 919 48 52 35` pasa a `📞 <a href="tel:+34919485235">919 48 52 35</a>`.
- https://www.labajamarisqueriamexicana.com/wp-admin/post.php?post=870&action=edit
- https://www.labajamarisqueriamexicana.com/wp-admin/post.php?post=864&action=edit
- https://www.labajamarisqueriamexicana.com/wp-admin/post.php?post=857&action=edit

## Qué mide GTM-PMBTGC98 (publicado, versión 2)
| Clic | GA4 (con analítica aceptada) | Meta (con publicidad aceptada) |
|---|---|---|
| Teléfono (`tel:`) | `click_llamar` | `Contact` |
| Email (`mailto:`) | `click_email` | Nada |
| Dirección (Google Maps) | `click_como_llegar` | `Contact` |

- **El email no se medía**: el 30/12 he añadido el activador 39 «Click - Email (mailto)» y la etiqueta 40 «GA4 - Evento - click_email», antes de publicar para que entren en la misma versión. No manda la dirección.
- Son eventos, no conversiones: no marcarlos como evento clave ni importarlos en Ads.
- Los activadores encajan con los enlaces por configuración; falta probarlo con clics reales.

## Prueba (después del cambio)
1. En incógnito, aceptar todo y pulsar teléfono, email y dirección: sale un evento de cada uno en Tag Assistant o en la red.
2. Rechazar y repetir: los enlaces funcionan y no se mide nada.
3. Mirar el pie en móvil y escritorio: mismo aspecto, y el teléfono abre la llamada.

## Vuelta atrás
Pegar el «Antes» en el módulo del pie, quitar el enlace en las tres entradas y vaciar la caché. Los eventos del GTM pueden quedarse: sin enlaces no disparan.

## Visto de paso (no es de este cambio)
La política de privacidad tiene un hueco sin rellenar: «Email de contacto: (añadir email oficial)».

> 31/12: al publicar la siguiente versión del GTM, los `click_*` pasan a ser `generate_lead` con `lead_type`. Ver `../gtm/eventos-generate-lead-click-cta.md`.
