# WordPress de La Baja: conexión y PixelYourSite (19/12/2026)

## Conexión de Claude a WordPress

- API REST con el entorno en la nube «comind»: el proxy añade usuario y contraseña de aplicación
  (nunca en el repo). Llamar a https://www.labajamarisqueriamexicana.com/wp-json/... sin credenciales.
- Probado el 19/12: `GET /wp-json/wp/v2/users/me` responde con el usuario `claude-bot` (id 5), rol
  administrador, creado el 19/12. Funciona.
- Uso por defecto: solo lectura. Cambios en la web, solo con el OK de Javi.

## Plugins (19/12, vía API)

Activos: PixelYourSite 11.4.8 (gratis, sin add-ons), Rank Math SEO, Speed Optimizer (SiteGround), Agente IA
de SiteGround, Divi Plus, WPForms Lite, Widgets para Google Reviews, PDF Embedder, Disable Gutenberg,
Yoast Duplicate Post. Inactivos: Hotjar, Pixel Manager for WooCommerce, WP Super Cache.

## PixelYourSite: qué hace hoy

Leído el 19/12 con la exportación de ajustes del plugin (`/wp-json/pys-profile/v1/export`, solo lectura)
y con el código de la home y de /gracias-por-reservar/:
- Módulo de Meta activado y con los interruptores de API de conversiones y advanced matching en «sí»,
  pero **sin ningún ID de píxel** (`pixels: []`). Tampoco hay ID de GA4 ni de GTM en el plugin.
- En la web, `pysOptions.staticEvents` está vacío y no carga `fbevents.js`: **PixelYourSite no manda
  nada a Meta, ni desde el navegador ni por servidor.** Es un plugin instalado y sin configurar.
- El píxel 814326154178661 lo pone GTM-NGK54H7K, no PixelYourSite. El Purchase de /gracias-por-reservar/ es una regla
  creada en Meta (30/12, ver `../estado.md`). Vuelto a mirar el 30/12: PixelYourSite sigue sin mandar nada.
- Sin eventos personalizados ni eventos automáticos activos.

## «Conversions API System User» en el píxel (lo que vio Bernardo)

- No sale de PixelYourSite tal como está hoy. Ese usuario lo crea Meta cuando alguien genera un token
  de la API de conversiones (en el Administrador de eventos o desde una integración). Puede ser de una
  configuración antigua (agencia de enero-junio o Blended) que ya no se usa.
- ✅ 30/12: Meta no registra ningún evento por servidor en este píxel, nunca. Se mira en el Administrador de eventos
  (https://business.facebook.com/events_manager2/) > píxel 814326154178661 > Información general,
  columna «Conexiones» / método «API de conversiones», últimos 28 días.

## Para no duplicar

- Si en Meta no llegan eventos por servidor: no hay riesgo de duplicar con la CAPI nueva.
- PixelYourSite se puede desactivar al publicar el GTM nuevo (tarea 13), con el OK de Javi. Mientras,
  no estorba.
