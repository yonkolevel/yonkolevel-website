import ProductResource from '@/components/ProductResource';

export const metadata = {
  title: 'Guides - MIDI Scout | Yonko Level',
  description: 'Get help using MIDI Scout.',
};

export default function MidiScoutGuidesPage() {
  return <ProductResource app='MIDI Scout' slug='midi-scout' resource='guides' />;
}
