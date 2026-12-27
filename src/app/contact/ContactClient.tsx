'use client';
import Container from '@/components/Container';
import { TITLE } from '@/lib/typography';
import * as React from 'react';
import { Widget } from '@typeform/embed-react';
import { usePostHog } from 'posthog-js/react';

export default function ContactClient() {
  const posthog = usePostHog();

  const handleFormReady = () => {
    posthog?.capture('contact_form_loaded');
  };

  const handleFormSubmit = () => {
    posthog?.capture('contact_form_submitted');
  };

  return (
    <Container>
      <div className='grid grid-cols-2 gap-6 py-12 text-white md:gap-10 md:py-16'>
        <div className='col-span-2 md:col-span-1'>
          <h1 className={TITLE}>Contact us</h1>
          <a href='mailto:team@yonkolevel.com' className='mt-4 inline-block text-orange underline underline-offset-4'>
            team@yonkolevel.com
          </a>
        </div>
        <div className='col-span-2 md:col-span-1'>
          <Widget
            id='JpaDXdWY'
            height={400}
            onReady={handleFormReady}
            onSubmit={handleFormSubmit}
          />
        </div>
      </div>
    </Container>
  );
}



