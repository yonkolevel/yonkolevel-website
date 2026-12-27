import Container from './Container';
import PixelDisplacementGrid from './PixelDisplacementGrid';

interface HeroWithPixelsProps {
  title: string;
  subtitle: string;
  backgroundColor: string;
  pixelColor: string;
  holeColor: string;
}

const pixels = [
  { row: 0, col: 0, displaceX: 2, displaceY: -1 },
  { row: 1, col: 1, displaceX: 2, displaceY: 1 },
  { row: 2, col: 0, displaceX: 1, displaceY: 2 },
  { row: 11, col: 0, displaceX: -1, displaceY: 2 },
  { row: 11, col: 2, displaceX: 2, displaceY: 2 },
];

export default function HeroWithPixels({ title, subtitle, backgroundColor, pixelColor, holeColor }: HeroWithPixelsProps) {
  const [first, ...rest] = title.split(' ');
  return (
    <section className='hero-section relative overflow-hidden py-16 text-center text-white'>
      <div className='absolute inset-0 hidden md:block'>
        <PixelDisplacementGrid
          backgroundColor={backgroundColor}
          holeColor={holeColor}
          displacedPixelColor={pixelColor}
          pixelSize={40}
          displacements={pixels}
          animationDelay={0.15}
          animationDuration={0.5}
        />
      </div>
      <img className='hero-image absolute' src='/images/mercury-diagram.svg' alt='' />
      <Container>
        <div className='relative z-30'>
          <h1 className='font-pixel text-5xl uppercase leading-[0.95] md:text-8xl lg:text-9xl'>
            {first} <span className='block' style={{ color: pixelColor }}>{rest.join(' ')}</span>
          </h1>
          <p className='mt-6 text-lg md:text-xl'>{subtitle}</p>
          <p lang='ja' className='mt-3 text-sm tracking-wider text-white/70'>ヨンコ・レベル</p>
        </div>
      </Container>
    </section>
  );
}
