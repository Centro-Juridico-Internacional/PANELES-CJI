import type { DepartmentAccent } from '@/types/department';

export interface AccentClasses {
  badge: string;
  ring: string;
  text: string;
  gradient: string;
}

export const ACCENT_CLASSES: Record<DepartmentAccent, AccentClasses> = {
  emerald: {
    badge: 'bg-emerald-100 text-emerald-800',
    ring: 'ring-emerald-200',
    text: 'text-emerald-700',
    gradient: 'from-emerald-500 to-emerald-700',
  },
  blue: {
    badge: 'bg-blue-100 text-blue-800',
    ring: 'ring-blue-200',
    text: 'text-blue-700',
    gradient: 'from-blue-500 to-blue-700',
  },
  amber: {
    badge: 'bg-amber-100 text-amber-800',
    ring: 'ring-amber-200',
    text: 'text-amber-700',
    gradient: 'from-amber-500 to-amber-700',
  },
  indigo: {
    badge: 'bg-indigo-100 text-indigo-800',
    ring: 'ring-indigo-200',
    text: 'text-indigo-700',
    gradient: 'from-indigo-500 to-indigo-700',
  },
  rose: {
    badge: 'bg-rose-100 text-rose-800',
    ring: 'ring-rose-200',
    text: 'text-rose-700',
    gradient: 'from-rose-500 to-rose-700',
  },
  violet: {
    badge: 'bg-violet-100 text-violet-800',
    ring: 'ring-violet-200',
    text: 'text-violet-700',
    gradient: 'from-violet-500 to-violet-700',
  },
  slate: {
    badge: 'bg-slate-200 text-slate-800',
    ring: 'ring-slate-300',
    text: 'text-slate-700',
    gradient: 'from-slate-700 to-slate-900',
  },
  pink: {
    badge: 'bg-pink-100 text-pink-800',
    ring: 'ring-pink-200',
    text: 'text-pink-700',
    gradient: 'from-pink-500 to-pink-700',
  },
};
