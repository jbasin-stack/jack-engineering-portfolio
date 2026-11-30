import type { NavItem } from '../types/data';

export const navItems: NavItem[] = [
  {
    label: 'Background',
    href: '#about',
    children: [
      {
        label: 'Expertise',
        href: '#expertise',
      },
      {
        label: 'Timeline',
        href: '#timeline',
      },
      {
        label: 'Off the clock',
        href: '#off-the-clock',
      },
    ],
  },
  {
    label: 'Projects',
    href: '#projects',
  },
  {
    label: 'Papers',
    href: '#papers',
  },
  {
    label: 'Contact',
    href: '#contact',
  },
];
