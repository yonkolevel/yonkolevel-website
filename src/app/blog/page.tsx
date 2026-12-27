import Link from 'next/link';
import Container from '@/components/Container';
import { BODY, SUBHEAD, TITLE } from '@/lib/typography';
import { getAllPosts } from '@/lib/mdx';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog - Thoughts on Design & Technology',
  description:
    'Thoughts on design, technology, and building invisible tools. Stories from building apps like Midicircuit and Invisible Camera.',
  keywords: [
    'tech blog',
    'design blog',
    'app development',
    'product stories',
    'startup journey',
  ],
  openGraph: {
    title: 'Blog - Yonko Level',
    description:
      'Thoughts on design, technology, and building invisible tools. Stories from building apps like Midicircuit and Invisible Camera.',
    url: 'https://yonkolevel.com/blog',
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Yonko Level Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog - Yonko Level',
    description:
      'Thoughts on design, technology, and building invisible tools.',
    images: ['/images/og-image.jpg'],
  },
};

export default async function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className='bg-black py-12 text-white md:py-16'>
      <Container>
        <div className='max-w-3xl mx-auto'>
          <h1 className={`${TITLE} mb-10 text-white`}>Blog</h1>

          <div className='divide-y divide-white/15'>
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className='group block py-6 first:pt-0 last:pb-0'
              >
                <article className='flex items-start gap-3 md:gap-6'>
                  <div className='flex-1'>
                    <h2 className={`${SUBHEAD} mb-2 text-white transition-colors group-hover:text-orange`}>
                      {post.frontMatter.title}
                    </h2>
                    <time className='mb-3 block text-sm text-white/70'>
                      {post.frontMatter.date}
                    </time>
                    <p className={`${BODY} text-white/60`}>
                      {post.frontMatter.excerpt}
                    </p>
                  </div>
                  <div aria-hidden='true' className='text-xl text-orange'>
                    →
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
