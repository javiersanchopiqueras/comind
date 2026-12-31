# Estado · a 31/12/2026

Índice corto: se lee al arrancar y se reescribe. El detalle, en la carpeta de cada cliente.

## Relación con Bernardo

- Colaboro con Comind como responsable de medición de sus clientes. Llamadas rápidas semanales de
  seguimiento (acordado el 02/12).
- **Acuerdo cerrado (10/12, hilo «COMIND | Acuerdo»)**: si La Baja sale bien, durante los 12 meses
  siguientes la analítica y la medición de los clientes de COMIND las llevo yo; al final, si los dos
  estamos contentos, se renueva. De cara al cliente, como equipo COMIND.
- Quiere saber hasta dónde bajaría el precio en sus 2-3 primeros clientes (audio del 09/12). Pendiente
  de contestarle; antes le pido sus números (fee del cliente, inversión en Meta, coste de redes).
- A quién facturo (Comind o el cliente): me lo confirma él.
- Los accesos irán a un correo de Comind, javier@comind.es: Bernardo dice que lo crea y me avisa (10/12). Sin confirmar que exista.

## Clientes

- [La Baja](clientes/la-baja/estado.md) (marisquería mexicana, barrio de Salamanca, Madrid): setup de
  medición a 400 € + IVA, hasta 10 h. Bernardo contestó el 10/12 al plan: acepta todo y añade cosas.
  Bernardo acepta el compromiso (10/12). Videollamada solo con el cliente, sin
  Blended, que sale el 31/12. 16/12: reunión de accesos con Poncho. Tengo WordPress, SiteGround, Meta,
  GA4 y GTM; Google Ads, desde el 29/12. Cover Manager: acceso desde el 19/12. 16/12 (tarde): Bernardo aprueba
  los 10 puntos de «Siguientes pasos»; Search Console y los cambios en la web, botones incluidos, los hago yo.
  **Lista de tareas en orden, con pasos, en [tareas.md](tareas.md)**: al decir «vamos con La Baja» se
  empieza por la primera no hecha. 17/12: email enviado a Hospitality@covermanager.com (gestor de
  la cuenta de Cover Manager) por acceso y GTM en el módulo. WhatsApp fuera por ahora. Bernardo ve Google
  Ads con Poncho a las 17 h; luego toca sacar el histórico de Ads. 19/12: ya tengo acceso a Cover Manager
  y sé dónde se cambia el GTM del módulo; antes de cambiarlo, prueba segura (tarea 11 en tareas.md). 19/12: el evento «reservar» de GA4 que manda
  GTM-NGK54H7K es falso: salta solo a los ~5 s de cargar /landing-page/; no hay histórico real de reservas en GA4.
  19/12: Claude conectado a WordPress por API (solo lectura por defecto); PixelYourSite activo pero sin píxel, no manda nada a Meta.
  21/12: Bernardo da el OK a las conversiones (solo la reserva; teléfono y email como eventos; chatbot de
  WhatsApp, fase 2).
  **30/12: Search Console en marcha**: propiedad de dominio verificada; Poncho propietario y Bernardo con permiso completo. Google aún procesa los datos.
  **29/12: acceso a Google Ads conseguido** (cuenta 328-495-0321, soy administrador; Bernardo también). Sin gasto
  en los últimos 30 días y todas las campañas en pausa. Ya hay conversiones que parecen de reserva: revisarlas
  antes de crear otra (Javi lo deja para más adelante). El conector solo lee.
  **OK de Bernardo a producción (29/12, 13:55), publicado antes del 7/1.** **Previsto el jueves 31/12** (Javi, 30/12 por la noche; Bernardo quiere que sea cuanto antes), a las 11:00. ✅ **31/12, 11:17: en producción** en la web y en Cover Manager; las cuatro pruebas, superadas. **Email de estado enviado a Bernardo (31/12): falta que decida el plan de CookieYes, antes del 12/1, y qué mejoras de la web quiere.** Hechos también los enlaces de teléfono y email y el banner con los colores de La Baja.
  **Vigilancia diaria** programada a las 8:35 desde el 1/1/2027: avisa solo si algo falla (`clientes/la-baja/vigilancia/vigilancia-diaria.md`).
  Lo que falta, en orden, en [tareas.md](tareas.md) («Hasta publicar»); el banner de CookieYes ya está en español (30/12).
  Calendario tentativo de Bernardo:
  7/1 reunión con Poncho; Google Ads después del 11/1, si Poncho aprueba el plan; 12/1 sesión de fotos; Meta después del 15/1.
  **29/12: Javi ya tiene el script de CookieYes**; montado en GTM-PMBTGC98 con Consent Mode v2, sin publicar ni probar. De
  Poncho ya no falta nada: Javi tiene su móvil, SiteGround, GTM, CookieYes y Addingwell (29/12). **Consent Mode en modo
  básico** (decisión de Javi, 29/12).
  29/12: creado en la cuenta de La Baja el contenedor de Cover Manager, **GTM-5GMKJ5CZ**, sin publicar ni probar.
  **28/12, esperando a otros**: Poncho (CookieYes, ya resuelto el 29/12; recordatorio enviado el 28/12 a
  las 9:00, no reenviar; sin respuesta). Bernardo contesta el 28/12 a las 16:53: habla con Poncho el
  29/12 y espera que termine accesos y altas esta semana, empezando por Google Ads. Viaja del 30/12 al 4/1
  (disponible por WhatsApp) y retoma los pendientes el 5/1. Le contesto a las 17:13: que el 29/12 le
  saque a Poncho día y hora para el código de SiteGround y su móvil. A las 17:15 contesta que se lo comenta
  y me avisa: esperar su aviso; no hay que contestarle. Cover Manager (21/12) insiste en que GTM exige Premium y no contesta a mis
  3 preguntas técnicas.

## restauWant

- [Valoración para Bernardo](restauwant/reuniones-2026-12.md): hoy no se integra con TPV ni reservas
  españoles (solo EE. UU.); descartada para La Baja por precio. Stephanie Olson ha reagendado varias
  veces sin consultar. Bernardo le propuso el viernes 11/12; el jueves a las 14:00 no nos va a ninguno
  de los dos. Sin confirmar.
