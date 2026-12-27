'use client';

import * as React from 'react';
import { usePostHog } from 'posthog-js/react';
import Container from './Container';
import { HEADING, LABEL, SECTION_Y_RULED } from '@/lib/typography';

type SubmitState = 'idle' | 'submitting' | 'success' | 'invalid' | 'error';

export default function NewsletterSignup() {
  const posthog = usePostHog();
  const [email, setEmail] = React.useState('');
  const [website, setWebsite] = React.useState('');
  const [state, setState] = React.useState<SubmitState>('idle');

  const statusMessageId = 'newsletter-signup-status';
  const emailHelpId = 'newsletter-email-help';

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === 'submitting') return;
    setState('submitting');

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          consent: true,
          source: 'homepage-newsletter-section',
          website,
        }),
      });
      if (!response.ok) {
        setState(response.status === 400 ? 'invalid' : 'error');
        posthog?.capture('newsletter_subscribe_failed', { source: 'homepage-newsletter-section' });
        return;
      }

      setState('success');
      setEmail('');
      posthog?.capture('newsletter_subscribed', { source: 'homepage-newsletter-section' });
    } catch {
      setState('error');
      posthog?.capture('newsletter_subscribe_failed', { source: 'homepage-newsletter-section' });
    }
  }

  return (
    <section className={`bg-black ${SECTION_Y_RULED}`}>
      <Container>
        <div className='grid grid-cols-1 gap-6 border-t border-white/10 pt-12 lg:grid-cols-2 lg:gap-12 lg:pt-16'>
          <div className='max-w-xl'>
            <h2 className={`${HEADING} text-white`}>Newsletter</h2>
            <p id={emailHelpId} className='text-white/60 text-base md:text-lg leading-8 mt-4'>
              Get occasional emails about new apps, updates and prototypes.
            </p>
          </div>

          <form onSubmit={onSubmit}>
            <div className='hidden' aria-hidden='true'>
              <label htmlFor='newsletter-website'>Website</label>
              <input
                id='newsletter-website'
                name='website'
                type='text'
                tabIndex={-1}
                autoComplete='off'
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>

            <label htmlFor='newsletter-email' className='mb-2 block text-sm text-white'>
              Email address
            </label>
            <div className='flex flex-col gap-3 sm:flex-row'>
              <input
                id='newsletter-email'
                name='email'
                type='email'
                inputMode='email'
                autoComplete='email'
                required
                value={email}
                readOnly={state === 'submitting'}
                spellCheck={false}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setState('idle');
                }}
                aria-describedby={`${emailHelpId} ${statusMessageId}`}
                aria-invalid={state === 'invalid'}
                className='min-h-12 min-w-0 flex-1 border border-white/50 bg-white/5 px-5 text-base text-white outline-none transition-colors focus:border-orange/70 focus:bg-white/[0.09] focus:ring-2 focus:ring-orange/20'
              />

              <button
                type='submit'
                disabled={state === 'submitting'}
                className={`min-h-12 bg-white px-6 ${LABEL} text-black transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:opacity-60 disabled:cursor-not-allowed sm:min-w-44`}
              >
                {state === 'submitting' ? 'Subscribing…' : 'Subscribe'}
              </button>
            </div>

            <p className='mt-3 text-sm text-white/70'>
              We only use your email for this newsletter. We won’t share it. Unsubscribe anytime.
            </p>
            <div id={statusMessageId} className='mt-2 min-h-6' aria-live='polite'>
              {state === 'success' && (
                <p className='text-sm text-green-300'>You’re subscribed.</p>
              )}
              {state === 'invalid' && (
                <p className='text-sm text-red-300'>Check your email address and try again.</p>
              )}
              {state === 'error' && (
                <p className='text-sm text-red-300'>Couldn’t subscribe. Please try again.</p>
              )}
            </div>

          </form>
        </div>
      </Container>
    </section>
  );
}
