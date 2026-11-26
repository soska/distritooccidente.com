import { churches } from './churches';
import { leadership } from './leadership';

export interface NavItem {
  label: string;
  href: string;
}

/**
 * Menú principal. Liderazgo e Iglesias solo aparecen cuando ya tienen datos,
 * para no enlazar a páginas a medio llenar.
 */
export const navigation: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Quiénes somos', href: '/quienes-somos/' },
  { label: 'Lo que creemos', href: '/lo-que-creemos/' },
  ...(leadership.groups.length > 0 ? [{ label: 'Liderazgo', href: '/liderazgo/' }] : []),
  ...(churches.length > 0 ? [{ label: 'Iglesias', href: '/iglesias/' }] : []),
  { label: 'Contacto', href: '/contacto/' },
];
