# 🎁 Regalo de Navidad 2026

👉 **Ábrelo aquí:** https://fungio022.github.io/navidad-2026/

Una página web interactiva de regalo de Navidad. Se abre en el móvil o el ordenador y tiene:

1. **Un regalo que se abre** con confeti de girasoles y lavanda.
2. **Un medidor oficial de humor** con los 7 cambios de humor diarios.
3. **Nuestra historia** en una línea de tiempo.
4. **Un álbum de fotos** tipo polaroid, con un visor para verlas en grande y un video.
5. **Cartas que se voltean** con nuestros chistes internos.
6. **Planes para 2027**: ella elige los que quiera y añade los suyos.
7. **Elige tu regalo**: una opción entre varias.
8. **Enviar por WhatsApp**: un botón abre WhatsApp con todas sus respuestas ya escritas.

Las respuestas se guardan en su navegador, así que no se pierden si recarga la página.
No usa servidores, bases de datos ni cuentas: es HTML, CSS y JavaScript puros.

## ✏️ Cómo cambiar el contenido

Todo el texto está en **`js/contenido.js`**: planes, opciones de regalo, chistes, la historia, los pies de foto y el número de WhatsApp.
Edita ese archivo directamente en GitHub (botón del lápiz ✏️), guarda con **Commit changes** y en 1 o 2 minutos la página se actualiza sola.

- **Fotos:** súbelas a la carpeta `img/` y añádelas a la lista `fotos` de `js/contenido.js`.
- **WhatsApp:** si pones tu número en `whatsapp` (con indicativo, sin `+`, por ejemplo `573001234567`), el mensaje llega directo a tu chat. Si lo dejas vacío, ella elige tu chat y tu número no queda publicado.

## 🚀 Cómo verla en local

Abre una terminal en esta carpeta y ejecuta `python3 -m http.server`. Después abre <http://localhost:8000>.

## 🌐 Publicación

Se publica gratis con **GitHub Pages**: Settings → Pages → Deploy from a branch → `main` / `(root)`.

## 📄 Licencias

- **Código:** licencia [MIT](LICENSE). Es libre: cualquiera puede reutilizarlo para su propio regalo.
- **Fuentes:** Fredoka, Nunito y Caveat, con licencia SIL Open Font License 1.1 (ver `fonts/`).
- **Fotos y video:** son personales y **no** están cubiertos por la licencia MIT.
