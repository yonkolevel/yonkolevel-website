'use client';
import { usePathname } from 'next/navigation';
import Container from './Container';
import NavLink, { primaryLinks } from './NavLink/NavLink';

const links = [
  ...primaryLinks,
  { href: '/support', label: 'SUPPORT' },
  { href: '/newsletter/preview', label: 'NEWSLETTER' },
];

export default function Footer() {
  const pathname = usePathname();
  return (
    <footer className='border-t border-white/10 bg-black'>
      <Container>
        <div className='flex flex-col items-center justify-between gap-3 py-6 xl:flex-row'>
          <nav aria-label='Footer' className='flex flex-wrap justify-center gap-x-6'>
            {links.map(({ href, label }) => (
              <NavLink key={href} href={href} active={pathname === href}>
                {label}
              </NavLink>
            ))}
          </nav>
          <p className='text-sm text-white/70'>© {new Date().getFullYear()} Yonko Level Ltd.</p>
        </div>
      </Container>
    </footer>
  );
}
