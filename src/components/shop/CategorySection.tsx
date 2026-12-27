import ProductCard from './ProductCard';
import { HEADING } from '@/lib/typography';
import type { ClientProduct } from '@/lib/shop/types';

interface CategorySectionProps {
  name: string;
  products: ClientProduct[];
}

export default function CategorySection({ name, products }: CategorySectionProps) {
  if (!products.length) return null;

  return (
    <section className='mb-12 md:mb-16'>
      <h2 className={`${HEADING} mb-6 text-white`}>{name}</h2>
      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}
