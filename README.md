# PANELES-CJI

Portal interno del **Centro Jurídico Internacional**. Centraliza los flujos operativos diarios de cada departamento (creación / calificación de órdenes, herramientas de Gabriela, tours semanales, sistema Alfresco, Drive, etc.) en una sola plataforma autenticada con Google.

## Stack

- **Astro 6** (SSG, output estático)
- **TailwindCSS v4** con tokens `@theme` (paleta forest / gold / cream)
- **TypeScript** strict + path aliases (`@components`, `@layouts`, `@lib`, `@data`, `@utils`, `@styles`, `@/*`)
- **Firebase**:
  - Auth (Google OAuth · restricción de dominio `@centrojuridicointernacional.com`)
  - Firestore (allowlists para paneles de Cartera / RRHH, super-admin)
  - Hosting (sitio estático, headers de seguridad)
- **Fraunces** (serif) + **Inter** (sans) vía Google Fonts
- **Prettier** + plugins `astro` y `tailwindcss`

## Estructura de paneles

8 paneles departamentales, accesibles solo con cuenta corporativa:

| Slug                               | Acceso                  | Subpáginas                                                                            |
| ---------------------------------- | ----------------------- | ------------------------------------------------------------------------------------- |
| `calidad`                          | dominio CJI             | `/procesamiento`                                                                      |
| `coordinacion-operativa`           | dominio CJI             | `/procesamiento`                                                                      |
| `juridica`                         | dominio CJI             | `/modulo-juridica`, `/modulo-lideres-juridica`, `/modulo-auditoria`, `/modulo-sg-sst` |
| `recuperacion`                     | dominio CJI             | —                                                                                     |
| `comercial`, `desarrollos`, `rrhh` | dominio CJI             | —                                                                                     |
| `cartera`                          | **allowlist Firestore** | —                                                                                     |

El panel `/admin` (solo super-admin `desarrollo1@`) gestiona las allowlists de Cartera y RRHH desde la UI.

## Comandos

| Comando                      | Acción                         |
| ---------------------------- | ------------------------------ |
| `npm install`                | Instalar dependencias          |
| `npm run dev`                | Dev server en `localhost:4321` |
| `npm run build`              | Build estático a `dist/`       |
| `npm run preview`            | Servir `dist/` localmente      |
| `npm run lint` / `typecheck` | `astro check`                  |
| `npm run format`             | Aplicar Prettier al repo       |
| `npm run format:check`       | Verificar formato (CI)         |

## Convenciones del proyecto

- Reglas operativas detalladas en `CLAUDE.md` (raíz) — Clean Code, Clean Architecture, naming, accesibilidad, performance, seguridad.
- **Nunca** se hace `git push` / `firebase deploy` automático: solo cuando el usuario lo solicita explícitamente.
- Imágenes en WebP/SVG bajo `public/assets/images/{shared,calidad,coordinacion-operativa,juridica,recuperacion}/`. Fotos del staff en `public/staff/`.
- URLs externas centralizadas en `src/data/external-links.ts` (`LINKS.gabriela`, `LINKS.sheets`, `LINKS.forms`, etc.). Las páginas y componentes consumen del catálogo, nunca hardcodean.
- Datasets de UI en `src/data/`: `departments/`, `visores-tours.ts`, `juridica-workflows.ts`, `quick-links.ts`.
- Clean Architecture en `src/lib/`: `domain/` (modelos), `application/` (casos de uso), `infrastructure/` (Firebase).

## Deploy

Hosting estático en Firebase. La estructura de despliegue se define en `firebase.json` (servir `dist/`, headers de seguridad globales, cache inmutable para `_astro/`). Las reglas de Firestore en `firestore.rules`.

Comando manual (solo cuando se autoriza): `npx firebase deploy --only hosting,firestore:rules`.
