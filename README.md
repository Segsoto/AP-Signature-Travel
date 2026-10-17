# AP Signature Travel

Sitio estático bilingüe en HTML, CSS y JavaScript, sin compilación ni dependencias de producción.

## Vista previa local

Con Node.js instalado, ejecutar desde la raíz:

```sh
node tools/preview.cjs
```

Abrir http://127.0.0.1:8765. El servidor solo escucha en la máquina local.

## Recorrido de cotización

- Inicio → destino, fecha y viajeros → cotización con preferencias precargadas.
- El cambio de idioma en cotización conserva las preferencias de viaje. Los datos de contacto no se incluyen en URLs ni se guardan en el navegador.
- Los datos obligatorios se validan mediante HTML nativo. Los adjuntos admiten hasta 10 MB.
- El envío conserva la integración existente con FormSubmit y el correo `ap.signature.travel@outlook.com`. FormSubmit controla su confirmación y cualquier verificación requerida. La recepción del correo y la activación de la cuenta requieren una prueba real del propietario antes de publicar; la vista previa no simula envíos correctos.
- El sitio solicita propuestas. La confirmación de reservas y pagos se gestiona con un asesor.

## Publicación

Publicar los archivos HTML, `style.css`, `preserved-content.css`, `script.js`, `robots.txt`, `sitemap.xml` y `img/` en el alojamiento estático habitual. Si cambia el dominio, actualizar URLs canónicas, metadatos, sitemap y el campo `_next` de ambos formularios.

## Conservación de contenido

El rediseño conserva los textos, testimonios, afiliaciones, preguntas, datos de contacto, opciones y nombres de campos de las 14 páginas publicadas en `https://ap-signature-travel.vercel.app/`. Se contrastaron con la web publicada durante la revisión del 10 de octubre de 2026. El logo sigue siendo el archivo original `img/logo1.jpg`, sin alterar su imagen.

Los cambios se limitan a la presentación, estructura accesible y adaptación de pantallas. El formulario mantiene las opciones publicadas, incluida Primera Clase y Apartamento / Villa Familiar.

La fotografía y sus fuentes están documentadas en `img/CREDITS.md`. Las fuentes tipográficas se cargan desde Google Fonts, con alternativas locales del sistema.
