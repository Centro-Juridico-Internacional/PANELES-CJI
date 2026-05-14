# Tareas manuales pendientes

Acciones que requieren intervención manual del administrador (URLs reales,
paneles en construcción, mejoras opcionales). Marca con `[x]` al completar.

---

## 1. Firebase Console

### Authentication

- [ ] **Habilitar Google Sign-in** (Console → Authentication → Sign-in method → Google → Enable; email de soporte `desarrollo1@centrojuridicointernacional.com`).
- [ ] **Verificar dominios autorizados** (Console → Authentication → Settings → Authorized domains; agregar `panales-cji.web.app`, `panales-cji.firebaseapp.com` y dominios personalizados).

### Firestore

- DB en `nam5 (United States)` ya creada · reglas desplegadas con `firebase deploy --only firestore:rules`.

---

## 2. Allowlist · Panel Cartera

El panel Cartera está restringido. Los emails autorizados se gestionan desde
`/admin` (solo `desarrollo1@centrojuridicointernacional.com` puede hacerlo).

1. Iniciar sesión en https://panales-cji.web.app/login.
2. Click en "Admin" en el header.
3. Sección **Allowlist · Panel Cartera** → añadir emails.

- [ ] Añadir lista inicial de emails autorizados al panel Cartera.

---

## 3. URLs pendientes

Las URLs externas están centralizadas en `src/data/external-links.ts`. Estas
siguen con `'#'` o placeholder:

- [ ] `LINKS.alfresco`... pendiente revisar contenido completo de external-links después de iteraciones.
- [ ] En `src/data/juridica-workflows.ts`:
  - `HERRAMIENTAS_LIDERES_CTAS` · "Solicitud de Registro Términos" (línea 49) — `'#'`.
  - `HERRAMIENTAS_LIDERES_CTAS` · "Calificar Orden de Servicio" (línea 50) — `'#'`.
  - `PASO_A_PASO_ORDENES_LIDERES` · "Formulario Calificar Orden" (línea 95) — `'#'`.
- [ ] En `src/pages/coordinacion-operativa/procesamiento.astro` (~línea 110) — "Tour Órdenes Telefónicas" usa el mismo href que "Control Creación Telefónicas" (placeholder con TODO).

---

## 4. Sheets / Slides · publicar para embeds

Los iframes de Google solo cargan contenido **publicado en la web**, no basta
con "compartido con dominio". Para cada Sheet/Slide:

1. Abrir en Drive → Archivo → Compartir → **Publicar en la web**.
2. Modal: hoja completa, formato "Página web", click **Publicar**.
3. Copiar la URL de embed.
4. Actualizar en `src/data/external-links.ts`.

- [ ] Verificar que todos los Sheets de `LINKS.sheets.*` estén publicados (V.TOUR RECUPERACIÓN, Tour Semanal, Asignación Turno Calidad Día, Import de Calificadas, etc.).
- [ ] Verificar que la presentación de Slides "Video recepción insignias"
      (ID `1bNoLibbDHDvrtLGUp2KXUF4EJ9VoMsLIn4BAMShOrXI` definido en
      `VideoRecepcionSection.astro`) esté publicada.

---

## 5. Imágenes pendientes

Todas las imágenes activas ya son WebP en `public/assets/images/{slug}/`. Faltan:

- [ ] Subir foto propia de Coord. Operativa a `public/staff/coordinacion-operativa.webp` y actualizar `staffPhoto` en `src/data/departments/coordinacion-operativa.ts` (actualmente reutiliza `calidad.webp`).

---

## 6. Paneles "En construcción"

Estos paneles muestran solo el `HeroPanel` sin contenido operativo todavía:

- [ ] `src/pages/comercial/index.astro`
- [ ] `src/pages/desarrollos/index.astro`
- [ ] `src/pages/rrhh/index.astro`
- [ ] `src/pages/cartera/index.astro` (con `AllowlistGate` ya activo vía `access: 'allowlist'` en el dataset)

Para activar uno:

1. Cambiar `status: 'under_construction'` → `status: 'active'` en `src/data/departments/{slug}.ts`.
2. Reemplazar el contenido de `pages/{slug}/index.astro` con secciones reales (usar los componentes de `src/components/sections/`).

---

## 7. Backups · Firestore

Spark plan no soporta backups programados. Si pasas a Blaze:

- [ ] Console → Firestore → **Copias de seguridad** → Crear programación (Semanal · Domingo · retención 4 semanas).

Mientras tanto, **export manual** ocasional: Console → Firestore → Importar/Exportar → Exportar.

---

## 8. Mejoras futuras (opcionales)

- [ ] **CSP estricto** en `firebase.json` (afinar para no romper popup OAuth de Google).
- [ ] **Multilenguaje** (las banderas Colombia/USA del original sugerían contenido bilingüe).
- [ ] **Audit log** de allowlist (registrar add/remove en colección `auditLog`).
- [ ] **MFA** obligatorio para super-admin (Firebase Auth TOTP).
- [ ] **Múltiples super-admins** (extender `SUPER_ADMIN_EMAILS` en `src/lib/domain/access.ts` o migrar a colección Firestore).
- [ ] **Idle timeout** (cerrar sesión tras N minutos inactividad).
- [ ] **Migrar resources a Firestore** (editar contenido de paneles desde UI sin redeploy).

---

## 9. Comandos útiles

```bash
# Desarrollo
npm run dev                # http://localhost:4321
npm run build
npm run format             # aplicar Prettier
npm run format:check       # verificar formato

# Deploy (solo cuando se autoriza explícitamente)
npx firebase deploy --only hosting,firestore:rules --project panales-cji
```
