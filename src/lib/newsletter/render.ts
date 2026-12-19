import { type NewsletterEmailProps, type Theme } from '@/emails/NewsletterEmail';

import { issue001 } from './issues/001';

// Keep the last sent issue as the preview until a new issue is drafted.
export const sampleNewsletterData = issue001;

export interface NewsletterRenderInput {
  props: NewsletterEmailProps;
  subject: string;
  previewText?: string;
  usedProvidedProps: boolean;
}

export function isNewsletterProps(value: unknown): value is NewsletterEmailProps {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<NewsletterEmailProps>;
  return Boolean(
    typeof candidate.issueNumber === 'string'
      && typeof candidate.issueDate === 'string'
      && candidate.biggestNews
      && typeof candidate.biggestNews === 'object'
      && Array.isArray(candidate.culturalPicks)
      && typeof candidate.unsubscribeUrl === 'string',
  );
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
      if (/url$/i.test(key) || key === 'href') collectUrl(nested, urls);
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
