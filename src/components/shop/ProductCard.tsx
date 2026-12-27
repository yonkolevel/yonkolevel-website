'use client';
import { useState } from 'react';
import Image from 'next/image';
import { usePostHog } from 'posthog-js/react';
import { LABEL, SUBHEAD } from '@/lib/typography';
import { formatPrice } from '@/lib/shop/utils';
import type { ClientProduct } from '@/lib/shop/types';

export default function ProductCard({ product }: { product: ClientProduct }) {
  const [checkout, setCheckout] = useState<'idle' | 'pending' | 'failed'>('idle');
  const posthog = usePostHog();

  const handleBuy = async () => {
    if (checkout === 'pending') return;
    setCheckout('pending');
    posthog?.capture('shop_product_buy_clicked', {
      product_id: product.id,
      product_name: product.name,
      product_type: product.type,
      price: product.price,
    });

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id }),
      });
      const data = await response.json();
      if (!response.ok || !data.url) throw new Error('Checkout unavailable');
      window.location.href = data.url;
    } catch {
      setCheckout('failed');
    }
  };

  return (
    <article className='flex flex-col overflow-hidden rounded-lg bg-white/5 text-white'>
      <div className='relative aspect-[3/4]'>
        <Image
          src={product.image}
          alt={product.name}
          fill
          className='object-cover'
          sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
        />
      </div>
      <div className='flex flex-1 flex-col gap-3 p-5'>
        <h3 className={SUBHEAD}>{product.name}</h3>
        {product.series && <p className='text-sm text-white/70'>{product.series}</p>}
        <p className='flex-1 text-sm text-white/80'>{product.description}</p>
        <div className='mt-2 flex flex-wrap items-center justify-between gap-3'>
          <div>
            <span className='text-lg font-semibold tabular-nums'>{formatPrice(product.price)}</span>
            <span className='block text-sm text-white/70'>
              {product.type === 'physical' ? '+ shipping' : 'Digital download'}
            </span>
          </div>
          {product.soldOut ? (
            <span className='text-white/80'>Sold out</span>
          ) : (
            <button
              type='button'
              onClick={handleBuy}
              disabled={checkout === 'pending'}
              className={`${LABEL} min-h-11 w-1/2 rounded bg-originalYellow px-3 text-black transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-70`}
            >
              {checkout === 'pending' ? 'Opening…' : 'Buy'}
              <span className='sr-only'> {product.name}</span>
            </button>
          )}
        </div>
        {checkout === 'failed' && (
          <p role='alert' className='text-sm text-red-300'>Couldn’t open checkout. Please try again.</p>
        )}
      </div>
    </article>
  );
}
