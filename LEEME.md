# Plataforma de reflexiones interactivas

- Inicio (administrador y presentadores): `https://hhcalm.github.io/cultos/`
- Participantes: cada grupo tiene su propio link y QR, por ejemplo `https://hhcalm.github.io/cultos/153/?sala=profesores`
- Datos: un proyecto de Firebase propio (ver `firebase-config.js`), con las reglas de `database.rules.json`.
- La app original (`https://hhcalm.github.io/153/`) sigue aparte, con su propio repositorio y su propio Firebase.

## Archivos
- `index.html`: panel central. `presentador.html`: panel para guiar, común a todas las reflexiones.
- `catalogo.js`: lista de reflexiones.
- Una carpeta por reflexión (`153/`): `index.html` (celulares), `guion.js` (panel), `versiculos.js`, `opciones.js`, `portada.svg`.

## Crear reflexiones sin código
En el panel central, «+ Crear reflexión» (`crear.html`). Los bloques están en `bloques.js` y la página de los celulares en `r/`. La imagen de inicio se cambia en «Apariencia».

## Agregar una reflexión con código propio (como la 153)
1. Suba su carpeta con esos cinco archivos.
2. Agregue su bloque en `catalogo.js`.
3. En el panel central, cree sus grupos y asigne presentadores.

No cambie el `id` de una reflexión que ya tenga grupos.
