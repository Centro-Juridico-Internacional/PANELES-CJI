export type CtaVariant = 'button' | 'link';

/**
 * Tipo compartido para CTAs en componentes de seccion.
 * - variant: 'button' (default en la mayoria) renderiza como bloque solido prominente.
 * - variant: 'link' renderiza como texto inline con underline dorado, mas discreto.
 * - external: true anade target="_blank" + rel seguro. Default false (mantiene SPA nav).
 */
export interface Cta {
  label: string;
  href: string;
  variant?: CtaVariant;
  external?: boolean;
}
