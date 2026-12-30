# Diego Rodríguez — Portfolio

Landing page de una sola página, estática y minimalista, construida con **React +
Vite + TypeScript**, **Tailwind CSS** y **Yarn**.

## Cómo correrlo

```bash
yarn install
yarn dev
```

Abrí `http://localhost:5173`.

## Estructura

```
src/
  data/profile.ts              // nombre, email y links (GitHub, LinkedIn)
  data/projects.ts             // contenido de los proyectos personales
  components/
    Header.tsx                 // nav sticky con anclas
    Hero.tsx                   // nombre, rol y presentación
    PersonalProjectsSection.tsx// lista de proyectos personales
    ProjectAccordion.tsx       // proyecto desplegable
    StackSection.tsx           // stack técnico agrupado por categoría
    ExperienceSection.tsx      // experiencia y sistemas en LISIT y clicOH
    Footer.tsx                 // contacto
  App.tsx
  index.css
public/proyectos/              // capturas, siempre con datos inventados
```

## CV

El botón "Descargar CV" usa `public/Diego_Rodriguez_CV.pdf`. Para actualizarlo,
reemplazá ese archivo por el PDF nuevo de `cv/`, con el mismo nombre.

## SEO / Open Graph

`index.html` tiene los meta tags y `public/og-image.png` es la imagen de preview.
Si cambia el dominio, actualizá `canonical`, `og:url` y `og:image`.

## Build y deploy

El sitio está en Cloudflare Workers: <https://portfolio.diegonr1791.workers.dev>. La configuración está en
`wrangler.jsonc`.

```bash
yarn build
npx wrangler deploy
```

Para previsualizar el build en local: `yarn preview`.
