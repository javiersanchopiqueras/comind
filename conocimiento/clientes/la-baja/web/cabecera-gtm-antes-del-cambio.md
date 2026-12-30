# La Baja · cabecera de la web antes del cambio de GTM (leída el 30/12/2026)

Para volver atrás. Es lo que se ve en el código de la web, **no el header.php entero**: ese hay que copiarlo a mano antes de tocarlo,
desde https://www.labajamarisqueriamexicana.com/wp-admin/theme-editor.php?file=header.php&theme=Divi

GTM-NGK54H7K sale en dos sitios. El script sale en las 4 páginas miradas (portada, reserva, gracias y landing-page); el noscript, solo en /landing-page/.

Tras `<meta charset>`:

```html
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-NGK54H7K');</script>
<!-- End Google Tag Manager -->
```

Tras `<body>`:

```html
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-NGK54H7K"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
```

Campo KEY de Cover Manager antes del cambio: GTM-NGK54H7K.
