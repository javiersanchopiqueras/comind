# La Baja · guion del cambio de medición

Rehecho el 30/12/2026 por la noche con la propuesta de Javi. **Nada hecho todavía.** Se publica solo con el «publica» de Javi.

## Fecha
- **Mañana, jueves 31/12**, propuesto por Javi; Bernardo le ha dicho que cuanto antes mejor. Falta fijar la hora: mejor una sin reservas.

## Decidido por Javi (30/12)
- El banner en español no bloquea: puede ir después de publicar. Mientras, el banner sale en inglés.
- Sin copia de SiteGround: el cambio son dos líneas de header.php. Se guarda el archivo antes de tocarlo.
- Meta sin Addingwell por ahora: sale del GTM nuevo, solo con consentimiento.

## 1. Poner los contenedores
1. Abrir header.php: https://www.labajamarisqueriamexicana.com/wp-admin/theme-editor.php?file=header.php&theme=Divi
   Copiarlo entero en un archivo de texto. Ver también `web/cabecera-gtm-antes-del-cambio.md`.
2. Cambiar GTM-NGK54H7K por GTM-PMBTGC98 en los dos sitios (script y noscript) y vaciar la caché de Speed Optimizer.
3. Cover Manager, campo KEY: GTM-NGK54H7K por GTM-5GMKJ5CZ.

Desde aquí y hasta publicar, **no se mide a los visitantes** y las reservas funcionan, pero puede que no redirijan a la página de gracias.
Se sustituye, y no se añade al lado, para que el GTM antiguo no dispare a la vez y ensucie la prueba. Los eventos de la prueba son datos reales.

## 2. Probar en vista previa (https://tagassistant.google.com/)
Vista previa de GTM-PMBTGC98 y de GTM-5GMKJ5CZ. Cada caso, en una ventana de incógnito nueva.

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

## 3. Publicar (solo con el «publica» de Javi)
1. Publicar GTM-PMBTGC98 y GTM-5GMKJ5CZ, seguidos, y apuntar la hora.
2. Repetir los casos 1, 2 y 4 en la web, sin vista previa.
3. Meta: quitar la regla «Purchase» del píxel 814326154178661 en https://business.facebook.com/events_manager2/ Si se queda, cada reserva
   aceptada manda Schedule y además Purchase. No quitarla antes de publicar.
4. GA4: marcar reserva_confirmada como evento clave cuando aparezca en eventos recientes.

## Después
Banner en español y enlace a la política de cookies; teléfono y email como enlaces; aviso a Bernardo con el texto aprobado por Javi.

## Vuelta atrás
Pegar el header.php guardado, vaciar la caché y volver a poner GTM-NGK54H7K en el campo KEY de Cover Manager.
