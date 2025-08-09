# Invitación Mis 15 – Isa (sin audio incluido)

Este ZIP incluye **toda la landing** (splash, música configurada, carruseles, RSVP dinámico, Maps, etc.) **pero SIN el archivo de audio** para evitar el límite de peso de GitHub.

## Pasos
1) Subí todos los archivos a tu repo (p. ej., `isa-15`).
2) **Valeria** debe subir el MP3 a `audio/love-again.mp3` (o cambiar la ruta en `script.js` → `audio:`).
3) Activá GitHub Pages: Settings → Pages → Deploy from a branch → main / root.
4) Listo. Al tocar **Ingresar**, la música se reproducirá si el MP3 está disponible.

## Configuración rápida (script.js)
- `nombre`, `whatsapp` (sin `+`), `fechaISO`
- `lugarNombre`, `lugarMaps`
- `hashtag`, `dresscode`
- imágenes: `imgHero`, `logo`, `carr1[]`, `carr2[]`, `imgFinal`
- íconos (GIF/PNG opcionales): `icons.diamond`, `icons.gift`, `icons.camera`
- `enableGate: true/false`, `audio: "audio/love-again.mp3"`
