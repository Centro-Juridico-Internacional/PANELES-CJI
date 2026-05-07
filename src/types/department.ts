export type DepartmentAccent =
  | 'emerald'
  | 'blue'
  | 'amber'
  | 'indigo'
  | 'rose'
  | 'violet'
  | 'slate'
  | 'pink';

export type DepartmentAccess = 'allowlist';

export type DepartmentStatus = 'active' | 'under_construction';

export interface Submodule {
  slug: string;
  name: string;
  description?: string;
}

export interface Department {
  slug: string;
  name: string;
  description: string;
  accent: DepartmentAccent;
  status?: DepartmentStatus;
  access?: DepartmentAccess;
  submodules?: Submodule[];
}
