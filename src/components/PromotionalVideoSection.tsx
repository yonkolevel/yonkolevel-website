'use client';
import { useEffect, useRef, useState } from 'react';
import { usePostHog } from 'posthog-js/react';

export default function PromotionalVideoSection({ videoSource }: { videoSource: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const posthog = usePostHog();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Autoplay can be blocked. Leave the play button available in that case.
    video.play().catch(() => {});
  }, [videoSource]);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    const play = video.paused;
    if (play) {
      try {
        await video.play();
      } catch {
        setFailed(true);
        return;
      }
    } else {
      video.pause();
    }
    posthog?.capture(play ? 'video_played' : 'video_paused', { video_source: videoSource });
  }

  return (
    <div className='relative mx-auto aspect-video max-w-[1440px] bg-black text-white'>
      <video
        ref={videoRef}
        aria-label='Midicircuit demo'
        className='h-full w-full'
        loop
        muted
        playsInline
        preload='metadata'
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      >
        <source src={videoSource} type='video/mp4' onError={() => setFailed(true)} />
      </video>
      {failed ? (
        <p role='status' className='absolute inset-0 grid place-items-center bg-black'>Video unavailable.</p>
      ) : (
        <button
          type='button'
          onClick={togglePlayback}
          className='absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-black/80 hover:bg-black'
          aria-label={playing ? 'Pause video' : 'Play video'}
        >
          <svg width='24' height='24' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'>
            <path d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M8 5v14l11-7z'} />
          </svg>
        </button>
      )}
    </div>
  );
}
