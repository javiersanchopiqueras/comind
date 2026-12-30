# La Baja · pruebas antes de publicar

Preparado el 30/12/2026. **La prueba real no está hecha**; la simulación del 30/12, sí (`gtm/repaso-y-simulacion-30-12.md`). Exige el OK de Javi al momento de la prueba, porque la web y Cover Manager son producción:
no hay staging. La vista previa solo la ve quien la abre; lo que sí afecta a todos es el cambio del campo de Cover Manager.

## Fechas
- **Fecha propuesta a Bernardo, sin decidir**: jueves 7/1; alternativas, hoy 30/12 o el sábado 2/1 (email enviado el 30/12 con el «envía» de Javi). Falta que elija. Su límite era antes del 7/1. Días en que Javi no está: por confirmar (dijo 5 y 6/1; en el email, 4 y 5/1).

## Antes de empezar
1. CookieYes en español y con enlace a la política de cookies.
2. Copia de seguridad del día vista en SiteGround (https://my.siteground.com/).
3. Hora sin reservas. Tener apuntado el valor actual del campo KEY de Cover Manager: **GTM-NGK54H7K**.

## Montar la prueba
1. Divi → Opciones del tema → Integración → cabecera: añadir GTM-PMBTGC98 (como el 19/12). Sin publicar, los visitantes no ven nada
   nuevo; NGK54H7K sigue funcionando.
2. Vista previa de GTM-PMBTGC98 y de GTM-5GMKJ5CZ en https://tagassistant.google.com/
3. Cover Manager, campo KEY: GTM-5GMKJ5CZ. **Mientras esté puesto, las reservas reales no se miden** ni redirigen a la página de gracias,
   porque el contenedor no está publicado. Hacerlo en pocos minutos.

## Casos (cada uno en ventana de incógnito nueva)

| Caso | Qué debe pasar en GTM-PMBTGC98 |
|---|---|
| 1. Sin tocar el banner | Sale el banner en español. No dispara GA4, Ads ni Meta |
| 2. Rechazar y navegar | No dispara nada, tampoco en la segunda página |
| 3. Aceptar todo | GA4, Ads, vinculación y Meta PageView, una vez cada una, en la misma página; en la siguiente, al cargar |
| 4. Aceptar y reservar | `reserva_confirmada` una vez: GA4, conversión de Ads y Meta con el mismo reserva_id; redirige a /gracias-por-reservar/ |
| 5. Rechazar y reservar | La reserva funciona y redirige; no se mide nada |
| 6. Aceptar solo analítica | GA4; ni conversión de Ads ni Meta |
| 7. Aceptar solo publicidad | Conversión de Ads y Meta; nada a GA4 |
| 8. Lista de espera | No cuenta como reserva |

Ojo: con NGK54H7K todavía en la web, GA4, Ads y Meta antiguos disparan igual y la conversión puede contar dos veces. Mirar solo lo que dispara
GTM-PMBTGC98, y contar con que las reservas de prueba (casos 4 y 5) dejan datos reales. Cancelar las reservas de prueba al acabar.

## Al terminar
Volver a poner GTM-NGK54H7K en Cover Manager y desactivar la cabecera de Divi, salvo que todo esté bien y Javi diga «publica»; en ese caso, tarea 13.

## Cambio (solo con el «publica» de Javi, todo seguido)
1. Copia de seguridad del día vista en SiteGround.
2. Publicar GTM-PMBTGC98 y GTM-5GMKJ5CZ.
3. Cover Manager, campo KEY: GTM-NGK54H7K por GTM-5GMKJ5CZ.
4. header.php de Divi: GTM-NGK54H7K por GTM-PMBTGC98, y vaciar cachés.
5. Repetir los casos 1, 2 y 4 en la web real y apuntar la hora del cambio.

## Vuelta atrás tras publicar
KEY de Cover Manager y header.php de Divi otra vez a GTM-NGK54H7K. Si falla la web, restaurar la copia, solo con OK de Javi.
