import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/Container';
import { HEADING, TITLE } from '@/lib/typography';

export const metadata: Metadata = {
  title: 'Support | Yonko Level',
  description: 'Get help with Yonko Level apps and find product information and press resources.',
};

const apps = [
  { name: 'Invisible Camera', slug: 'invisible-camera', links: { 'App details': '', Privacy: '/privacy-policy' } },
  { name: 'Midicircuit', slug: 'midicircuit', links: { 'App details': '', 'Press kit': '/press', Privacy: '/privacy-policy' } },
  { name: 'MIDI Scout', slug: 'midi-scout', links: { 'Mac download': '' } },
  { name: 'Push Play', slug: 'pushplay', links: { Support: '/support', Privacy: '/privacy-policy' } },
];

const linkStyle = 'inline-flex min-h-11 items-center text-orange underline underline-offset-4 hover:text-white';

export default function SupportPage() {
  return (
    <Container>
      <div className='mx-auto max-w-4xl py-12 text-white md:py-16'>
        <h1 className={TITLE}>Support</h1>
        <div className='mt-6 flex flex-wrap gap-x-6'>
          <a href='mailto:team@yonkolevel.com' className={linkStyle}>team@yonkolevel.com</a>
          <a href='https://discord.gg/nnkdbC8R' target='_blank' rel='noopener noreferrer' className={linkStyle}>
            Ask the community on Discord
          </a>
        </div>
        <h2 className={`${HEADING} mt-10 mb-3`}>Apps</h2>
        <ul className='divide-y divide-white/15'>
          {apps.map(({ name, slug, links }) => (
            <li key={slug} className='flex flex-col py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3'>
              <h3 className='text-lg font-semibold'>{name}</h3>
              <div className='flex flex-wrap gap-x-5'>
                {Object.entries(links).map(([label, path]) => (
                  <Link key={label} href={`/products/${slug}${path}`} className={linkStyle}>
                    {label}<span className='sr-only'> for {name}</span>
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
