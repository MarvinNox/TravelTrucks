import {
  Coffee,
  Grid3x3,
  LayoutGrid,
  LayoutPanelLeft,
  Cog,
  Monitor,
  ShowerHead,
  Wind,
} from 'lucide-react';

export const iconMap = {
  ac: Wind,
  automatic: Cog,
  kitchen: Coffee,
  tv: Monitor,
  bathroom: ShowerHead,
  van: LayoutPanelLeft,
  full: LayoutGrid,
  alcove: Grid3x3,
} as const;
