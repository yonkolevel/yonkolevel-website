import Container from './Container';

export default function ProductImageSection({ image, imageAlt }: { image: string; imageAlt: string }) {
  return (
    <Container>
      <img src={image} alt={imageAlt} className='mx-auto max-h-[70vh] max-w-full object-contain' />
    </Container>
  );
}
