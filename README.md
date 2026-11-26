# Portafolio digital — Fátima Paúl Ayala

Portafolio personal desarrollado con Next.js, React, TypeScript y Tailwind CSS. Presenta perfil, formación académica, certificaciones, proyectos, logros, voluntariado y un formulario de contacto con endpoint REST.

## Captura de pantalla
<img width="958" height="434" alt="image" src="https://github.com/user-attachments/assets/35f8203c-63c7-4b4e-8d68-10fb145b9477" />

## Tecnologías utilizadas
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Lucide React
- API REST de Next.js (`POST /api/contact`)

Las herramientas de programación y análisis listadas en cada proyecto corresponden a los archivos académicos compartidos. No se atribuye un nivel avanzado de dominio que no haya sido acreditado.

## Requisitos
- Node.js 18.17 o superior
- npm

## Instalación y ejecución local
```bash
npm install
npm run dev
```
Abrir http://localhost:3000.

## Formulario y API REST
El formulario envía `POST /api/contact` con `name`, `email` y `message`. El endpoint valida los tres campos y devuelve JSON con respuesta de éxito o error. En esta versión académica no se envían correos electrónicos: para activar el envío real se debe integrar un proveedor de correo y guardar sus credenciales en variables de entorno.

## Publicación en Vercel
1. Crear un repositorio nuevo e independiente en GitHub.
2. Subir el proyecto al repositorio personal.
3. Ingresar a https://vercel.com/ e iniciar sesión con GitHub.
4. Importar el repositorio y mantener la configuración predeterminada de Next.js.
5. Desplegar y probar la URL pública, las secciones y el formulario.
**Portafolio publicado:** https://portfolio-fatima-three.vercel.app

## Estructura
```text
app/
  api/contact/route.ts
  globals.css
  layout.tsx
  page.tsx
components/
  ContactForm.tsx
public/
  images/fatima-profile.png
  evidencias/
    regresion-lineal.py
    laberinto-sivarland.py
    ai-challenge-kmeans-knn.py
    hotspots-comerciales-uno.zip
    hotspots_uno.ipynb
    app.py
    analisis.py
    README-*.md
```

## Proyectos documentados y evidencias
- **XYLA:** enlace al proyecto publicado: https://xylaproyect.netlify.app/ (feria CIMAT 2026; categoría Matemáticas).
- **INGENIA:** concepto de solución para inventario y contrataciones en el sector construcción. No se proporcionó código ni enlace de una aplicación publicada.
- **Regresión lineal — Semana 3:** código Python y documentación con métricas reproducibles de la ejecución del script.
- **Laberinto SIVARLAND — Semana 4:** código Python y documentación. El archivo implementa DFS y BFS; aunque la guía menciona árboles de decisión, no se presenta un árbol de decisión que no aparece en el código recibido.
- **AI Challenge — K-Means y KNN:** código Python y documentación con resultados de la ejecución sobre datos sintéticos.
- **Hotspots Comerciales UNO:** ZIP con la aplicación, notebook, análisis, consulta Overpass, requisitos y README; además, enlaces directos a los archivos principales.

## Formación y certificaciones declaradas
- Colegio Villanueva: Bachillerato.
- Universidad de El Salvador: Doctorado en Medicina (estudios actuales, según información proporcionada).
- Microsoft Office Specialist (MOS) Excel y Excel Expert.
- TOEIC Speaking & Writing y TOEIC Listening & Reading.
- Empower Youth (2023), MUN for Everyone (2025) y Programa de Desarrollo Profesional ¡Supérate! FRECH.

## Experiencias y reconocimientos
- MUN La Floresta (2025 y 2026); Premio a la Diplomacia en 2026.
- MUN ESEN (2025).
- Feria CIMAT (2026): ganadora de la categoría Matemáticas con XYLA.
- Voluntariado: TECHO, Eco Matías, promociones rurales navideñas y visitas a asilos.

## Evidencias y límites
Los archivos enlazados corresponden al material proporcionado. No se recibieron capturas de ejecución para todos los proyectos ni los archivos de una práctica de desarrollo web/backend de clase. El formulario REST incluido pertenece a este portafolio y no se presenta como evidencia de una práctica anterior del curso. No se inventan resultados, responsabilidades ni experiencias laborales.

## Aprendizajes

El desarrollo de este portafolio me permitió aplicar y fortalecer mis conocimientos en programación y desarrollo web. Durante el proceso aprendí a utilizar Next.js, React, TypeScript y Tailwind CSS para construir una aplicación web organizada y adaptable.

También adquirí experiencia en el uso de Git y GitHub para administrar el código fuente, así como en el despliegue de aplicaciones mediante Vercel. Además, comprendí cómo estructurar una API REST, validar información enviada mediante formularios y documentar proyectos académicos.

Finalmente, este trabajo me permitió reconocer la importancia de presentar los proyectos de manera clara, organizada y profesional, destacando tanto los conocimientos técnicos como las experiencias académicas y personales.
