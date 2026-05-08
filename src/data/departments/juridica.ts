import type { Department } from "@/types/department";

export const juridica: Department = {
  slug: "juridica",
  name: "Jurídica",
  description: "Procesos jurídicos y soporte legal.",
  accent: "indigo",
  status: "active",
  staffPhoto: "/staff/juridica.jpg",
  submodules: [
    { slug: "modulo-juridica", name: "Módulo Jurídica" },
    { slug: "modulo-lideres-juridica", name: "Módulo de Líderes Jurídica" },
    { slug: "modulo-auditoria", name: "Módulo Auditoría" },
    { slug: "modulo-sg-sst", name: "Módulo de SG-SST" },
  ],
};
