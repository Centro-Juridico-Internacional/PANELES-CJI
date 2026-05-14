/**
 * Catálogo central de visores y tours operativos.
 *
 * Los mismos visores aparecen como `ModuleCard` o entradas de `CtaStack` en
 * múltiples subpáginas (juridica/modulo-juridica, juridica/modulo-lideres-juridica,
 * coordinacion-operativa/procesamiento, calidad/procesamiento, …). Centralizar
 * el catálogo permite:
 *   - actualizar título/href/imagen UNA vez y propagar a todas las páginas;
 *   - importar como objeto (`VISORES_TOURS.ordenesGeneral`) o como lista
 *     filtrada (`pickVisores([...])`) en cada page;
 *   - mantener consistencia de etiquetas/imágenes entre paneles.
 */
import { LINKS } from '@data/external-links';

export interface VisorTour {
  id: string;
  title: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

export const VISORES_TOURS = {
  ordenesGeneral: {
    id: 'ordenes-general',
    title: 'V. Órdenes de Servicio',
    href: LINKS.sheets.ordenesGeneralFundamentar,
    imageSrc: '/assets/images/shared/visor-ordenes-general.webp',
    imageAlt: 'Visor general de órdenes',
  },
  asignacionTelGeneral: {
    id: 'asignacion-tel-general-2024',
    title: 'V. Tour Asignación Tel y General 2024',
    href: LINKS.sheets.asignacionTelGeneral2024,
    imageSrc: '/assets/images/shared/tour-asignacion-tel-general.webp',
    imageAlt: 'Tour asignación telefónica y general',
  },
  tourSemanal: {
    id: 'tour-semanal',
    title: 'Tour Semanal',
    href: LINKS.sheets.tourSemanal,
    imageSrc: '/assets/images/shared/tour-semanal.webp',
    imageAlt: 'Tour semanal',
  },
  tourGabriela: {
    id: 'tour-gabriela',
    title: 'Tour Gabriela',
    href: LINKS.gabriela.tablero,
    imageSrc: '/assets/images/shared/tour-gabriela.webp',
    imageAlt: 'Tour Gabriela',
  },
  tourSemanalSup: {
    id: 'tour-semanal-sup',
    title: 'Tour Semanal SUP',
    href: LINKS.sheets.tourSemanalSup,
    imageSrc: '/assets/images/shared/tour-semanal-sup.webp',
    imageAlt: 'Tour semanal supervisor',
  },
  tourDependencia: {
    id: 'tour-dependencia',
    title: 'Tour Dependencia',
    href: LINKS.gabriela.tableroDependencias,
    imageSrc: '/assets/images/shared/visor-dependencia.webp',
    imageAlt: 'Tour dependencia',
  },
} as const satisfies Record<string, VisorTour>;

/** Acceso por keys del catálogo. */
type VisorTourKey = keyof typeof VISORES_TOURS;

/** Devuelve los visores en el orden solicitado (útil para grids específicos). */
export function pickVisores(keys: readonly VisorTourKey[]): VisorTour[] {
  return keys.map((k) => VISORES_TOURS[k]);
}
