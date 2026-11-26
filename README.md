# distritooccidente.com

Sitio provisional del Distrito Occidente de la Iglesia del Nazareno en México.
Sitio estático hecho con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com).

## Uso

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve dist/ localmente
```

## Estructura

```
src/
  data/         ← TODO el contenido (textos y datos). Aquí se edita el sitio.
  components/   ← Piezas reutilizables (Hero, Section, tarjetas, etc.)
  layouts/      ← BaseLayout: <head>, encabezado y pie de página
  pages/        ← Una página por archivo; solo arman componentes con datos
  styles/       ← global.css: Tailwind + tokens (color de marca, tipografía)
  lib/          ← Utilidades pequeñas
```

### Dónde se edita cada cosa

| Qué                                                  | Archivo                  |
| ---------------------------------------------------- | ------------------------ |
| Nombre legal, registro, domicilio, correos, redes    | `src/data/site.ts`       |
| Menú                                                 | `src/data/navigation.ts` |
| Inicio                                               | `src/data/home.ts`       |
| Quiénes somos, misión, valores, siete características | `src/data/about.ts`      |
| Lo que creemos y los 16 Artículos de Fe              | `src/data/beliefs.ts`    |
| Liderazgo distrital                                  | `src/data/leadership.ts` |
| Directorio de iglesias                               | `src/data/churches.ts`   |
| Contacto (textos)                                    | `src/data/contact.ts`    |
| Color de marca y tipografía                          | `src/styles/global.css`  |

Los campos vacíos no se muestran: el sitio nunca publica marcadores de posición.
Las páginas de **Liderazgo** e **Iglesias** aparecen en el menú automáticamente
cuando sus archivos de datos tienen contenido.

## Pendientes antes de solicitar Google Workspace

Llenar en `src/data/site.ts` (deben coincidir exactamente con la solicitud):

- [ ] `legalName` — nombre legal exacto de la asociación religiosa
- [ ] `registration` — número de registro constitutivo (SGAR)
- [ ] `address` — domicilio físico de la oficina distrital
- [ ] `phone`, `officeHours`, `social` — opcionales
- [ ] `district` — año de organización, número de iglesias y región
- [ ] Confirmar que `contacto@distritooccidente.com` exista
- [ ] Revisión doctrinal de `src/data/beliefs.ts` por un presbítero o el superintendente

## Publicar en Cloudflare (gratis)

1. Sube el repositorio a GitHub.
2. En Cloudflare: **Workers & Pages → Create → Import a repository**.
3. Build command: `npm run build` · Deploy command: `npx wrangler deploy`
   (la configuración está en `wrangler.jsonc`; sirve la carpeta `dist/`).
4. En **Settings → Domains & Routes**, agrega `distritooccidente.com`.

Si prefieres Cloudflare Pages: build command `npm run build`, output directory `dist`.
