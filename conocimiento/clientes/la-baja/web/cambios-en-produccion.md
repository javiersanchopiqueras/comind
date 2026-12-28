# La Baja · cómo hago cambios en la web en producción

Acordado por Javi el 21/12/2026. La web (WordPress, Divi) está en SiteGround y no hay staging: los cambios
pequeños se hacen directamente en producción, siempre con este orden.

1. Entrar en SiteGround: https://my.siteground.com/ (el login pide un código que le llega a Poncho:
   pedírselo antes por email, con Bernardo en copia; así lo indicó Bernardo el 28/12).
2. Comprobar que hay copia de seguridad reciente (Site Tools > Seguridad > Copias de seguridad) y, si se
   puede, hacer una copia manual justo antes del cambio. Apuntar la fecha de la copia.
3. Hacer el cambio.
4. Comprobar la web tras cada cambio: portada, /landing-page/, botón de reserva y que GTM sigue cargando.
   Si algo falla, restaurar la copia del paso 2 (restaurar solo con OK de Javi).

Mientras no haya código de Poncho: alternativa propuesta, copia desde WordPress con un plugin tipo
UpdraftPlus. Sin instalar todavía (instalarlo ya es un cambio en producción: pedir OK antes).

Pendiente de verificar en SiteGround (no visto aún): qué copias hay, frecuencia, retención, fecha de la
última y si el plan permite copias manuales.
