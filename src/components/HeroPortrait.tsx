'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const SRC = '/mayank.jpg';

/**
 * Author plate. The one signature interaction on this site.
 *
 * Two stacked copies of the same portrait: a cold, crushed base where the
 * studio backdrop falls to true black, and a warm, brighter copy revealed
 * through a soft circular mask that follows the cursor. Only two CSS custom
 * properties change per frame, throttled to a single rAF, so it stays cheap.
 *
 * Touch and reduced-motion visitors get a fixed pool of warm light on the face
 * instead, so nobody is left looking at a half-lit portrait.
 *
 * Deliberately held near the source file's native size (288x235) and cropped
 * square, so the image is never upscaled far enough to look soft.
 *
 * Styles live in globals.css under `.portrait`.
 */
export default function HeroPortrait() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [lit, setLit] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reduced) return;

    setLive(true);

    let frame = 0;
    let px = 0;
    let py = 0;

    const paint = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${px - rect.left}px`);
      el.style.setProperty('--my', `${py - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      px = event.clientX;
      py = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onEnter = () => {
      setLit(true);
      setTouched(true);
    };
    const onLeave = () => setLit(false);

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <figure className="w-full max-w-[22rem]">
      <div
        ref={ref}
        className="portrait relative aspect-square w-full overflow-hidden"
        data-live={live ? 'true' : 'false'}
        data-lit={lit ? 'true' : 'false'}
      >
        <Image
          src={SRC}
          alt="Mayank Jain"
          fill
          priority
          sizes="(min-width: 1024px) 22rem, 90vw"
          className="portrait__base object-cover object-center"
        />
        <Image
          src={SRC}
          alt=""
          aria-hidden
          fill
          sizes="(min-width: 1024px) 22rem, 90vw"
          className="portrait__warm object-cover object-center"
        />
      </div>

      {/* The name is set large in the hero itself, so the plate carries the
          roles rather than repeating it. */}
      <figcaption className="mt-6 border-t border-hair pt-5">
        <p className="font-mono text-[0.65rem] uppercase leading-[2] tracking-[0.16em] text-muted">
          Founder, <span className="text-paper">Distk.in</span>
          <br />
          Host, <span className="text-paper">Curious with Mayank</span>
        </p>
        <p
          aria-hidden
          className={`mt-4 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-dim transition-opacity duration-500 ${
            live && !touched ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Move the light
        </p>
      </figcaption>
    </figure>
  );
}
