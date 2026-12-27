'use client';

import { useEffect, useRef, useState } from 'react';
import styles from '@/app/home.module.css';

/** The looping background film. It stays still for people who ask for less motion, and anyone can pause it. */
export function TownVideo({ play, pause }: { play: string; pause: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.current?.play().catch(() => {});
  }, []);

  return (
    <>
      <picture className={styles.film}>
        <source media="(max-aspect-ratio: 4/5)" srcSet="/video/town-tall.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/video/town.webp" alt="" />
      </picture>
      <video ref={video} className={styles.film} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source media="(max-aspect-ratio: 4/5)" src="/video/town-tall.mp4" type="video/mp4" />
        <source src="/video/town.mp4" type="video/mp4" />
      </video>
      <button type="button" className={styles.pause} onClick={() => (playing ? video.current?.pause() : video.current?.play())}>
        {playing ? pause : play}
      </button>
    </>
  );
}
