import Link from 'next/link';
import { NAV } from '@/lib/typography';
import styles from './navlink.module.css';

export const primaryLinks = [
  { href: '/products/invisible-camera', label: 'INVISIBLE CAMERA' },
  { href: '/products/midicircuit', label: 'MIDICIRCUIT' },
  { href: '/studio', label: 'STUDIO' },
  { href: '/shop', label: 'SHOP' },
  { href: '/blog', label: 'BLOG' },
];

type NavLinkProps = React.ComponentProps<typeof Link> & { active: boolean };

export default function NavLink({ active, className = '', ...props }: NavLinkProps) {
  return (
    <Link
      {...props}
      className={`${styles.navLink} ${NAV} ${className}`}
      aria-current={active ? 'page' : undefined}
    />
  );
}
