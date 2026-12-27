'use client';
import Head from 'next/head';
import Link from 'next/link';
import { usePostHog } from 'posthog-js/react';
import AppShowcaseSection from '@/components/AppShowcaseSection';
import Container from '@/components/Container';
import { BODY, HEADING, LABEL, SECTION_Y_RULED } from '@/lib/typography';
import HeroWithPixels from '@/components/HeroWithPixels';
import PromotionalVideoSection from '@/components/PromotionalVideoSection';
import NewsletterSignup from '@/components/NewsletterSignup';

const Home = () => {
  const posthog = usePostHog();

  return (
    <div>
      <Head>
        <title>Yonko Level</title>
        <link rel='icon' href='/favicon.ico' />
      </Head>
      <HeroWithPixels
        title='Yonko Level'
        subtitle='Apps for photography, music production and DJing.'
        backgroundColor='#121212'
        pixelColor='#FF5C24'
        holeColor='#F8FAFC'
      />
      <AppShowcaseSection
        appName='INVISIBLE CAMERA'
        appDescription='Preview film looks as you shoot on iPhone. Bypass Deep Fusion and Smart HDR.'
        textColor='text-black'
        learnMoreLabel='Explore the camera'
        appScreenshot='/products/invisible-camera/marketing/ic-viewfinder.webp'
        mediaType='image'
        learnMoreLink='/products/invisible-camera'
        sectionBackgroundColor='#1a1a1a'
        backgroundColorGrid='#F3B23F'
        backgroundImage='/images/section-backgrounds/invisible-camera-app-section-background.svg'
        reversed={false}
        pixelDisplacements={[
          // Right-edge ladder, anchored across container sizes.
          { row: 0, col: -1, displaceX: 3, displaceY: -2 },
          { row: 1, col: -2, displaceX: 4, displaceY: -1 },
          { row: 2, col: -3, displaceX: 5, displaceY: 1 },

          { row: -1, col: -1, displaceX: 3, displaceY: 2 },
          { row: -2, col: -2, displaceX: 4, displaceY: 1 },
        ]}
        contentSafeZones={[
          { startRow: 2, endRow: 4, startCol: 0, endCol: 2 }, // Title safe zone
          { startRow: 5, endRow: 8, startCol: 0, endCol: 3 }, // Description safe zone
          { startRow: 9, endRow: 10, startCol: 0, endCol: 2 }, // Button safe zone
        ]}
      />

      {/* Promotional Video Section */}
      <PromotionalVideoSection
        videoSource='/products/midicircuit/videos/promo-video.mov'
      />

      <AppShowcaseSection
        appName='MIDICIRCUIT'
        appDescription='Record audio and MIDI, mix tracks and share songs on iPhone, iPad, Mac and Android.'
        textColor='text-black'
        learnMoreLabel='Explore Midicircuit'
        appScreenshot='/products/midicircuit/marketing/mc-song.webp'
        mediaType='image'
        learnMoreLink='/products/midicircuit'
        sectionBackgroundColor='#121212'
        backgroundColorGrid='#FF5C24'
        backgroundImage='/images/section-backgrounds/midicircuit-app-section-background.svg'
        reversed={true}
        pixelDisplacements={[
          { row: -1, col: -1, displaceX: 2, displaceY: -1 },
          { row: 0, col: 2, displaceX: 5, displaceY: 1 },
          { row: 1, col: 0, displaceX: 8, displaceY: 1 },
          { row: 8, col: 1, displaceX: 8, displaceY: -1 },
          { row: 10, col: 3, displaceX: 17, displaceY: 1 },
        ]}
        contentSafeZones={[
          { startRow: 3, endRow: 5, startCol: 0, endCol: 2 }, // Custom title area for purple theme
          { startRow: 6, endRow: 9, startCol: 0, endCol: 3 }, // Custom description area
          { startRow: 10, endRow: 11, startCol: 0, endCol: 2 }, // Custom button area
        ]}
      />

      <AppShowcaseSection
        appName='PUSH PLAY'
        appDescription='A beginner-friendly DJ app for mixing your favourite songs on iPad, iPhone or Mac. Connect Ableton Push 2 or Move, or bring your own MIDI controller to get hands on. Beta places are limited.'
        appScreenshot='/products/pushplay/marketing/pp-mac-iphone-ipad.webp'
        appScreenshotAlt='Push Play on Mac, iPhone and iPad, showing loaded songs with orange and blue waveforms, EQ controls and crossfaders.'
        imageLayout='landscape'
        mediaType='image'
        learnMoreLink='https://testflight.apple.com/join/UruJbq28'
        learnMoreLabel='Join TestFlight'
        learnMoreIcon='/images/common/testflight-icon.png'
        sectionBackgroundColor='#1a1a1a'
        backgroundColorGrid='#005AC2'
        backgroundImage='/images/section-backgrounds/push-play-app-section-background.svg'
        reversed={false}
        pixelDisplacements={[
          { row: 0, col: -1, displaceX: 3, displaceY: -2 },
          { row: 1, col: -2, displaceX: 4, displaceY: -1 },
          { row: -1, col: -1, displaceX: 3, displaceY: 2 },
          { row: -2, col: -2, displaceX: 4, displaceY: 1 },
        ]}
      />

      <section
        className={`bg-black ${SECTION_Y_RULED}`}
        aria-labelledby='home-studio-title'
      >
        <Container>
          <div className='grid grid-cols-1 gap-6 pt-12 lg:grid-cols-2 lg:gap-12 lg:pt-16'>
            <div>
              <h2
                id='home-studio-title'
                className={`${HEADING} text-white`}
              >
                Yonko Level Studio
              </h2>
            </div>

            <div>
              <p className={`${BODY} text-white/80`}>
                Work directly with Ricardo to build or improve your app or website.
                We specialise in audio, cameras and connected hardware and take on one project at a time.
              </p>
              <Link
                href='/studio'
                onClick={() =>
                  posthog?.capture('homepage_studio_cta_clicked', {
                    destination: '/studio',
                  })
                }
                className={`mt-6 inline-flex min-h-12 items-center rounded-full border-2 border-orange px-7 ${LABEL} text-white transition-colors hover:bg-orange hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-4 focus-visible:ring-offset-black`}
              >
                Visit the Studio →
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <NewsletterSignup />
    </div>
  );
};

export default Home;
