/**
 * Devuelve los atributos `target` y `rel` para un `<a>` según si el enlace
 * apunta a un destino externo.
 *
 * Centraliza el patrón:
 *   const target = cta.external ? '_blank' : undefined;
 *   const rel    = cta.external ? 'noopener noreferrer' : undefined;
 *
 * que se repite en SectionHeader, MediaSection, LogoCardsGrid, CtaStack,
 * NumberedActionList, ModuleCard, ActionBand, CorridorGrid y Button.
 *
 * Uso típico:
 *   <a href={cta.href} {...externalAttrs(cta.external)}>...</a>
 */
interface ExternalAttrs {
  target?: '_blank';
  rel?: 'noopener noreferrer';
}

export function externalAttrs(external?: boolean): ExternalAttrs {
  return external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
