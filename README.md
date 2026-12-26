# aperezg.dev

Portfolio y blog de Alex Pérez García, en español e inglés: [aperezg.dev](https://aperezg.dev/).

Es un sitio estático hecho con [Astro](https://astro.build) y desplegado en Cloudflare Workers.

## Desarrollo

Requiere Node.js 22.22 o superior y pnpm.

```sh
pnpm install
pnpm dev
```

| Comando           | Acción                                              |
| :---------------- | :-------------------------------------------------- |
| `pnpm dev`        | Servidor de desarrollo en `localhost:4321`          |
| `pnpm build`      | Genera el sitio en `dist/`                          |
| `pnpm preview`    | Sirve en local el sitio generado                    |
| `pnpm preview:cf` | Sirve `dist/` con Wrangler, como en Cloudflare      |
| `pnpm check`      | Formatea, aplica el lint y ordena imports con Biome |
| `pnpm run ci`     | Las mismas comprobaciones, sin modificar archivos   |
| `pnpm cv:pdf`     | Regenera los PDF del CV en `public/cv/`             |
| `pnpm run deploy` | Genera el sitio y lo despliega en Cloudflare        |

`SITE` y `BASE` permiten cambiar el dominio y la ruta base al generar el sitio. Por defecto son `https://aperezg.dev` y `/`.

## Contenido

- **Textos, proyectos y experiencia:** `src/i18n/ui.ts`.
- **CV:** `src/i18n/cv.ts`, que reutiliza los proyectos y la experiencia de `ui.ts`. Tras cambiar cualquiera de los dos, ejecuta `pnpm cv:pdf`. Necesita Chrome o Edge, o la ruta de un navegador en `CHROME_PATH`.
- **Artículos:** `src/content/blog/{es,en}/`. Las traducciones de un mismo artículo comparten `translationKey`. Al revisar un artículo, añade `updatedDate: "AAAA-MM-DD"` al frontmatter para mostrar la fecha de última actualización. Para que aparezca al filtrar el blog por un proyecto, añade `project` con el `id` del proyecto en `ui.ts`, por ejemplo `project: "comanda"`.
