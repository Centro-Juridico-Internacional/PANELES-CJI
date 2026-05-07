export interface QuickLink {
  label: string;
  href: string;
  variant?: 'default' | 'featured';
}

export const QUICK_LINKS: readonly QuickLink[] = [
  { label: 'Portafolio', href: '#' },
  { label: 'Página Comercial', href: '#' },
  { label: 'Página Seminarios', href: '#' },
  { label: 'Noticias Jurídicas', href: '#' },
  { label: 'Revista', href: '#' },
  { label: 'Podcast', href: '#', variant: 'featured' },
];
