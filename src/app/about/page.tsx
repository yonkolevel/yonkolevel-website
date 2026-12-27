/* eslint-disable @next/next/no-img-element */
import { Metadata } from 'next';
import Container from '@/components/Container';
import { HEADING, SUBHEAD } from '@/lib/typography';
import RicardoIdle from '@/components/placeholders/RicardoIdle';
import * as React from 'react';

export const metadata: Metadata = {
  title: 'About Us - Designers & Developers',
  description:
    'Building delightful apps and digital experiences with my friends.',
  keywords: [
    'app development',
    'iOS apps',
    'audio apps',
    'native apps',
    'creative studio',
    'Midicircuit',
    'Invisible Camera',
    'Yonko Level',
  ],
  openGraph: {
    title: 'About Yonko Level - Designers & Developers',
    description:
      'Building delightful apps and digital experiences with my friends.',
    url: 'https://yonkolevel.com/about',
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Yonko Level Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Yonko Level - Designers & Developers',
    description:
      'Meet the Yonko Level team. Your remote friendly tech and design team.',
    images: ['/images/og-image.jpg'],
  },
};

interface IAboutUsPageProps {}

const AboutUsPage: React.FunctionComponent<IAboutUsPageProps> = (props) => {
  return (
    <div>
      <section className='bg-originalYellow'>
        <div className='py-16'>
          <Container>
            <div className='pb-10'>
              <h1 className={`${HEADING} text-blue2`}>Who we are</h1>
            </div>
            <div className='grid grid-cols-2 gap-[40px]'>
              <div className='col-span-2 md:col-span-1 prose'>
                <h1 className={`${SUBHEAD} text-black`}>Designers</h1>

                <p className='text-black'>
                  Where should the shutter button sit when you’re taking a
                  photo with one hand? How do you fit a mixing desk on a phone?
                  These are the kinds of questions we work through when we
                  design our apps.
                </p>
              </div>
              <div className='col-span-2 md:col-span-1 flex self-center justify-center'>
                <img
                  className='w-[270px]'
                  src='/images/illustrations/digital_pen.png'
                  alt="A designer's digital pen"
                />
              </div>
            </div>
          </Container>
        </div>

        <div className='py-16'>
          <Container>
            <div className='grid grid-cols-2 gap-[40px] reverse'>
              <div className='col-span-2 md:col-span-1 flex self-center justify-center order-2 md:order-[-1]'>
                <img
                  className='w-[270px]'
                  src='/images/illustrations/keyboard.png'
                  alt='A computer keyboard'
                />
              </div>
              <div className='col-span-2 md:col-span-1 prose'>
                <h1 className={`${SUBHEAD} text-black`}>Developers</h1>

                <p className='text-black'>
                  We build apps and websites for ourselves and for other teams.
                  We especially enjoy getting software to work with hardware,
                  whether that’s the camera in your pocket or a MIDI controller
                  on your desk.
                </p>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section className='bg-white'>
        <div className='py-16'>
          <Container>
            <div className='pb-10'>
              <h1 className={`${HEADING} text-blue2`}>How we do it</h1>
            </div>
            <div className='grid grid-cols-2 gap-[40px]'>
              <div className='col-span-2 md:col-span-1 prose'>
                <h1 className={`${SUBHEAD} text-black`}>Nakama</h1>

                <p className='text-black'>
                  You’ll work directly with Ricardo. When a project needs
                  more hands, he brings in designers and engineers he’s worked
                  with for years. You’ll know who’s doing what.
                </p>
              </div>
              <div className='col-span-2 md:col-span-1 flex self-center justify-center'>
                <img
                  className='w-[270px]'
                  src='/images/illustrations/fist_pump.gif'
                  alt='Two fists bumping into each other in a friendly manner'
                />
              </div>
            </div>
          </Container>
        </div>

        <div className='py-16'>
          <Container>
            <div className='grid grid-cols-2 gap-[40px] reverse'>
              <div className='col-span-2 md:col-span-1 flex self-center justify-center order-2 md:order-[-1]'>
                <img
                  className='w-[270px]'
                  src='/images/illustrations/sprint_run.webp'
                  alt='An illustration of person running in a sprint'
                />
              </div>
              <div className='col-span-2 md:col-span-1 prose'>
                <h1 className={`${SUBHEAD} text-black`}>Sprint</h1>

                <p className='text-black'>
                  A sprint gives us time to test one idea before committing
                  to a full build. We agree on a question, try out a solution
                  and use what we learn to decide what to do next.
                </p>
              </div>
            </div>
          </Container>
        </div>

        <div className='py-16'>
          <Container>
            <div className='grid grid-cols-2 gap-[40px] reverse'>
              <div className='col-span-2 md:col-span-1 flex self-center justify-center order-2 md:order-[-1]'>
                <img
                  className='w-[270px]'
                  src='/images/illustrations/project_management.gif'
                  alt='An illustration with different elements related to managing a project'
                />
              </div>
              <div className='col-span-2 md:col-span-1 prose'>
                <h1 className={`${SUBHEAD} text-black`}>Project Management</h1>

                <p className='text-black'>
                  We agree on what to build first and keep you up to date as
                  the work takes shape. If your priorities change, we decide
                  together what can wait.
                </p>
              </div>
            </div>
          </Container>
        </div>
      </section>
      <section className='py-16'>
        <Container>
          <div className='grid grid-cols-2'>
            <div className='col-span-1 self-center'>
              <h1 className={`${SUBHEAD} text-blue2 mb-8`}>
                Let’s work together!
              </h1>
              <p>
                Tell us what you’re building and where you could use a hand.
              </p>
            </div>

            <div className='col-span-1  scale-x-[-1]'>
              <RicardoIdle />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default AboutUsPage;
