# Tareas manuales pendientes

Lista de acciones que requieren intervención manual del administrador para
completar la configuración del proyecto. Marca con `[x]` al completar.

---

## 1. Firebase Console

### Authentication
- [ ] **Habilitar Google Sign-in**
  - Console → Authentication → Sign-in method → Google → Enable
  - Configurar email de soporte (típicamente `desarrollo1@centrojuridicointernacional.com`)
- [ ] **Verificar dominios autorizados**
  - Console → Authentication → Settings → Authorized domains
  - Asegurar que `panales-cji.web.app` y `panales-cji.firebaseapp.com` están listados
  - Añadir cualquier dominio personalizado adicional

### Firestore
- [ ] (Ya hecho) DB Firestore creada en `nam5 (United States)`
- [ ] (Ya hecho) Reglas de seguridad desplegadas con `firebase deploy --only firestore:rules`

---

## 2. Allowlist · Panel Cartera

El panel Cartera está restringido. Los emails autorizados se gestionan desde
`/admin` (solo `desarrollo1@centrojuridicointernacional.com` puede hacerlo).

**Pasos:**
1. Iniciar sesión en https://panales-cji.web.app/login con `desarrollo1@centrojuridicointernacional.com`
2. Click en "Admin" en el header (visible solo para super-admin)
3. Sección **Allowlist · Panel Cartera**
4. Añadir cada email autorizado y click "Añadir"

- [ ] Añadir lista inicial de emails autorizados al panel Cartera

---

## 3. URLs reales · botones placeholder

Todos los botones tienen `href="#"` por ahora. Reemplazar con URLs reales.

### `src/pages/recuperacion/index.astro`
- [ ] **Solicitud OS Telefónicas** → URL del formulario
- [ ] **Solicitud OS GENERAL** → URL del formulario
- [ ] **Calificar Órdenes (exclusivo líder)** → URL
- [ ] **Acceso Órdenes de Servicio Drive** → URL Drive
- [ ] **Órdenes de servicio · Buscar** → URL
- [ ] **Descargar liquidador Centro** → URL del archivo
- [ ] **Ingresar al Tour** (Tour semanal) → URL
- [ ] **5 cards LogoCardsGrid** (Go Ely, Sistema, Liquidador Pagos, Drive, Alfresco) → URLs respectivas
- [ ] **Ingresar** (Tour gestión Frederick) → URL
- [ ] **SheetsEmbed src** → URL del Sheets V.TOUR RECUPERACIÓN 2024 publicado
  - Línea ~85: reemplazar `https://docs.google.com/spreadsheets/d/PLACEHOLDER/...` por la URL real

### `src/pages/calidad/index.astro`
- [ ] **INGRESAR MÓDULO** (Módulo Calidad) → URL

### `src/pages/coordinacion-operativa/index.astro`
- [ ] **INGRESAR MÓDULO** (Módulo Coordinación) → URL
- [ ] **INGRESAR MÓDULO** (Módulo Coordinación Operativa) → URL

### `src/pages/juridica/index.astro`
- Los 4 submódulos llevan a subpáginas internas (`/juridica/modulo-juridica`, etc.). No tienen URL externa.

### `src/data/quick-links.ts` (footer global compartido)
- [ ] **Portafolio** → URL
- [ ] **Página Comercial** → URL
- [ ] **Página Seminarios** → URL
- [ ] **Noticias Jurídicas** → URL
- [ ] **Revista** → URL
- [ ] **Podcast** → URL

---

## 4. Sheets / Slides · publicar para embeds

Los iframes de Google solo cargan contenido **publicado en la web**, no basta
con "compartido con dominio".

### Para cada Sheet o Slides:
1. Abrir el archivo en Google Drive
2. Archivo → Compartir → **Publicar en la web**
3. En el modal: seleccionar la hoja/slide, formato "Página web", click "Publicar"
4. Confirmar
5. Copiar la URL de embed (la que termina en `pubhtml?widget=true&headers=false` para Sheets, o el iframe completo para Slides)
6. Pegarla en el archivo correspondiente

- [ ] **V.TOUR RECUPERACIÓN 2024** (Sheets) → publicar y pegar URL en `src/pages/recuperacion/index.astro`
- [ ] **Video recepción insignias** (Slides, ID `1bNoLibbDHDvrtLGUp2KXUF4EJ9VoMsLIn4BAMShOrXI`) → verificar publicado
  - Usado en Calidad, Coordinación Operativa, Jurídica
  - Si cambias el ID, actualizar `src/data/shared-embeds.ts`

---

## 5. Imágenes

Actualmente todos los placeholders muestran texto descriptivo. Reemplazar con
imágenes reales subiéndolas a `public/` y pasándolas como prop.

### Foto del staff (hero compartido)
- [ ] Subir `public/staff.jpg` (foto del equipo)
- [ ] En cada `pages/{panel}/index.astro` activo, pasar como prop al `<HeroPanel>`:
  ```astro
  <HeroPanel slug="recuperacion" staffPhoto="/staff.jpg" />
  ```

### Logo CJI real
El componente `<CjiLogo>` actualmente muestra el texto "CJI" estilizado. Para
usar el logo oficial:
- [ ] Subir `public/cji-logo.png` (o `.svg`)
- [ ] Editar `src/components/common/CjiLogo.astro` para reemplazar el `<div>` con un `<img src="/cji-logo.png" alt="..." />`

### Imágenes de secciones · Recuperación
- [ ] Phone (Módulo solicitud órdenes) → `public/recuperacion/phone.jpg`
- [ ] Drive (Acceso almacenamiento) → `public/recuperacion/drive.jpg`
- [ ] Hoja liquidador → `public/recuperacion/liquidador.jpg`
- [ ] Tour semanal → `public/recuperacion/tour-semanal.jpg`
- [ ] Tour Frederick → `public/recuperacion/tour-frederick.jpg`
- [ ] Logos LogoCardsGrid (5): Go Ely, Sistema, Liquidador, Drive, Alfresco
- [ ] Pasar cada path como prop `imageSrc` al componente correspondiente

### Imágenes · Calidad
- [ ] Foto módulo Calidad → `public/calidad/modulo.jpg`

### Imágenes · Coordinación Operativa
- [ ] Trayectoria infografía → `public/coordinacion/trayectoria.jpg`
- [ ] Foto módulo Coordinación → `public/coordinacion/modulo.jpg`
- [ ] Foto módulo Coordinación Operativa → `public/coordinacion/modulo-operativa.jpg`

### Imágenes · Jurídica
- [ ] Infografía +1200 clientes → `public/juridica/clientes.jpg`
- [ ] 4 imágenes para cards de submódulos (Jurídica, Líderes, Auditoría, SG-SST)

### Imagen background hero (opcional, por panel)
Cada panel tenía una imagen de fondo distinta (Recuperación = edificios oscuros,
Calidad = nubes, etc.). Si quieres replicarlas:
- [ ] Subir `public/heroes/{slug}.jpg` por cada panel
- [ ] Extender `<HeroPanel>` para aceptar `backgroundImage` prop (actualmente no soportado)

---

## 6. Submódulos · Jurídica

Las 4 subpáginas están como "En construcción". Cuando se llenen:

- [ ] `src/pages/juridica/modulo-juridica.astro`
- [ ] `src/pages/juridica/modulo-lideres-juridica.astro`
- [ ] `src/pages/juridica/modulo-auditoria.astro`
- [ ] `src/pages/juridica/modulo-sg-sst.astro`

Cada uno: reemplazar `<UnderConstruction>` por las secciones reales (usar los
componentes en `src/components/sections/`).

---

## 7. Paneles "En construcción"

Las 4 páginas pendientes:

- [ ] `src/pages/comercial/index.astro`
- [ ] `src/pages/desarrollos/index.astro`
- [ ] `src/pages/rrhh/index.astro`
- [ ] `src/pages/cartera/index.astro` (con AllowlistGate ya activo)

Para activar un panel:
1. Cambiar `status: 'under_construction'` → `status: 'active'` en su archivo de data (`src/data/departments/{slug}.ts`)
2. Reemplazar contenido de `pages/{slug}/index.astro` con secciones reales

---

## 8. Backups · Firestore

Spark plan no soporta backups programados. Cuando pases a Blaze:

- [ ] Console → Firestore Database → tab **Copias de seguridad** → **Crear programación**
  - Frecuencia: Semanal
  - Día: Domingo (recomendado)
  - Retención: 4 semanas

Mientras tanto, **export manual** ocasional:
- Console → Firestore → tab **Importar/Exportar** → **Exportar**

---

## 9. Mejoras futuras (opcionales)

- [ ] **CSP estricto** en `firebase.json` (requiere afinar para no romper popup OAuth de Google)
- [ ] **Multilenguaje** (las flags Colombia/USA en originales sugerían contenido bilingüe)
- [ ] **Audit log** de allowlist (registrar cada add/remove en colección `auditLog`)
- [ ] **MFA** obligatorio para super-admin (Firebase Auth lo soporta con TOTP)
- [ ] **Múltiples super-admins** (extender el array `SUPER_ADMIN_EMAILS` en `src/lib/domain/access.ts`, o migrar a colección Firestore)
- [ ] **Idle timeout**: cerrar sesión tras N minutos de inactividad
- [ ] **Migrar resources a Firestore** (F3): permitir editar contenido de paneles desde la UI sin redeploy
- [ ] **Logo CJI oficial** reemplazando el `<CjiLogo>` actual
- [ ] **Foto staff real**

---

## 10. Comandos útiles

```bash
# Desarrollo local
npm run dev               # http://localhost:4321

# Build
npm run build

# Deploy completo (hosting + reglas Firestore)
npx firebase deploy --only hosting,firestore:rules --project panales-cji

# Solo hosting
npx firebase deploy --only hosting --project panales-cji

# Solo reglas Firestore
npx firebase deploy --only firestore:rules --project panales-cji

# Ver logs de Hosting
npx firebase hosting:channel:list --project panales-cji
```
