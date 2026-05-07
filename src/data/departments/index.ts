import type { Department } from '@/types/department';

import { calidad } from './calidad';
import { cartera } from './cartera';
import { comercial } from './comercial';
import { coordinacionOperativa } from './coordinacion-operativa';
import { desarrollos } from './desarrollos';
import { juridica } from './juridica';
import { recuperacion } from './recuperacion';
import { rrhh } from './rrhh';

export { ACCENT_CLASSES, type AccentClasses } from './accents';

export const DEPARTMENTS: readonly Department[] = [
  recuperacion,
  calidad,
  coordinacionOperativa,
  juridica,
  comercial,
  desarrollos,
  rrhh,
  cartera,
];

export function getDepartmentBySlug(slug: string): Department | undefined {
  return DEPARTMENTS.find((department) => department.slug === slug);
}
