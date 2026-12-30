# La Baja · guion del cambio de medición

Rehecho el 30/12/2026 por la noche con la propuesta de Javi. **Nada hecho todavía.** Se publica solo con el «publica» de Javi.

## Fecha
- **Jueves 31/12, 11:00 (Barcelona)**, confirmado por Javi. Bernardo le ha dicho que cuanto antes mejor.

## Decidido por Javi (30/12)
- ✅ Banner en español desde el 30/12 (comprobado con el script real). ✅ Con enlace a la política de cookies.
- Sin copia de SiteGround: el cambio son dos líneas de header.php. Se guarda el archivo antes de tocarlo.
- Meta: píxel desde el GTM nuevo, solo con consentimiento. La **CAPI con Addingwell se activa también el 31/12**, después de publicar y comprobar
  esto. La monta otro hilo («Montar CAPI de Meta con Addingwell»).

## 1. Poner los contenedores
1. Abrir header.php y copiarlo entero en un archivo de texto, sin cambiar nada todavía:
   https://www.labajamarisqueriamexicana.com/wp-admin/theme-editor.php?file=header.php&theme=Divi
   Ver también `web/cabecera-gtm-antes-del-cambio.md`.
2. Divi → Opciones del tema → Integración → código del `<head>`: añadir GTM-PMBTGC98, como el 19/12, y vaciar la caché de Speed Optimizer:
   https://www.labajamarisqueriamexicana.com/wp-admin/admin.php?page=et_divi_options
   Sin publicar no hace nada a los visitantes. **GTM-NGK54H7K se queda** y sigue midiendo durante la prueba.
3. Solo para los casos con reserva (4, 5 y 7), y el menor tiempo posible: Cover Manager, campo KEY, GTM-NGK54H7K por GTM-5GMKJ5CZ.
   Mientras esté puesto sin publicar, las reservas de clientes funcionan, pero puede que no se midan ni redirijan a la página de gracias.

## 2. Probar en vista previa (https://tagassistant.google.com/)
Vista previa de GTM-PMBTGC98 y de GTM-5GMKJ5CZ. Cada caso, en una ventana de incógnito nueva.

**Con los dos GTM en la web, mirar solo lo que dispara GTM-PMBTGC98** en Tag Assistant. El antiguo sigue mandando GA4, Ads y Meta aunque se
rechace el banner, así que en la pestaña de red se verán envíos que no son del nuevo. También redirige él, a los 400 ms. Que no salga nada
al rechazar solo se confirma del todo después de publicar, sin el antiguo. Los eventos de la prueba son datos reales.

| Caso | Qué debe pasar en GTM-PMBTGC98 |
|---|---|
| 1. Sin tocar el banner | Sale el banner. No dispara GA4, Ads ni Meta |
| 2. Rechazar y navegar | No dispara nada, tampoco en la segunda página |
| 3. Aceptar todo | GA4 + Ads, vinculación y Meta PageView, una vez cada una, en la misma página; en la siguiente, al cargar |
| 4. Aceptar y reservar | `reserva_confirmada` una vez: GA4, conversión de Ads y Meta con el mismo reserva_id; redirige a /gracias-por-reservar/ |
| 5. Rechazar y reservar | La reserva funciona y redirige; no se mide nada |
| 6. Aceptar solo analítica | GA4; ni conversión de Ads ni Meta |
| 7. Aceptar solo publicidad | Conversión de Ads y Meta; nada a GA4 |

Imprescindibles: 1 a 5. Cancelar después las reservas de prueba. Si algo falla y no se arregla en el momento, vuelta atrás.
Si se para sin publicar, devolver GTM-NGK54H7K a Cover Manager.

## 3. Publicar (solo con el «publica» de Javi)
1. Publicar GTM-PMBTGC98 y GTM-5GMKJ5CZ, seguidos, con GTM-5GMKJ5CZ en el campo KEY de Cover Manager. Apuntar la hora.
2. Enseguida, para no medir doble: quitar GTM-PMBTGC98 de Divi → Integración, cambiar en header.php GTM-NGK54H7K por GTM-PMBTGC98 en los
   dos sitios (script y noscript) y vaciar la caché. Comprobar que en el código de la web queda un solo GTM, el nuevo.
3. Repetir los casos 1, 2 y 4 en la web, sin vista previa, mirando también la red: al rechazar no debe salir nada a GA4, Ads ni Meta.
4. Meta: quitar la regla «Purchase» del píxel 814326154178661 en https://business.facebook.com/events_manager2/ Si se queda, cada reserva
   aceptada manda Schedule y además Purchase. No quitarla antes de publicar.
   Mirado el 30/12 sin tocar nada: Javi entra en la configuración del píxel, pero ahí no sale la regla. Queda probar en Configuración → «Abrir
   herramienta de configuración de eventos», con la página /gracias-por-reservar/. **Sin confirmar que se pueda quitar**; no bloquea.
5. Meta, misma pantalla de Configuración: con el OK de Javi, «Rechazar» los eventos automáticos, que Meta activa sola el 7/1/2027.
6. GA4: marcar reserva_confirmada como evento clave cuando aparezca en eventos recientes.

## 4. CAPI de Meta (otro hilo; solo con lo anterior publicado y comprobado)
- Parada: Javi es solo «Member» en Addingwell y Poncho tiene que subirle el rol. **No frena lo de las 11:00.**
- Necesita una segunda publicación de GTM-PMBTGC98, con su OK: event_id en PageView y Contact, y envío al servidor (etiquetas 25, 26 y 27).
  Código en `gtm/capi-web-cambios-PMBTGC98.md`. No aplicarlo antes de la primera publicación.
- event_id de la reserva: `reserva_id`, que la etiqueta 26 ya manda como eventID.

## Después
Completar el texto de la política de cookies; teléfono y email como enlaces; aviso a Bernardo con el texto aprobado por Javi.

## Vuelta atrás
Pegar el header.php guardado, quitar GTM-PMBTGC98 de Divi → Integración si sigue ahí, vaciar la caché y volver a poner GTM-NGK54H7K en el campo KEY de Cover Manager.
