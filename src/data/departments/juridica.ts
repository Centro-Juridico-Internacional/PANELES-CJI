import type { Department } from '@/types/department';

export const juridica: Department = {
  slug: 'juridica',
  name: 'Jurídica',
  description: 'Procesos jurídicos y soporte legal.',
  accent: 'indigo',
  status: 'active',
  staffPhoto: '/staff/juridica.webp',
  submodules: [
    {
      slug: 'modulo-juridica',
      name: 'Módulo Jurídica',
      image: '/assets/images/juridica/home-card-juridica.webp',
    },
    {
      slug: 'modulo-lideres-juridica',
      name: 'Módulo de Líderes Jurídica',
      image: '/assets/images/juridica/home-card-lideres.webp',
    },
    {
      slug: 'modulo-auditoria',
      name: 'Módulo Auditoría',
      image: '/assets/images/juridica/home-card-auditoria.webp',
    },
    {
      slug: 'modulo-sg-sst',
      name: 'Módulo de SG-SST',
      image: '/assets/images/juridica/home-card-sg-sst.webp',
    },
  ],
};
