import type { Department } from '@/types/department';

export const coordinacionOperativa: Department = {
  slug: 'coordinacion-operativa',
  name: 'Coordinación Operativa',
  description: 'Coordinación de equipos y operaciones.',
  accent: 'amber',
  status: 'active',
  // TODO: subir foto propia de Coord. Operativa a /staff/coordinacion-operativa.webp
  //       y actualizar esta ruta. Por ahora reutiliza la de Calidad como placeholder.
  staffPhoto: '/staff/calidad.webp',
};
