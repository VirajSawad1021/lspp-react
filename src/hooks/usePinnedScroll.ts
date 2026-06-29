import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UsePinnedScrollOptions {
  totalPanels: number;
  direction?: 'horizontal' | 'vertical';
  scrub?: boolean | number;
  start?: string;
  end?: string | (() => string);
  snap?: boolean;
  onProgress?: (progress: number, currentPanel: number) => void;
}

export function usePinnedScroll(options: UsePinnedScrollOptions) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const {
      totalPanels,
      direction = 'horizontal',
      scrub = 1,
      start = 'top top',
      snap: useSnap = false,
    } = options;

    let tween: gsap.core.Tween;

    if (direction === 'horizontal') {
      const totalWidth = track.scrollWidth - container.offsetWidth;

      tween = gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub,
          start,
          end: () => `+=${totalWidth}`,
          snap: useSnap
            ? {
                snapTo: 1 / (totalPanels - 1),
                duration: { min: 0.2, max: 0.4 },
                ease: 'power1.inOut',
              }
            : undefined,
          onUpdate: (self) => {
            if (options.onProgress) {
              const panel = Math.round(self.progress * (totalPanels - 1));
              options.onProgress(self.progress, panel);
            }
          },
        },
      });
    }

    return () => {
      if (tween) {
        if (tween.scrollTrigger) tween.scrollTrigger.kill();
        tween.kill();
      }
    };
  }, []);

  return { containerRef, trackRef };
}
