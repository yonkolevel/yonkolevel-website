import Image from 'next/image';
import { HEADING, LABEL } from '@/lib/typography';

const sizes = [
  { label: 'iPhone · 1179 × 2556', suffix: '1179x2556_iPhone-15-16' },
  { label: 'Android · 1080 × 2400', suffix: '1080x2400_Android-FHD' },
  { label: 'Tablet · 2048 × 2732', suffix: '2048x2732_iPad-Pro-12-9' },
  { label: 'Laptop · 2560 × 1600', suffix: '2560x1600_WQXGA' },
  { label: 'Desktop · 1920 × 1080', suffix: '1920x1080_Full-HD' },
  { label: 'Desktop · 2560 × 1440', suffix: '2560x1440_QHD' },
  { label: 'Desktop · 3840 × 2160', suffix: '3840x2160_4K-UHD' },
];

const wallpapers = [
  { name: 'My First Beat', folder: 'my-first-beat', prefix: 'Midicircuit', coverAlt: 'My First Beat wallpaper on a desktop display' },
  { name: 'Magic Hand', folder: 'magic-hand', prefix: 'Midicircuit_MagicHand', coverAlt: 'Magic Hand wallpaper on a desktop display' },
];

export default function WallpaperSection() {
  return (
    <section id='wallpapers' className='mb-16 scroll-mt-24 md:mb-24'>
      <div className='mb-10 md:mb-12'>
        <h2 className={`${HEADING} text-white`}>Wallpapers</h2>
        <p className='mt-3 max-w-2xl text-white/70'>
          A little piece of Midicircuit legacy, turned into wallpapers. We took the original Circuits cover art by Délcio Baptista and made it available to download for free.
        </p>
      </div>
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
        {wallpapers.map(({ name, folder, prefix, coverAlt }) => (
          <article key={folder} className='overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]'>
            <div className='relative aspect-video overflow-hidden bg-white/5'>
              <Image
                src={`/shop/wallpapers/${folder}/display-cover.jpg`}
                alt={coverAlt}
                fill
                sizes='(max-width: 1024px) 100vw, 50vw'
                className='object-cover'
              />
            </div>
            <div className='p-6'>
              <p className={`${LABEL} mb-2 text-[#FCC552]`}>Free download</p>
              <h3 className='text-xl font-semibold text-white'>{name}</h3>
              <p className='mt-2 text-sm text-white/60'>Choose a size for your device:</p>
              <ul className='mt-4 grid gap-2 sm:grid-cols-2'>
                {sizes.map(({ label, suffix }) => (
                  <li key={suffix}>
                    <a
                      href={`/shop/wallpapers/${folder}/${prefix}_${suffix}.png`}
                      download
                      className='inline-block rounded text-sm text-white/80 underline decoration-white/30 underline-offset-4 hover:text-[#FCC552] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FCC552]'
                    >
                      {label} ↓
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
