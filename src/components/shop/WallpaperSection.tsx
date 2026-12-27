import Image from 'next/image';
import { HEADING } from '@/lib/typography';

const sizes = [
  { label: 'iPhone 1179 × 2556', suffix: '1179x2556_iPhone-15-16' },
  { label: 'Android 1080 × 2400', suffix: '1080x2400_Android-FHD' },
  { label: 'Tablet 2048 × 2732', suffix: '2048x2732_iPad-Pro-12-9' },
  { label: 'Laptop 2560 × 1600', suffix: '2560x1600_WQXGA' },
  { label: 'Desktop 1920 × 1080', suffix: '1920x1080_Full-HD' },
  { label: 'Desktop 2560 × 1440', suffix: '2560x1440_QHD' },
  { label: 'Desktop 3840 × 2160', suffix: '3840x2160_4K-UHD' },
];

const wallpapers = [
  { name: 'My First Beat', folder: 'my-first-beat', prefix: 'Midicircuit' },
  { name: 'Magic Hand', folder: 'magic-hand', prefix: 'Midicircuit_MagicHand' },
];

export default function WallpaperSection() {
  return (
    <section id='wallpapers' className='scroll-mt-8'>
      <div className='mb-6'>
        <h2 className={`${HEADING} text-white`}>Free wallpapers</h2>
        <p className='mt-3 max-w-2xl text-white/70'>
          Download Délcio Baptista’s original Midicircuit cover art for your device.
        </p>
      </div>
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
        {wallpapers.map(({ name, folder, prefix }) => (
          <article key={folder} className='overflow-hidden rounded-lg bg-white/5'>
            <div className='relative aspect-video overflow-hidden bg-white/5'>
              <Image
                src={`/shop/wallpapers/${folder}/${prefix}_1920x1080_Full-HD.png`}
                alt={`${name} Circuits cover art by Délcio Baptista`}
                fill
                sizes='(max-width: 1024px) 100vw, 50vw'
                className='object-cover'
              />
            </div>
            <div className='p-6'>
              <h3 className='text-xl font-semibold text-white'>{name}</h3>
              <ul className='mt-4 grid gap-2 sm:grid-cols-2'>
                {sizes.map(({ label, suffix }) => (
                  <li key={suffix}>
                    <a
                      href={`/shop/wallpapers/${folder}/${prefix}_${suffix}.png`}
                      download
                      className='inline-flex min-h-11 items-center rounded text-sm tabular-nums text-white/80 underline decoration-white/30 underline-offset-4 hover:text-[#FCC552] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FCC552]'
                    >
                      <span className='sr-only'>Download {name} for </span>{label}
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
