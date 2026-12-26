# Misión Nevado Aragua — Portal de Proyectos (`@nevadoaragua`)

Sitio web para centralizar los proyectos de **Misión Nevado Aragua**: cada iniciativa tiene su propia sección interactiva, con guiones listos para grabar, calendario de publicaciones, checklists de seguimiento y plantillas editables.

## Proyectos incluidos

1. **Videos y Reels (`#/videos`)**
   - Pilares de contenido alineados con los 5 vértices oficiales de Misión Nevado.
   - Programación semanal lista para `@nevadoaragua`.
   - Guiones completos segundo a segundo (gancho, tomas, audio, texto en pantalla, CTA, copy y hashtags copiables).
   - Tablero de producción interactivo (con opción de agregar nuevas ideas) y checklist de grabación guardados en el navegador.

2. **Programa de Adopción Responsable (`#/adopcion`)**
   - Protocolo paso a paso (desde el contacto hasta el seguimiento post-adopción).
   - Galería de fichas filtrable por especie y edad *(las iniciales son plantillas de ejemplo para reemplazar con casos reales)*.
   - Formulario para agregar nuevas fichas y botón para copiar el texto listo para Instagram / Reels.
   - Checklist de adopción responsable copiable para enviar por DM o WhatsApp.

3. **Rutas Fijas y Jornadas en Aragua (`#/rutas`)**
   - Horarios y puntos de referencia públicos en Aragua (Comuna El Sol Nace por el Esequibo, Base de Misiones Arsenal y Francisco Linares Alcántara).
   - Checklist de insumos y plantilla de anuncio lista para historias y WhatsApp.

4. **Educación y Defensa Animal (`#/educacion`)**
   - Resumen operativo de *«Nevado va a la escuela»*, *«Nevado Gourmet»*, *Tinjacá*, preservación de la raza Mucuchíes y acompañamiento jurídico.

## Cómo desplegar en Vercel

1. Entra a [vercel.com](https://vercel.com/) e inicia sesión con GitHub.
2. Haz clic en **Add New → Project**.
3. Selecciona el repositorio `Kevinzg13/nevado-aragua-proyectos`.
4. Pulsa **Deploy** (no requiere comandos de compilación: es HTML, CSS y JavaScript puro).

Cada cambio que subas a la rama `main` se publicará automáticamente.

## Cómo agregar un nuevo proyecto

Agrega una nueva entrada al arreglo `PROJECTS` en `data.js` y define su vista en `app.js`. Los estilos reutilizan las variables de `styles.css`.

## Fuentes de referencia

- Sitio oficial de Misión Nevado: https://misionnevado.gob.ve/
- Directorio de coordinadores: https://misionnevado.gob.ve/directorio/
- Reporte de jornadas en Aragua (MIPPCI / Ciudad MCY, nov–dic 2026).
