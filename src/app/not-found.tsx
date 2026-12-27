import Link from 'next/link';
import Container from '@/components/Container';
import { TITLE } from '@/lib/typography';

export default function NotFound() {
  return (
    <Container>
      <div className='py-16 text-white md:py-24'>
        <h1 className={TITLE}>Page not found</h1>
        <Link href='/' className='mt-6 inline-block text-orange underline underline-offset-4'>
          Back to Yonko Level
        </Link>
      </div>
    </Container>
  );
}
