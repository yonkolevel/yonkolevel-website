import ProductResource from '@/components/ProductResource';

export const metadata = {
  title: 'Guides - Midicircuit | Yonko Level',
  description: 'Get help using Midicircuit.',
};

export default function MidicircuitGuidesPage() {
  return <ProductResource app='Midicircuit' slug='midicircuit' resource='guides' />;
}
