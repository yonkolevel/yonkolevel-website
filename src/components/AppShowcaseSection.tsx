'use client';
import Container from './Container';
import { useEffect, useRef, useState } from 'react';
import PixelDisplacementGrid from './PixelDisplacementGrid';
import Link from 'next/link';
import { BODY, GAP_BLOCKS, GAP_HEADING, HEADING, LABEL, SECTION_Y } from '@/lib/typography';

const PIXEL_SIZE = 40;

interface AppShowcaseSectionProps {
  appName: string;
  appDescription: string;
  appScreenshot?: string;
  appScreenshotAlt?: string;
  imageLayout?: 'portrait' | 'landscape';
  videoSource?: string;
  mediaType: 'image' | 'video';
  learnMoreLink: string;
  learnMoreLabel?: string;
  learnMoreIcon?: string;
  textColor?: 'text-white' | 'text-black';
  backgroundColorGrid?: string;
  sectionBackgroundColor?: string;
  backgroundImage?: string;
  reversed?: boolean;
  pixelDisplacements?: Array<{
    row: number;
    col: number;
    displaceX: number;
    displaceY: number;
  }>;
  contentSafeZones?: Array<{
    startRow: number;
    endRow: number;
    startCol: number;
    endCol: number;
  }>;
}

const AppShowcaseSection: React.FC<AppShowcaseSectionProps> = ({
  appName,
  appDescription,
  appScreenshot,
  appScreenshotAlt = appName,
  imageLayout = 'portrait',
  videoSource,
  mediaType,
  learnMoreLink,
  learnMoreLabel = 'Learn more →',
  textColor = 'text-white',
  learnMoreIcon,
  sectionBackgroundColor = '#F8FAFC',
  backgroundColorGrid = '#007AFF',
  backgroundImage,
  reversed = false,
  pixelDisplacements,
  contentSafeZones,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  /**
   * Keep displaced pixels away from the copy as the lines wrap.
   */
  const [copyRows, setCopyRows] = useState<{ top: number; bottom: number } | null>(null);

  useEffect(() => {
    const panel = containerRef.current;
    if (!panel) return;
    const measure = () => {
      const heading = panel.querySelector('h2');
      const last = panel.querySelector('a');
      if (!heading || !last) return;
      const box = panel.getBoundingClientRect();
      const top = heading.getBoundingClientRect().top - box.top;
      const bottom = last.getBoundingClientRect().bottom - box.top;
      setCopyRows(previous =>
        previous && previous.top === top && previous.bottom === bottom
          ? previous
          : { top, bottom });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    panel.querySelectorAll('h2, p, a').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  // Default pixel displacements if none provided
  const defaultPixelDisplacements = [
    { row: 0, col: 1, displaceX: -2, displaceY: 1 }, // Row 0, Col 1: left 2x, down 1x
    { row: 1, col: 0, displaceX: -2, displaceY: 1 }, // Row 1, Col 0: left 2x, down 1x
    { row: 2, col: 2, displaceX: -3, displaceY: -1 }, // Row 2, Col 2: left 3x, up 1x
    { row: 4, col: 1, displaceX: 2, displaceY: -2 }, // Row 4, Col 1: right 2x, up 2x
    { row: 6, col: 0, displaceX: -1, displaceY: 2 }, // Row 6, Col 0: left 1x, down 2x
  ];

  // Default content-safe zones (typical areas where text content appears)
  const defaultContentSafeZones = [
    { startRow: 2, endRow: 4, startCol: 0, endCol: 2 }, // Title area
    { startRow: 5, endRow: 8, startCol: 0, endCol: 3 }, // Description area
    { startRow: 9, endRow: 10, startCol: 0, endCol: 2 }, // Button area
  ];

  // Function to check if a displacement is in a content-safe zone
  const isInSafeZone = (
    displacement: { row: number; col: number },
    safeZones: typeof defaultContentSafeZones
  ) => {
    return safeZones.some(
      (zone) =>
        displacement.row >= zone.startRow &&
        displacement.row <= zone.endRow &&
        displacement.col >= zone.startCol &&
        displacement.col <= zone.endCol
    );
  };

  // Use provided displacements or defaults, then filter out those in safe zones
  const activeDisplacements = pixelDisplacements || defaultPixelDisplacements;
  const activeSafeZones = contentSafeZones || defaultContentSafeZones;

  // Media Content Component (Left Column)
  const renderMedia = () => {
    if (mediaType === 'video') {
      // Video mode: full container video or animated GIF
      return (
        <div className='w-full h-full min-h-screen flex items-center justify-center bg-black'>
          {videoSource?.endsWith('.gif') ? (
            <img
              className='w-full h-full object-cover'
              src={videoSource}
              alt={`${appName} demo`}
            />
          ) : (
            <video
              className='w-full h-full object-cover min-screen min-h-screen'
              autoPlay
              loop
              muted
              playsInline
              onError={(e) => {
                console.error('Video failed to load:', e);
              }}
            >
              <source src={videoSource} type='video/mp4' />
              <source
                src={videoSource?.replace('.mp4', '.webm')}
                type='video/webm'
              />
              Your browser does not support the video tag.
            </video>
          )}
        </div>
      );
    }

    // Image mode: Just show the app screenshot with proper alignment based on reversed prop
    return (
      <div
        className={`flex h-full w-full items-center justify-center ${reversed ? 'lg:justify-end' : 'lg:justify-start'}`}
      >
        {/*
          * Sized by height, not width. The screenshots have slightly different
          * proportions, so a shared width cap left one panel taller than the
          * other and the two sections never matched. Each height is the tallest
          * that keeps the wider screenshot inside its old width. Landscape
          * compositions instead follow their natural aspect ratio.
          */}
        {appScreenshot && (
          <img
            className={imageLayout === 'landscape'
              ? 'h-auto w-full object-contain'
              : 'h-[33rem] w-auto max-w-full object-contain sm:h-[38rem] md:h-[42.5rem] lg:h-[47.5rem]'}
            src={appScreenshot}
            alt={appScreenshotAlt}
          />
        )}
      </div>
    );
  };

  const leftContent = (
    <div className={`relative lg:col-span-7 h-full ${imageLayout === 'landscape' && mediaType === 'image' ? 'min-h-[240px] lg:min-h-[520px]' : 'min-h-[400px] sm:min-h-[500px] lg:min-h-[520px]'}`}>
      {renderMedia()}
    </div>
  );

  // App Content Component (Right Column)
  const appContent = (
    <div className={`relative z-40 flex flex-1 flex-col justify-center p-10 md:p-12 ${textColor}`}>
      <h2 className={HEADING}>
        {appName}
      </h2>

      <p className={`${GAP_HEADING} ${BODY}`}>
        {appDescription}
      </p>

      <Link
        href={learnMoreLink}
        className={`${GAP_HEADING} inline-flex items-center ${learnMoreIcon
          ? 'w-fit max-w-full gap-2.5 rounded-xl bg-white px-3 py-3 text-base font-medium text-gray-950 transition-colors hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none'
          : `${LABEL} w-fit min-h-11 underline underline-offset-4 hover:decoration-2`}`}
      >
        {learnMoreIcon && (
          <img
            src={learnMoreIcon}
            alt=''
            aria-hidden='true'
            width={28}
            height={28}
            className='h-7 w-7 shrink-0'
            loading='lazy'
            decoding='async'
          />
        )}
        {learnMoreLabel}
      </Link>
    </div>
  );

  const rightContent = (
    <div
      ref={containerRef}
      className='app-description-container relative flex min-h-[400px] flex-col sm:min-h-[480px] md:min-h-[520px] lg:col-span-5'
    >
      {/* Pixel displacement grid */}
      <PixelDisplacementGrid
        backgroundColor={backgroundColorGrid}
        holeColor='transparent'
        displacedPixelColor={backgroundColorGrid}
        pixelSize={PIXEL_SIZE}
        displacements={activeDisplacements}
        placement={(pixels) => pixels.filter((pixel) => {
          if (isInSafeZone(pixel, activeSafeZones)) return false;
          if (!copyRows) return true;
          const top = pixel.row * PIXEL_SIZE;
          return top + PIXEL_SIZE <= copyRows.top || top >= copyRows.bottom;
        })}
        animationDelay={0.15}
        animationDuration={0.5}
      />

      {/* App description content */}
      {appContent}
    </div>
  );

  return (
    <section
      className={`relative overflow-hidden ${SECTION_Y}`}
      style={{ backgroundColor: sectionBackgroundColor }}
    >
      {/* Background SVG Overlay */}
      {backgroundImage && (
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 w-full h-full z-0'
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
      )}

      {/* Content */}
      <Container>
        <div className={`relative z-10 grid grid-cols-1 items-center ${GAP_BLOCKS} lg:grid-cols-12`}>
          {reversed ? rightContent : leftContent}
          {reversed ? leftContent : rightContent}
        </div>
      </Container>
    </section>
  );
};

export default AppShowcaseSection;
