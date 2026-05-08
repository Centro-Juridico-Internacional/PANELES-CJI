export interface QuickLink {
  label: string;
  href: string;
  variant?: 'default' | 'featured';
}

export const QUICK_LINKS: readonly QuickLink[] = [
  {
    label: 'Portafolio',
    href: 'https://centrojuridicointernacional.co/portafolio/',
  },
  {
    label: 'Página Comercial',
    href: 'https://centrojuridicointernacional.co/portafolio/',
  },
  {
    label: 'Página Seminarios',
    href: 'https://seminariojuridico.com/',
  },
  {
    label: 'Noticias Jurídicas',
    href: 'https://www.accolombianlawyers.com/noticia',
  },
  {
    label: 'Revista',
    href: 'https://www.accolombianlawyers.com/revistas',
  },
  {
    label: 'Podcast',
    href: 'https://open.spotify.com/show/7jMse37mioLtR0MTZKU2i7',
    variant: 'featured',
  },
];
