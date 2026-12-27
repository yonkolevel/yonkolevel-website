import Image from 'next/image';
import Container from '@/components/Container';
import ProductImageSection from '@/components/ProductImageSection';
import { TITLE } from '@/lib/typography';

export default function MidiScoutPage() {
  return (
    <>
      <section className='bg-black py-12 text-center text-white md:py-16'>
        <Container>
          <Image src='/products/midi-scout/icon.png' alt='' width={120} height={120} className='mx-auto mb-4' />
          <h1 className={TITLE}>MIDI Scout</h1>
          <p className='mt-3 text-lg text-white/80'>Inspect and debug MIDI events on your Mac.</p>
          <a
            download
            href='/midi-scout/downloads/midiscout.zip'
            className='btn mt-6 rounded-full border-none bg-orange px-7 font-pixel text-black hover:bg-originalYellow'
          >
            Download for macOS
          </a>
        </Container>
      </section>
      <ProductImageSection
        image='/products/midi-scout/promo-graphic.png'
        imageAlt='MIDI Scout event monitor and MIDI message details'
      />
    </>
  );
}
