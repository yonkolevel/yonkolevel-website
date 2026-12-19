import { type NewsletterEmailProps } from '@/emails/NewsletterEmail';

const BASE = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://yonkolevel.com');

export const issue001: NewsletterEmailProps = {
  issueNumber: '#001',
  issueDate: 'November 2026',
  editorialAuthor: { name: 'Ricardo', url: 'https://x.com/its_txbrown' },
  editorialNote: [
    'It’s been a long time since we sent a newsletter 😮‍💨 Life happened, but so did a lot of building.',
    'In 2026, we launched the new version of Midicircuit and have kept improving it since. We’re now working on a new Circuits learning experience to go alongside it, bringing us closer to our “Learn, Practise and Share” vision.',
    'The changes we made to Midicircuit’s architecture also made Android support possible! The Android beta has been available since summer, but we’ve been a bit better at building it than telling people about it. So, if you’ve been waiting to try Midicircuit on Android, now’s your chance.',
    'Along the way, we’ve also made several improvements to our camera app, Invisible Camera. Check it out if you haven’t yet.',
    'And there’s more news: Push Play, our DJ app, is out in beta! I tried it this weekend at a Halloween party at a friend’s house and enjoyed it so much. I also discovered that it pairs perfectly with Teenage Engineering’s EP-136 K.O. Sidekick. What a nifty little piece of technology. So useful.',
  ].join('\n\n'),

  biggestNews: {
    variant: 'feature' as const,
    appTag: 'Midicircuit',
    headline: 'Midicircuit on Android',
    imageUrl: `${BASE}/images/newsletter/issue-001/midicircuit-android.jpg`,
    imageAlt: 'Midicircuit Android beta: a song with drum, melodic and bass tracks on an Android phone',
    copy: "If you've been waiting to make music with Midicircuit on Android, the beta is ready to try. Record audio, lay down MIDI, and build a track with Playgrounds. Give it a go and let us know how it feels on your phone.",
    ctaText: 'Join the Android beta →',
    ctaUrl: 'https://play.google.com/apps/internaltest/4700859722726235549',
  },

  appUpdates: [
    {
      variant: 'feature',
      appTag: 'Push Play',
      headline: 'Meet Push Play',
      imageUrl: `${BASE}/images/newsletter/issue-001/push-play.jpg`,
      imageAlt: 'Push Play on Mac, iPhone and iPad, with orange and blue waveforms, EQ controls and crossfaders',
      supportingImage: {
        url: `${BASE}/images/newsletter/issue-001/push-play-in-action.jpg`,
        alt: 'Three photos of Push Play in use: waveforms on Ableton Push, the DJ setup, and the EP-136 K.O. Sidekick mixer',
        caption: 'Push Play in action',
      },
      copy: 'A beginner-friendly DJ app for mixing your favourite songs on iPhone, iPad or Mac. Start on screen, or get hands-on with Ableton Push 2, Move or your own MIDI controller. Try the beta on TestFlight.',
      ctaText: 'Try Push Play on TestFlight →',
      ctaUrl: 'https://testflight.apple.com/join/UruJbq28',
    },
    {
      variant: 'feature',
      appTag: 'Invisible Camera',
      headline: 'Your film looks, now in motion',
      imageUrl: `${BASE}/images/newsletter/issue-001/invisible-camera.jpg`,
      imageAlt: 'Invisible Camera on iPhone, previewing a street scene with the AMY film look',
      copy: 'Long-press the shutter to record video with your chosen film look. Recent updates also bring Camera Control on supported iPhones, a choice of aspect ratios, and easier photo and video browsing. Free rolls now reload with seven frames every Friday at 9am, with an optional reminder when your next roll is ready.',
      ctaText: 'Get the latest Invisible Camera →',
      ctaUrl: 'https://apps.apple.com/gb/app/invisible-camera/id6477348664',
    },
  ],

  posts: [
    {
      type: 'Blog',
      headline: 'ADC Japan 2026',
      excerpt: 'I went to Japan to talk about building music apps with Elementary Audio and React Native. I came back with a hackathon instrument, new friends, and plenty to think about. Here are my notes from the trip, plus the links from the talk.',
      author: 'Ricardo',
      date: 'Jun 3, 2026',
      thumbnailUrl: `${BASE}/images/newsletter/issue-001/adc-japan.jpg`,
      ctaUrl: 'https://yonkolevel.com/blog/adc-japan-2026',
    },
  ],

  shopPicks: [
    {
      thumbnailUrl: `${BASE}/images/newsletter/issue-001/midicircuit-pins.jpg`,
      title: 'Midicircuit pins',
      url: 'https://yonkolevel.com/shop',
      note: 'The pins are still available. Designed by Délcio, with packaging we hand-assembled in Tilburg. A little piece of Midicircuit for your jacket or bag.',
    },
  ],

  culturalPicks: [
    {
      title: 'Batch Baby',
      url: 'https://www.batchbaby.co.uk/',
      note: 'My new favourite local coffee shop.',
      imageUrl: `${BASE}/images/newsletter/issue-001/batch-baby.jpg`,
      imageAlt: 'Two photos from Batch Baby: the coffee counter and menu, and the seating area with an orange-framed doorway',
    },
    {
      thumbnailUrl: `${BASE}/images/newsletter/issue-001/ep-136-sidekick.jpg`,
      title: 'EP-136 K.O. Sidekick',
      url: 'https://teenage.engineering/products/ep-136',
      note: "I tried Push Play at a friend's Halloween party and discovered that it pairs perfectly with this little mixer from Teenage Engineering. What a nifty piece of technology. So useful.",
    },
  ],

  socialLinks: {
    twitter: 'https://x.com/yonkolevel',
    instagram: 'https://instagram.com/yonkolevel',
    youtube: 'https://youtube.com/@yonkolevel',
  },

  unsubscribeUrl: 'https://yonkolevel.com/unsubscribe',
  preferencesUrl: 'https://yonkolevel.com/preferences',
  mailingAddress: 'Manhattan Building, Bow Quarter, 60 Fairfield Road, London, England, E3 2UJ',
};

