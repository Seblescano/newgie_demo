# Pasar el sitio nuevo a newgie.com.ar

Hoy `newgie.com.ar` muestra el sitio anterior, en Hostinger. Los correos del dominio también están en Hostinger.
El sitio nuevo está en Vercel. El cambio consiste en apuntar solo la web a Vercel.

## Antes

- [ ] Aprobación de la dueña y datos pendientes cargados (se ven agregando `?borrador` a la dirección).
- [ ] Acceso a la cuenta de Hostinger (DNS) y a la de Vercel.
- [ ] Captura de pantalla de todos los registros DNS actuales, para poder volver atrás.

## Cambio

1. En Vercel, proyecto → Settings → Domains: agregar `newgie.com.ar` como principal y `www.newgie.com.ar` con redirección permanente al principal.
2. En Hostinger, zona DNS: cambiar **solo** los registros web (`@` y `www`) por los valores que muestra Vercel. Si hay registros AAAA o A viejos en esos dos nombres, quitarlos.
3. **No tocar** los registros MX ni TXT: son el correo y la verificación de Google. Tampoco cambiar los servidores de nombres.
4. Esperar a que Vercel marque los dos dominios como válidos.
5. En Vercel, volver a publicar (Deployments → Redeploy). Las direcciones oficiales, el mapa del sitio y las vistas previas toman el dominio nuevo al compilar.

## Después

- [ ] `https://newgie.com.ar` abre el sitio nuevo y `www` redirige ahí.
- [ ] `https://newgie.com.ar/projects/p3` lleva a la obra de la torre Gran Atlántida.
- [ ] `https://newgie.com.ar/sitemap.xml` muestra direcciones con `newgie.com.ar`.
- [ ] Enviar y recibir un correo de prueba del dominio.
- [ ] En Google Search Console, enviar `sitemap.xml` y pedir la indexación del inicio.
- [ ] Compartir una obra por WhatsApp y mirar la vista previa.

El aviso para que Google no muestre el sitio solo se aplica en direcciones `.vercel.app`: en el dominio propio se desactiva solo.

## Volver atrás

Restaurar en Hostinger los registros `@` y `www` de la captura. No dar de baja el alojamiento de Hostinger: ahí está el correo.
