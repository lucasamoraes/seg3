import { LucideIcon } from 'lucide-react';

export interface InsuranceProduct {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  category: 'individual' | 'business';
  popular?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  subItems?: { label: string; href: string }[];
}

export enum ThemeColors {
  DARK_BLUE = 'bg-seg-dark',
  TEAL = 'bg-seg-light',
  LIME = 'text-seg-lime'
}