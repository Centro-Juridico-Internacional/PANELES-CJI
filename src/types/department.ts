export type DepartmentAccent =
  | 'emerald'
  | 'blue'
  | 'amber'
  | 'indigo'
  | 'rose'
  | 'violet'
  | 'slate'
  | 'pink';

export type DepartmentAccess = 'allowlist';

export type DepartmentStatus = 'active' | 'under_construction';

export type StaffPhotoOrientation = 'landscape' | 'portrait';

export interface Submodule {
  slug: string;
  name: string;
  description?: string;
  /**
   * Imagen miniatura que se muestra en la tarjeta del SubmoduleGrid.
   * Ruta absoluta servida desde `public/` (p.ej. `/assets/images/juridica/home-card-juridica.webp`).
   * Si se omite, la tarjeta cae al placeholder italic con el nombre.
   */
  image?: string;
}

export interface Department {
  slug: string;
  name: string;
  description: string;
  accent: DepartmentAccent;
  status?: DepartmentStatus;
  access?: DepartmentAccess;
  submodules?: Submodule[];
  /**
   * Foto del equipo mostrada en el hero del panel.
   * Subir el archivo a `public/staff/{slug}.webp` (o ruta absoluta).
   * Si no se define, el hero muestra placeholder.
   */
  staffPhoto?: string;
  /**
   * Orientación de la foto del equipo.
   * - 'landscape' (default): foto horizontal, full width, aspect 21/9.
   * - 'portrait': foto vertical, ancho limitado y centrada, aspect 9/16.
   */
  staffPhotoOrientation?: StaffPhotoOrientation;
}
