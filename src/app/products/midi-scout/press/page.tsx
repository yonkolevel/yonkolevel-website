import ProductResource from '@/components/ProductResource';

export const metadata = {
  title: 'Press Kit - MIDI Scout | Yonko Level',
  description: 'Request MIDI Scout press materials from Yonko Level.',
};

export default function MidiScoutPressPage() {
  return <ProductResource app='MIDI Scout' slug='midi-scout' resource='press kit' />;
}
