/* eslint-disable @next/next/no-img-element */
import type { Metadata } from 'next';
import Container from '@/components/Container';

export const metadata: Metadata = {
  title: 'Privacy Policy - Midicircuit',
  description:
    'How Midicircuit handles your music, account details, usage analytics, crash reports, notifications, and support messages.',
  alternates: {
    canonical: 'https://yonkolevel.com/products/midicircuit/privacy-policy',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function MidicircuitPrivacyPolicyPage() {
  return (
    <section className='bg-white py-16'>
      <Container>
        <div className='pb-16 flex justify-center'>
          <img
            width={120}
            src='/products/midicircuit/app-icon.png'
            alt='Midicircuit app icon'
          />
        </div>
        <div className='max-w-4xl mx-auto'>
          <div className='pb-10 text-center'>
            <h1 className='font-body font-bold text-3xl text-black'>
              Midicircuit privacy policy
            </h1>
            <p className='text-sm text-gray-500 mt-4'>
              Last updated: <time dateTime='2026-12-29'>29 December 2026</time>
            </p>
          </div>
          <div className='prose prose-lg text-gray-700 prose-headings:text-gray-900 prose-a:text-gray-900 prose-bullets:text-gray-600'>
            <h2>Overview</h2>
            <p>
              Yonko Level Ltd (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or
              &ldquo;our&rdquo;) develops Midicircuit. This policy explains what
              information we handle when you use the app, and why. You can use
              Midicircuit without creating an account.
            </p>

            <h2>Your music</h2>
            <p>
              Your playgrounds, MIDI data, recordings, and imported audio are
              stored on your device. On Apple devices they can also sync through
              your own iCloud account, which Apple runs. We do not upload your
              music to our servers.
            </p>
            <p>
              Midicircuit uses the microphone to record audio when you choose
              to. You can turn off microphone access in your device settings.
              When you export or share your music, it goes to the people and
              services you choose.
            </p>

            <h2>Your account</h2>
            <p>If you create an account, we collect and store:</p>
            <ul>
              <li>your email address and name</li>
              <li>
                your password in hashed form, if you sign up with email (we
                cannot read it)
              </li>
              <li>
                an account identifier from Apple or Google, if you sign in with
                them, with the name and email address they share with us
              </li>
              <li>your progress in circuits, your trophies, and favourites</li>
            </ul>
            <p>
              We use this information to sign you in, save your progress, and
              support your account.
            </p>

            <h2>Usage analytics</h2>
            <p>
              We use PostHog on all platforms, and Google Firebase Analytics on
              iPhone, iPad, and Mac, to understand how Midicircuit is used and
              to improve it. They receive:
            </p>
            <ul>
              <li>the screens and features you use, and your lesson activity</li>
              <li>answers you give to feedback questions in the app</li>
              <li>
                your device type, operating system, app version, and an
                identifier for your installation
              </li>
              <li>
                your IP address, which is used to estimate your approximate
                location, such as your city
              </li>
            </ul>
            <p>
              If you sign in on iPhone, iPad, or Mac, this information is linked
              to your account identifier, so it is not anonymous. Versions
              before 2.3.0 also send your name and email address to these
              services. We do not send them your music or recordings.
            </p>

            <h2>Crash reports</h2>
            <p>
              On iPhone, iPad, and Mac, we use Google Firebase Crashlytics to
              find and fix problems. Reports include details about the crash,
              your device, and the app version.
            </p>

            <h2>Notifications</h2>
            <p>
              If you allow notifications, Firebase Cloud Messaging uses a device
              token to deliver them. You can turn notifications off in the app
              or in your device settings.
            </p>

            <h2>When you contact us</h2>
            <p>
              If you email us or send feedback by email, we receive your email
              address and your message. The app can add details such as your
              device and app version, which you can edit before sending. We use
              this to answer you and improve Midicircuit.
            </p>

            <h2>Who we share information with</h2>
            <p>
              We do not sell your personal information. We share it with the
              services that help us run Midicircuit:
            </p>
            <ul>
              <li>
                <a href='https://posthog.com/privacy'>PostHog</a>, for analytics
              </li>
              <li>
                <a href='https://firebase.google.com/support/privacy'>
                  Google Firebase
                </a>
                , for analytics, crash reports, and notifications
              </li>
              <li>
                <a href='https://www.apple.com/legal/privacy/'>Apple</a> and{' '}
                <a href='https://policies.google.com/privacy'>Google</a>, if you
                use them to sign in
              </li>
              <li>the hosting and email providers we use</li>
            </ul>
            <p>
              Some of these services may process information outside your
              country, including in the United States. We may also disclose
              information when the law requires it.
            </p>

            <h2>How long we keep information</h2>
            <p>
              We keep your account information while your account is open. You
              can delete your account in the app. This closes it, but we keep a
              deactivated record that includes your email address, and analytics
              already collected is not removed automatically. To have this
              information erased, email us at the address below.
            </p>

            <h2>Your choices and rights</h2>
            <p>
              Depending on where you live, you may have the right to ask for a
              copy of your personal information, to correct or delete it, to
              restrict how it is used, or to object to its use. The app does not
              currently have a setting to turn off analytics. To object to it or
              make any other request, email{' '}
              <a href='mailto:team@yonkolevel.com'>team@yonkolevel.com</a>.
            </p>
            <p>
              Where data-protection law requires a legal basis, we rely on our
              agreement with you to provide your account, on our legitimate
              interests in improving and supporting Midicircuit, on your consent
              for notifications and microphone access, and on meeting our legal
              obligations. You may also raise a concern with your local
              data-protection authority, including the UK Information
              Commissioner&apos;s Office.
            </p>

            <h2>Children&apos;s information</h2>
            <p>
              We do not knowingly collect personal information from children
              under 13. If you are a parent or guardian and believe your child
              has given us personal information, for example by creating an
              account, contact us and we will delete it.
            </p>

            <h2>Changes and contact</h2>
            <p>
              We will update this page and its date if Midicircuit&apos;s data
              practices change. For privacy questions, email Yonko Level Ltd at{' '}
              <a href='mailto:team@yonkolevel.com'>team@yonkolevel.com</a>.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
