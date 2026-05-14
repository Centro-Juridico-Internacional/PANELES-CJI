/**
 * URLs externas centralizadas — agrupadas por sistema/herramienta.
 *
 * Si un enlace cambia (Drive se muda, Gabriela cambia de host, etc.) se
 * actualiza UN solo sitio y se propaga a todas las páginas que lo usan.
 *
 * NORMALIZACIÓN: las URLs heredadas de Google Sites venían envueltas en
 * `https://www.google.com/url?q=<encoded>&sa=D&sntz=1&usg=...` (redirector
 * de Google con tracking). Aquí se guardan las URLs directas — un hop menos
 * y sin tracking de terceros.
 */
export const LINKS = {
  /** Sistema interno Gabriela (gestión jurídica). */
  gabriela: {
    login:
      'https://gabriela.centrojuridicointernacional.co:41270/juridico/app/frmLogueo.aspx',
    calificar:
      'https://gabriela.centrojuridicointernacional.co:41270/juridico/app/frmCalificarOrden.aspx',
    tablero:
      'https://gabriela.centrojuridicointernacional.co:41270/juridico/app/frmTablero.aspx',
    tableroDependencias:
      'https://gabriela.centrojuridicointernacional.co:41270/juridico/app/frmTableroDependencias.aspx',
    ordenesDelFuncionario:
      'https://gabriela.centrojuridicointernacional.co:41270/juridico/app/frmOrdenesDelFuncionario.aspx',
  },

  /** Google Sheets compartidos (varios visores/tours). */
  sheets: {
    /** Tablero de turno calidad día. */
    asignacionTurnoCalidadDia: {
      embed:
        'https://docs.google.com/spreadsheets/d/1mm0l8Kwu9YycT1bin6CRo4w3ZURzgEwVYJwPcZb_zpk/htmlembed?authuser=0&gid=0',
      edit: 'https://docs.google.com/spreadsheets/d/1mm0l8Kwu9YycT1bin6CRo4w3ZURzgEwVYJwPcZb_zpk/edit',
    },
    /** Visor de órdenes de servicio (V.Órdenes). */
    ordenesGeneral:
      'https://docs.google.com/spreadsheets/d/15Ne2044FdNjXVcI1o2S0ew_RKGm7PE2f40c407qtET0/edit?usp=sharing',
    /** V. Órdenes con foco en gid específico. */
    ordenesGeneralFundamentar:
      'https://docs.google.com/spreadsheets/d/15Ne2044FdNjXVcI1o2S0ew_RKGm7PE2f40c407qtET0/edit#gid=715627347',
    /** V. Tour Asignación Tel y General 2024. */
    asignacionTelGeneral2024:
      'https://docs.google.com/spreadsheets/d/1smtvAjhgSWoMkW7B_YgFbVtJcGNB5inKhTrrv9pLmZM/edit?usp=sharing',
    /** Tour Semanal. */
    tourSemanal:
      'https://docs.google.com/spreadsheets/d/1DKMDF8-MCS0nbc87mFsCYbWiZxHO-S82pRxroSjEuXo/edit?gid=660711345#gid=660711345',
    /** Tour Semanal Supervisor (SUP). */
    tourSemanalSup:
      'https://docs.google.com/spreadsheets/d/1SXiC8zPJG1eXZGI5iuAm02qsEt6nwR0mpM1oiv1NENU/edit?usp=sharing',
    /** Visor telefónicas + asignación general (con gids para distintos sub-tableros). */
    telefonicas: {
      base: 'https://docs.google.com/spreadsheets/d/1TCUgBls3MmDukWaI46N9_tg5QJost78JeI21pJAaX80',
      consulteTelefonica:
        'https://docs.google.com/spreadsheets/d/1TCUgBls3MmDukWaI46N9_tg5QJost78JeI21pJAaX80/edit#gid=1284270641',
      consulteActivas:
        'https://docs.google.com/spreadsheets/d/1TCUgBls3MmDukWaI46N9_tg5QJost78JeI21pJAaX80/edit#gid=766174791',
    },
    /** Visor de enviadas (proceso calidad). */
    visorEnviadas:
      'https://docs.google.com/spreadsheets/d/1Ev_cVTJo4m7W5QRrPENbICDHTGZZwNh7gOYCCYEOTWo/edit?usp=sharing',
    /** Hoja "Enviadas día" para registrar procesamiento. */
    enviadasDia:
      'https://docs.google.com/spreadsheets/d/1W2SrR_o3QU5FmFz65y8yfjllBmVKCU6THRX9lpiyEAg/edit#gid=1254816568',
    /** Activación / desactivación de funcionarios. */
    activacionFuncionarios:
      'https://docs.google.com/spreadsheets/d/1W2SrR_o3QU5FmFz65y8yfjllBmVKCU6THRX9lpiyEAg/edit#gid=1941267051',
    /** Import de calificadas (embed + edit para "Extractos detallados"). */
    importCalificadas: {
      embed:
        'https://docs.google.com/spreadsheets/u/0/d/1WzAc6C_8mhhWEftCHrkHH0MatQBgLBGQSstqwXQL_dY/htmlembed',
      extractos:
        'https://docs.google.com/spreadsheets/d/1WzAc6C_8mhhWEftCHrkHH0MatQBgLBGQSstqwXQL_dY/edit?gid=58772324#gid=58772324',
    },
    /** V. Tour Asignación Tel y General (con gid 1697630647). */
    asignacionTelGeneral2024TabTel:
      'https://docs.google.com/spreadsheets/d/1smtvAjhgSWoMkW7B_YgFbVtJcGNB5inKhTrrv9pLmZM/edit?gid=1697630647#gid=1697630647',
    /** Radicación prejurídico. */
    radicacionPrejuridico:
      'https://docs.google.com/spreadsheets/d/1dXGa-S9RQF-tIi65N9fre2rQ-CFLFpoM/edit?pli=1&gid=1046762773#gid=1046762773',
    /** Solicitud funcionario en términos · Registro (embed). */
    registroTerminos:
      'https://docs.google.com/spreadsheets/u/0/d/151EnbgTJDrr3lq5nSFSIezORgFzO9wkNVDeAe5VgNcM/htmlembed?gid=843211228',
    /** Resumen gestión (sheet específico). */
    resumenGestion:
      'https://docs.google.com/spreadsheets/d/1aJMOeiUa-DL2UVYF04JeRCbayPGXirluHh_VRH-StiQ/edit#gid=1553481827',
    /** Liquidador de créditos al día (copia descargable). */
    liquidadorCreditos:
      'https://docs.google.com/spreadsheets/d/17ZA87hNB4T_xgvE9NXuXQlfVMm45xVil/copy',
    /** V.Tour Recuperación 2024 (embed). */
    tourRecuperacion2024:
      'https://docs.google.com/spreadsheets/d/1QZZZdy3monpd7do139V6fAA9QtDET2lc_alGr-bGenk/htmlembed?authuser=0',
  },

  /** Google Forms (formularios operativos). */
  forms: {
    osTelefonicas:
      'https://docs.google.com/forms/d/e/1FAIpQLSeeskVkaYnfbqgIIyyhoVM0KSqHGCgGNIB92d_CLcivDGE21g/viewform',
    osGeneral:
      'https://docs.google.com/forms/d/e/1FAIpQLSc6qviX2I0D1HtUuZr30u5OIJeEyMqp5JCm6L-DtgwiNTn9xQ/viewform',
    crearOrdenServicio:
      'https://docs.google.com/forms/u/0/d/e/1FAIpQLScAxUG_hWOOKCdAvFuDcnzSj2QjcNVRjf-9huXSngTnExtIwA/formResponse?pli=1',
    funcionarioEnTerminos:
      'https://docs.google.com/forms/u/1/d/e/1FAIpQLScDe1wxEYOotqMMtMCj41CqZIq-WpW9dwWeLA_6D1-IUBZRyQ/formResponse',
    reporteEnvioOrdenes:
      'https://docs.google.com/forms/d/e/1FAIpQLSc9-IuLic8_u6zuw85rCLkB0u5QyvARZW5oO2H9KNodSCp6bQ/viewform',
    procesamientoFinalOrdenes:
      'https://docs.google.com/forms/d/e/1FAIpQLScSJBO93nFlqqahXokB7R8qAM_56HgKPhEmfjyWSJgWNsC4eg/formResponse?pli=1',
    grabacionCapsulas:
      'https://docs.google.com/forms/d/e/1FAIpQLSc4IYiM9a0sV9qYELpApT8iuoYvB5_yXfaec0YE8nDG-J-RVA/viewform',
    transaccionesPendientes:
      'https://docs.google.com/forms/d/e/1FAIpQLSdqXr5uWRgCn3YaP8cR3qpWKO7_WvwDUSf8GlM-Msp4ME869g/viewform',
    /** Funcionario en términos · viewform (variante de visualización). */
    funcionarioEnTerminosViewform:
      'https://docs.google.com/forms/d/e/1FAIpQLScDe1wxEYOotqMMtMCj41CqZIq-WpW9dwWeLA_6D1-IUBZRyQ/viewform',
    /** Reporte de rojos · Gabriela (formulario). */
    reporteRojosGabriela:
      'https://docs.google.com/forms/d/e/1FAIpQLScDbMA4kEiUiWU-HcJaKPtAHHV1zCmisOlkO0aqkLuVUH-Ukw/viewform',
    /** Calificar Órdenes (exclusivo líder) · Recuperación. */
    calificarOrdenes:
      'https://docs.google.com/forms/d/e/1FAIpQLSchCvVZFiJkipypVm-BykBQDslrPpMApVpPhpW5V6-vML61bg/viewform',
  },

  /** Documentos / archivos individuales en Drive. */
  drive: {
    /** Documentación archivo en carpeta digital (PDF compartido). */
    archivoDocumentacion:
      'https://drive.google.com/file/d/1NO2CM9wUwxb0zfulm-6y0Rbt0K1wkqxf/view?usp=sharing',
    /** Expedientes carpeta principal (cuenta u/1). */
    expedientes:
      'https://drive.google.com/drive/u/1/folders/1gHsbZxdZ-K5dEIZpFu0vQB357TaTyKLk',
    /** Misma carpeta que `expedientes`, en cuenta u/0 (recuperacion). */
    expedientesU0:
      'https://drive.google.com/drive/u/0/folders/1gHsbZxdZ-K5dEIZpFu0vQB357TaTyKLk?pli=1',
    /** Liquidador de pagos · archivo PDF descargable. */
    liquidadorPagos:
      'https://drive.google.com/file/d/17t5Y-zsGmsqgxT0oumQxWTe6SAjBKX4x/view',
  },

  /** Apps web del centro (publicación pública). */
  cji: {
    crearOrden: 'https://centrojuridicointernacional.co/crear/',
    buscarOrden: 'https://centrojuridicointernacional.co/busqueda/',
    crearExpediente: 'https://centrojuridicointernacional.co/crearexpe/',
    portafolio: 'https://centrojuridicointernacional.co/portafolio/',
    /** Cartera · detalle de cliente (FREDERIC K). Nota: dominio .com, no .co. */
    cartera:
      'https://www.centrojuridicointernacional.com/cjicartera/home.php?id=2067&p=modules/crm/view/detailCustomer.php',
    /** Tour de gestión Frederick (cjicartera). */
    cjicarteraTour:
      'https://centrojuridicointernacional.com/cjicartera/modules/tour/front/index.php',
  },

  /** Sistema de gestión documental Alfresco. */
  alfresco:
    'https://gd.centrojuridicointernacional.co/alfresco/service/cjidf/misdocumentos/',
  /** Variante de Alfresco con sesión CJINEGOCIOS (usada en panel Recuperación). */
  alfrescoCjinegocios:
    'https://gd.centrojuridicointernacional.co/alfresco/service/off/?us=CJINEGOCIOS&url=https://gd.centrojuridicointernacional.co/alfresco/service/cjidf/consulta/',

  /** Gmail (compose / inbox según usuario). */
  mail: {
    inbox0: 'https://mail.google.com/mail/u/0/#inbox',
    inbox1: 'https://mail.google.com/mail/u/1/#inbox',
    composeU1: 'https://mail.google.com/mail/u/1/?pli=1#inbox?compose=new',
  },

  /** Recursos externos generales. */
  external: {
    whatsappWeb: 'https://web.whatsapp.com/',
    salasVideoConferencia: 'https://zonadeservicioscji.com/funcionarios/',
  },

  /** Hosts internos del LAN del CJI (no enrutables fuera de la red). */
  legacy: {
    /** Servidor local de archivos (\\192.168.1.10). */
    servidorArchivos: 'http://192.168.1.10',
  },
} as const;
