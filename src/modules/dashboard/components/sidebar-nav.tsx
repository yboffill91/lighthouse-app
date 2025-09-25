import { Gauge } from 'lucide-react';
import { SidevarNavItem } from '@/modules/dashboard/models/sidebar-nav-types';

export const navMain: SidevarNavItem[] = [
  {
    title: 'SEO Audit',
    url: '/',
    icon: Gauge,
    items: [
      {
        title: 'New SEO Report',
        url: '/',
      },
    ],
  },
];
