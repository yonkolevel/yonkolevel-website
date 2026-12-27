'use client';
import { useState } from 'react';

export default function SuccessBanner({ productName }: { productName?: string }) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className='mb-8 flex items-center justify-between gap-4 rounded-lg bg-green-500/10 p-5'>
      <div role='status'>
        <h2 className='text-lg font-semibold text-green-300'>Order confirmed</h2>
        <p className='text-sm text-white/80'>
          {productName ? `Check your email for details about ${productName}.` : 'Check your email for details.'}
        </p>
      </div>
      <button
        onClick={() => setVisible(false)}
        className='min-h-11 text-sm text-white/80 underline underline-offset-4 hover:text-white'
      >
        Dismiss
      </button>
    </div>
  );
}
