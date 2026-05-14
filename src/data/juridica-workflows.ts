/**
 * Datasets compartidos por las subpáginas del panel Jurídica.
 *
 * Centraliza listas de CTAs (Herramientas, Visor de Tours) y los pasos
 * numerados (PASO_A_PASO_*) que se repiten en `modulo-juridica`,
 * `modulo-lideres-juridica` y futuros módulos. Si una herramienta cambia
 * (URL, etiqueta) se ajusta acá y se refleja en todas las páginas.
 */
import type { Cta } from '@/types/cta';
import { LINKS } from '@data/external-links';

/** Helper local: arma un Cta marcando `external: true` por defecto. */
const ext = (label: string, href: string): Cta => ({
  label,
  href,
  external: true,
});

/** Acción numerada del workflow (incluye número auto). */
export interface WorkflowStep extends Cta {
  helper?: string;
}

// ────────────────────────────────────────────────────────────────────────
// HERRAMIENTAS (CtaStack del hero 3-col)
// ────────────────────────────────────────────────────────────────────────

/** Herramientas Jurídicos · usado en modulo-juridica. */
export const HERRAMIENTAS_JURIDICOS_CTAS: readonly Cta[] = [
  ext('Alfresco', LINKS.alfresco),
  ext('Gabriela', LINKS.gabriela.login),
  ext('Solicitud OS Telefónicas', LINKS.forms.osTelefonicas),
  ext('Solicitud OS GENERAL', LINKS.forms.osGeneral),
  ext('Salas de Video Conferencia', LINKS.external.salasVideoConferencia),
];

/**
 * Herramientas Líderes · usado en modulo-lideres-juridica.
 * Difiere de HERRAMIENTAS_JURIDICOS_CTAS en que añade "Solicitud de Registro
 * Términos" y "Calificar Orden de Servicio" para el rol de líder.
 */
export const HERRAMIENTAS_LIDERES_CTAS: readonly Cta[] = [
  ext('Alfresco', LINKS.alfresco),
  ext('Gabriela', LINKS.gabriela.login),
  ext('Solicitud OS Telefónicas', LINKS.forms.osTelefonicas),
  ext('Solicitud OS GENERAL', LINKS.forms.osGeneral),
  // TODO: cuando el usuario indique la URL real para "Solicitud de Registro
  //       Términos" y "Calificar Orden de Servicio", reemplazar el '#'.
  ext('Solicitud de Registro Términos', '#'),
  ext('Calificar Orden de Servicio', '#'),
];

// ────────────────────────────────────────────────────────────────────────
// VISOR DE TOURS (CtaStack del hero 3-col)
// ────────────────────────────────────────────────────────────────────────

/** Visor de tours · enlaces (vs cards de ModuleCard) en el hero. */
export const VISOR_TOURS_CTAS: readonly Cta[] = [
  ext('V. Órdenes de Servicio General', LINKS.sheets.ordenesGeneral),
  ext(
    'V. Tour Asignación Tel y General 2024',
    LINKS.sheets.asignacionTelGeneral2024,
  ),
  ext('Tour Gabriela 1', LINKS.gabriela.tablero),
  ext('Tour Dependencia', LINKS.gabriela.tableroDependencias),
];

/** Visor de tours · líderes (incluye Salas de Video Conferencia). */
export const VISOR_TOURS_LIDERES_CTAS: readonly Cta[] = [
  ...VISOR_TOURS_CTAS,
  ext('Salas de Video Conferencia', LINKS.external.salasVideoConferencia),
];

// ────────────────────────────────────────────────────────────────────────
// PASO A PASO · GESTIÓN DE ÓRDENES
// ────────────────────────────────────────────────────────────────────────

/**
 * Pasos comunes de "Gestión de órdenes asignadas" — usado en modulo-juridica.
 * Los líderes (modulo-lideres-juridica) extienden esta lista con un paso 6
 * extra ("Formulario Calificar Orden"). Ver PASO_A_PASO_ORDENES_LIDERES.
 */
export const PASO_A_PASO_ORDENES: readonly WorkflowStep[] = [
  ext('Gabriela Gestión de Órdenes', LINKS.gabriela.ordenesDelFuncionario),
  ext('Ingreso Archivo Digital Órdenes', LINKS.legacy.servidorArchivos),
  ext('Ingreso WhatsApp Web', LINKS.external.whatsappWeb),
  ext('Archivo Digital Documentación', LINKS.legacy.servidorArchivos),
  ext('Orden Avalada · Envío Correo', LINKS.mail.composeU1),
];

/** Paso a paso para líderes: añade "Formulario Calificar Orden" al final. */
export const PASO_A_PASO_ORDENES_LIDERES: readonly WorkflowStep[] = [
  ...PASO_A_PASO_ORDENES,
  // TODO: completar URL real cuando el usuario la provea.
  { label: 'Formulario Calificar Orden', href: '#', external: true },
];
