import Container from './Container';
import PixelDisplacementGrid from './PixelDisplacementGrid';
import { BODY, GAP_HEADING, HEADING, SECTION_Y } from '@/lib/typography';

interface ProductContentSectionProps {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  backgroundColor?: string;
  textColor?: string;
  imageClassName?: string;
  reverse?: boolean;
}

const pixels = [
  { row: 0, col: 0, displaceX: -1, displaceY: -1 },
  { row: 1, col: 1, displaceX: -2, displaceY: 0 },
  { row: 0, col: 2, displaceX: -1, displaceY: -1 },
  { row: 11, col: 13, displaceX: 2, displaceY: 1 },
  { row: 12, col: 12, displaceX: 1, displaceY: 2 },
];

export default function ProductContentSection({
  title, description, image, imageAlt, backgroundColor = '#F8FAFC',
  textColor = 'text-black', imageClassName = '', reverse = false,
}: ProductContentSectionProps) {
  return (
    <section className='relative overflow-x-clip' style={{ backgroundColor }}>
      <PixelDisplacementGrid
        backgroundColor={backgroundColor}
        holeColor='white'
        displacedPixelColor={backgroundColor}
        pixelSize={40}
        displacements={pixels}
        animationDelay={0.3}
        animationDuration={0.5}
        className='z-0'
      />
      <Container>
        <div className={`relative z-30 grid items-center gap-6 lg:grid-cols-2 lg:gap-16 ${SECTION_Y} ${textColor}`}>
          <div>
            <h2 className={HEADING}>{title}</h2>
            <p className={`${GAP_HEADING} ${BODY}`}>{description}</p>
          </div>
          <img
            src={image}
            alt={imageAlt}
            className={`mx-auto h-auto max-h-[400px] max-w-full object-contain lg:max-h-[500px] ${reverse ? 'lg:order-first' : ''} ${imageClassName}`}
          />
        </div>
      </Container>
    </section>
  );
}
