# UIAP · sitio web

Sitio de la Unidad de Inteligencia Artificial en Paleontología. Next.js (App Router), en producción en https://uiap.amarox.dev (Vercel; cada push a `main` despliega).

```bash
npm install
npm run dev     # http://localhost:3000 → redirige a /es o /en
npm run build
```

- Idiomas: `/es` y `/en`. Todos los textos están en `app/[lang]/content.ts`; `proxy.ts` elige el idioma según el navegador.
- Tema claro/oscuro: variables en `app/globals.css` (`[data-theme]`), botón en `app/[lang]/theme-toggle.tsx`; se guarda en `localStorage`.
- Marca: `public/marca/` contiene los SVG y PNG del símbolo, los imagotipos en PNG, el manual (`manual/index.html`) y el kit `uiap-marca.zip`. La fuente original está en `../def_branding/`.
- Colaboradores: presentación rotativa en orden aleatorio, en `app/[lang]/team.tsx`; datos en `app/[lang]/colaboradores/data.ts`; fichas individuales en `app/[lang]/colaboradores/[slug]/page.tsx`; fotos en `public/equipo/` (WebP en el sitio, PNG como copia).
- Proyectos: un archivo por proyecto en `app/[lang]/proyectos/data/`; se listan en la ficha de cada colaborador y tienen página propia en `app/[lang]/proyectos/[slug]/page.tsx`.

Documentación completa del proyecto y de la sesión: [`docs/DOCUMENTATION.md`](docs/DOCUMENTATION.md).
