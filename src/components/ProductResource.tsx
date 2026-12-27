import Link from 'next/link';
import Container from './Container';

export default function ProductResource({ app, slug, resource }: {
  app: string;
  slug: string;
  resource: 'guides' | 'press kit';
}) {
  const press = resource === 'press kit';
  return (
    <section className='bg-white py-16 text-center text-black'>
      <Container>
        <h1 className='text-2xl font-bold'>{app} {resource}</h1>
        <p className='mt-5 text-gray-700'>
          {press ? 'The press kit isn’t available yet.' : 'We haven’t published any guides yet.'}
        </p>
        <div className='mt-6 flex flex-wrap justify-center gap-x-6 text-blue-700 underline-offset-4'>
          <a className='py-3 underline' href={`mailto:team@yonkolevel.com?subject=${encodeURIComponent(`${app} ${resource}`)}`}>
            {press ? 'Request press materials' : 'Email support'}
          </a>
          <Link className='py-3 underline' href={`/products/${slug}`}>About {app}</Link>
        </div>
      </Container>
    </section>
  );
}
