import ProductResource from '@/components/ProductResource';

export const metadata = {
  title: 'Press Kit - Invisible Camera | Yonko Level',
  description: 'Request Invisible Camera press materials from Yonko Level.',
};

export default function InvisibleCameraPressPage() {
  return <ProductResource app='Invisible Camera' slug='invisible-camera' resource='press kit' />;
}
