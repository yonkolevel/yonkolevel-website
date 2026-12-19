import NewsletterEmail from '@/emails/NewsletterEmail';
import { sampleNewsletterData } from '@/lib/newsletter/render';

// Resend substitutes this URL per recipient when a Broadcast is sent.
const broadcastProps = {
  ...sampleNewsletterData,
  logoUrl: 'https://yonkolevel.com/images/newsletter/shared/yonko-logo.png',
  unsubscribeUrl: '{{{RESEND_UNSUBSCRIBE_URL}}}',
  preferencesUrl: undefined,
};

export default function NewsletterBroadcast() {
  return <NewsletterEmail {...broadcastProps} />;
}
