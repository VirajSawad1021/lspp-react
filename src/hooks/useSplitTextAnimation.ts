import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseSplitTextOptions {
  type?: 'chars' | 'words' | 'lines';
  stagger?: number;
  duration?: number;
  delay?: number;
  scrollTrigger?: boolean;
  start?: string;
  from?: gsap.TweenVars;
}

export function useSplitTextAnimation(options: UseSplitTextOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      type = 'chars',
      stagger = 0.03,
      duration = 0.6,
      delay = 0,
      scrollTrigger: useScrollTrigger = true,
      start = 'top 80%',
      from = { y: 80, opacity: 0, rotateX: -40 },
    } = options;

    const text = el.textContent || '';
    el.innerHTML = '';
    el.style.overflow = 'hidden';

    let elements: HTMLSpanElement[] = [];

    if (type === 'chars') {
      elements = text.split('').map((char) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.display = 'inline-block';
        span.style.willChange = 'transform, opacity';
        el.appendChild(span);
        return span;
      });
    } else if (type === 'words') {
      elements = text.split(' ').map((word, i, arr) => {
        const span = document.createElement('span');
        span.textContent = word;
        span.style.display = 'inline-block';
        span.style.willChange = 'transform, opacity';
        span.style.marginRight = i < arr.length - 1 ? '0.3em' : '0';
        el.appendChild(span);
        return span;
      });
    }

    gsap.set(elements, from);

    const animConfig: gsap.TweenVars = {
      y: 0,
      opacity: 1,
      rotateX: 0,
      duration,
      stagger,
      delay,
      ease: 'power3.out',
    };

    if (useScrollTrigger) {
      animConfig.scrollTrigger = {
        trigger: el,
        start,
        once: true,
      };
    }

    const tween = gsap.to(elements, animConfig);

    return () => {
      tween.kill();
    };
  }, []);

  return ref;
}
