import { type NewsletterEmailProps } from '@/emails/NewsletterEmail';

const BASE = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://yonkolevel.com');

// Archived as sent on 31 December 2026; private send receipts stay outside Git.
export const issue002: NewsletterEmailProps = {
  issueNumber: '#002',
  issueDate: 'December 2026',
  editorialAuthor: { name: 'Ricardo', url: 'https://x.com/its_txbrown' },
  editorialNote: [
    'We’ve been working hard on updates across our apps. We wanted to send this newsletter much earlier to be honest but there was still much work to be done. At least we made it to the last day of the year!',
    'It’s New Year’s Eve and maybe already 2027 wherever you are. When we looked back on the legacy of Midicircuit, we thought the artwork we created along the way would make for some good wallpapers, so we wanted to finish 2026 / start 2027 with a little gift for you and turned some of the original Circuits cover art, made by [Délcio](https://www.linkedin.com/in/delciobaptista/), into wallpapers. You can download them for free on [our website](https://yonkolevel.com/shop#wallpapers).',
    'This newsletter also marks the release of [Midicircuit 2.3.0](https://apps.apple.com/gb/app/midicircuit/id1558844679), a release that brings back together our vision for an end-to-end music experience where you can Learn, Create and Share. You can now find it in the revamped My Circuits experience, starting with My First Beat but more coming soon!',
    'Okay, that’s it for now. I want to wish you all a Happy New Year, full of health, love and success. Thanks for experiencing this journey with us 🙏',
  ].join('\n\n'),
  biggestNews: {
    variant: 'feature',
    appTag: 'Midicircuit',
    headline: 'Circuits is back in Midicircuit 2.3.0',
    imageUrl: `${BASE}/images/newsletter/issue-002/midicircuit-circuits.jpg`,
    imageAlt: 'Make your first beat: illustration of a person making music on a grid controller',
    copy: 'Midicircuit 2.3.0 brings the Circuits experience back after a long period of improvements, rethinking and bug fixes. We’re starting with the My First Beat circuit, and we’re already working on new circuits and improvements to the experience. The update is out on Android too. The macOS version is a little delayed, but we’re hoping to have it available in early January.',
    ctaText: 'Get it on the App Store →',
    ctaUrl: 'https://apps.apple.com/gb/app/midicircuit/id1558844679',
    secondaryCta: { text: 'Get it on Google Play →', url: 'https://play.google.com/store/apps/details?id=com.yonkolevel.midicircuit' },
  },
  appUpdates: [
    {
      variant: 'feature',
      appTag: 'Invisible Camera',
      headline: 'Invisible Camera 1.8.0',
      imageUrl: `${BASE}/images/newsletter/issue-002/invisible-camera.jpg`,
      imageAlt: 'A collage of photographs with the words “What you see is what you get”',
      copy: 'Invisible Camera 1.8.0 is out with a simpler Unlimited upgrade and some bug fixes. Thanks for using it, and please let me know what you think!',
      ctaText: 'Get it on the App Store →',
      ctaUrl: 'https://apps.apple.com/gb/app/invisible-camera/id6477348664',
    },
    {
      variant: 'feature',
      appTag: 'Push Play',
      headline: 'Push Play 0.2.1 is in beta',
      imageUrl: `${BASE}/images/newsletter/issue-002/push-play-promo.jpg`,
      imageAlt: 'Go hands-on when you’re ready: Push Play on iPhone alongside an Ableton Push controller',
      copy: 'Push Play has had a few updates too. You can load your own songs, mix them with the crossfader and use a Push or Move if you have one. It’s still an early beta and works with your own audio files for now. Give it a go and let me know what you think, either in the app or through TestFlight!',
      ctaText: 'Try Push Play on TestFlight →',
      ctaUrl: 'https://testflight.apple.com/join/UruJbq28',
    },
  ],
  posts: [
    {
      type: 'Blog',
      headline: 'Coffee shops I visited in Vietnam',
      excerpt: 'Coffee shops I visited in Đà Nẵng and Hội An, what I ordered, and the places I’d go back to.',
      author: 'Ricardo',
      date: 'Dec 20, 2026',
      thumbnailUrl: `${BASE}/images/newsletter/issue-002/vietnam-coffee.jpg`,
      ctaUrl: 'https://yonkolevel.com/blog/vietnam-coffee-shops',
    },
  ],
  shopPicks: [
    {
      title: 'Circuits legacy wallpapers',
      imageUrl: `${BASE}/images/newsletter/issue-002/circuits-wallpapers.jpg`,
      imageAlt: 'Magic Hand wallpaper on a desktop display and My First Beat wallpaper on a phone',
      url: 'https://yonkolevel.com/shop#wallpapers',
      note: 'A little piece of Midicircuit legacy, turned into wallpapers. We took the original Circuits cover art by Délcio Baptista and made it available to download for free. Should we make prints of these too?',
    },
  ],
  culturalPicks: [],
  closingNote: 'There is a lot more we will be showing you in 2027, so keep tuned. Happy New Year!',
  socialLinks: {
    twitter: 'https://x.com/yonkolevel',
    instagram: 'https://instagram.com/yonkolevel',
    youtube: 'https://youtube.com/@yonkolevel',
  },
  unsubscribeUrl: 'https://yonkolevel.com/unsubscribe',
  preferencesUrl: 'https://yonkolevel.com/preferences',
  mailingAddress: 'Manhattan Building, Bow Quarter, 60 Fairfield Road, London, England, E3 2UJ',
};
