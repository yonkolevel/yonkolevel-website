import { type NewsletterEmailProps, type Theme } from '@/emails/NewsletterEmail';

import { issue002 } from './issues/002';

// The previous sent issue remains archived in issues/001.ts.
export const sampleNewsletterData = issue002;

export interface NewsletterRenderInput {
  props: NewsletterEmailProps;
  subject: string;
  previewText?: string;
  usedProvidedProps: boolean;
}

type RecordValue = Record<string, unknown>;
const isRecord = (value: unknown): value is RecordValue => Boolean(value && typeof value === 'object' && !Array.isArray(value));
const strings = (value: RecordValue, required: string[], optional: string[] = []) =>
  required.every(key => typeof value[key] === 'string')
  && optional.every(key => value[key] === undefined || typeof value[key] === 'string');
const optionalObject = (value: unknown, validate: (value: unknown) => boolean) => value === undefined || validate(value);
const list = (value: unknown, validate: (item: unknown) => boolean) => Array.isArray(value) && value.every(validate);
const optionalList = (value: unknown, validate: (item: unknown) => boolean) => value === undefined || list(value, validate);
const simple = (value: unknown, required: string[], optional: string[] = []) => isRecord(value) && strings(value, required, optional);
const app = (value: unknown) => simple(value, ['appTag', 'headline', 'copy', 'ctaText', 'ctaUrl']);
const feature = (value: unknown) => isRecord(value) && value.variant === 'feature'
  && strings(value, ['appTag', 'headline', 'copy', 'ctaText', 'ctaUrl'], ['imageUrl', 'imageAlt'])
  && optionalObject(value.supportingImage, image => simple(image, ['url', 'alt', 'caption']))
  && optionalObject(value.secondaryCta, cta => simple(cta, ['text', 'url']));
const story = (value: unknown) => {
  if (!isRecord(value)) return false;
  if (value.variant === 'feature') return feature(value);
  if (value.variant === 'changelog') return strings(value, ['versionTag', 'headline', 'ctaText', 'ctaUrl']) && list(value.items, item => typeof item === 'string');
  return value.variant === 'multi-app' && app(value.primary) && app(value.secondary);
};
const pick = (value: unknown) => simple(value, ['title', 'url', 'note'], ['thumbnailUrl', 'imageUrl', 'imageAlt']);

export function isNewsletterProps(value: unknown): value is NewsletterEmailProps {
  if (!isRecord(value) || !strings(value, ['issueNumber', 'issueDate', 'unsubscribeUrl'], ['logoUrl', 'editorialNote', 'closingNote', 'preferencesUrl', 'mailingAddress'])) return false;
  return (value.theme === undefined || value.theme === 'light' || value.theme === 'dark')
    && story(value.biggestNews)
    && list(value.culturalPicks, pick)
    && optionalList(value.appUpdates, feature)
    && optionalList(value.shopPicks, pick)
    && optionalList(value.posts, item => isRecord(item) && (item.type === 'Blog' || item.type === 'Vlog') && strings(item, ['headline', 'excerpt', 'ctaUrl'], ['author', 'date', 'thumbnailUrl']))
    && optionalObject(value.editorialAuthor, item => simple(item, ['name', 'url']))
    && optionalObject(value.adjacentNews, item => simple(item, ['label', 'headline', 'location', 'date', 'copy', 'ctaText', 'ctaUrl'], ['iconUrl']))
    && optionalObject(value.education, item => simple(item, ['label', 'headline', 'body', 'ctaText', 'ctaUrl'], ['exampleContent']))
    && optionalObject(value.socialLinks, item => simple(item, [], ['twitter', 'instagram', 'youtube']));
}

export function resolveNewsletterRenderInput(body: Record<string, unknown>): NewsletterRenderInput {
  const pkg = body.package && typeof body.package === 'object' ? body.package as Record<string, unknown> : undefined;
  const propsInput = pkg && 'props' in pkg ? pkg.props : body.props;
  const theme = (typeof body.theme === 'string' ? body.theme : undefined) as Theme | undefined;
  const props = isNewsletterProps(propsInput)
    ? { ...propsInput, theme: theme ?? propsInput.theme ?? 'light' }
    : { ...sampleNewsletterData, theme: theme ?? 'light' };
  const subjectFromPackage = typeof pkg?.subject === 'string' ? pkg.subject : undefined;
  const previewTextFromPackage = typeof pkg?.previewText === 'string' ? pkg.previewText : undefined;
  const subject = typeof body.subject === 'string'
    ? body.subject
    : subjectFromPackage ?? `Yonko Level Newsletter ${props.issueNumber}: ${props.issueDate}`;

  return {
    props,
    subject,
    previewText: typeof body.previewText === 'string' ? body.previewText : previewTextFromPackage,
    usedProvidedProps: isNewsletterProps(propsInput),
  };
}

function collectUrl(value: unknown, urls: Set<string>): void {
  if (typeof value === 'string' && /^https?:\/\//i.test(value)) {
    urls.add(value);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectUrl(item, urls);
    return;
  }
  if (value && typeof value === 'object') {
    for (const [key, nested] of Object.entries(value)) {
      if ((/url$/i.test(key) || key === 'href') && typeof nested === 'string') collectUrl(nested, urls);
      else if (nested && typeof nested === 'object') collectUrl(nested, urls);
    }
  }
}

export function collectNewsletterAssetWarnings(props: NewsletterEmailProps): string[] {
  const urls = new Set<string>([props.logoUrl ?? 'https://yonkolevel.com/images/logo.svg']);
  collectUrl(props, urls);

  const warnings: string[] = [];
  for (const url of Array.from(urls)) {
    if (/^http:\/\//i.test(url)) warnings.push(`Use HTTPS for email asset/link URL: ${url}`);
    if (/localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(url)) warnings.push(`Do not use local URLs in email assets/links: ${url}`);
    if (/\.svg(?:$|[?#])/i.test(url)) warnings.push(`SVG images may not render consistently in email clients; verify or provide PNG/JPG fallback: ${url}`);
  }

  return Array.from(new Set(warnings));
}
