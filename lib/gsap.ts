"use client";

import { useEffect, useRef } from "react";

// Lazy load gsap in clients; avoid SSR touching window
// Use `any` to keep typings simple and avoid issues with dynamic imports across ESM/CJS.
let gsapModule: any = null;
let ScrollTriggerModule: any = null;
let registered = false;

async function ensureGsap() {
  if (typeof window === "undefined") return null;
  if (!gsapModule) {
    const mod: any = await import("gsap");
    gsapModule = mod.gsap || mod.default || mod;
  }
  if (!ScrollTriggerModule) {
    const mod = await import("gsap/ScrollTrigger");
    ScrollTriggerModule = (mod as any).ScrollTrigger || (mod as any).default;
  }
  if (!registered && gsapModule && ScrollTriggerModule) {
    gsapModule.registerPlugin(ScrollTriggerModule);
    registered = true;
  }
  return { gsap: gsapModule!, ScrollTrigger: ScrollTriggerModule } as const;
}

export function useReduceMotion() {
  const prefers = useRef<boolean>(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefers.current = media.matches;
    const handler = () => (prefers.current = media.matches);
    media.addEventListener?.("change", handler);
    return () => media.removeEventListener?.("change", handler);
  }, []);
  return prefers;
}

export function useFadeInOnScroll(options?: {
  y?: number;
  duration?: number;
  delay?: number;
  once?: boolean;
  threshold?: string; // e.g. 'top 85%'
}) {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReduceMotion();

  useEffect(() => {
    let ctx: any;
    (async () => {
      const api = await ensureGsap();
      if (!api || !ref.current) return;
      const { gsap } = api;

      if (reduceMotion.current) {
        gsap.set(ref.current, { autoAlpha: 1, y: 0 });
        return;
      }

      ctx = gsap.context(() => {
        gsap.from(ref.current!, {
          autoAlpha: 0,
          y: options?.y ?? 24,
          duration: options?.duration ?? 0.8,
          delay: options?.delay ?? 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ref.current!,
            start: options?.threshold ?? "top 85%",
            toggleActions: options?.once ? "play none none none" : "play none none reverse",
            once: options?.once ?? true,
          },
        });
      }, ref);
    })();
    return () => ctx?.revert();
  }, [options?.y, options?.duration, options?.delay, options?.once, options?.threshold, reduceMotion]);

  return ref;
}

export function useStaggerChildrenOnScroll(options?: {
  selector?: string; // children selector relative to container
  y?: number;
  duration?: number;
  stagger?: number;
  threshold?: string;
  once?: boolean;
}) {
  const containerRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReduceMotion();

  useEffect(() => {
    let ctx: any;
    (async () => {
      const api = await ensureGsap();
      if (!api || !containerRef.current) return;
      const { gsap } = api;

      const children = Array.from(
        containerRef.current!.querySelectorAll(options?.selector ?? "[data-animate]")
      ) as HTMLElement[];

      if (!children.length) return;

      if (reduceMotion.current) {
        gsap.set(children, { autoAlpha: 1, y: 0 });
        return;
      }

      ctx = gsap.context(() => {
        gsap.from(children, {
          autoAlpha: 0,
          y: options?.y ?? 24,
          duration: options?.duration ?? 0.6,
          stagger: options?.stagger ?? 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current!,
            start: options?.threshold ?? "top 85%",
            toggleActions: options?.once ? "play none none none" : "play none none reverse",
            once: options?.once ?? true,
          },
        });
      }, containerRef);
    })();
    return () => ctx?.revert();
  }, [options?.selector, options?.y, options?.duration, options?.stagger, options?.threshold, options?.once, reduceMotion]);

  return containerRef;
}

export function useHeroTimeline() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReduceMotion();

  useEffect(() => {
    let ctx: any;
    (async () => {
      const api = await ensureGsap();
      if (!api || !rootRef.current) return;
      const { gsap } = api;

      const q = (sel: string) => rootRef.current!.querySelector(sel) as HTMLElement | null;
      const headline = q("[data-hero-headline]");
      const sub = q("[data-hero-sub]");
      const ctas = rootRef.current!.querySelectorAll("[data-hero-cta]");
      const stats = rootRef.current!.querySelectorAll("[data-hero-stat]");
      const card = q("[data-hero-card]");

      if (reduceMotion.current) {
        gsap.set([headline, sub, ctas, stats, card].flat().filter(Boolean) as any, {
          autoAlpha: 1,
          y: 0,
        });
        return;
      }

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
        tl.from(headline, { autoAlpha: 0, y: 24, duration: 0.8 })
          .from(sub, { autoAlpha: 0, y: 16, duration: 0.6 }, "-=0.3")
          .from(ctas, { autoAlpha: 0, y: 12, duration: 0.5, stagger: 0.08 }, "-=0.25")
          .from(stats, { autoAlpha: 0, y: 12, duration: 0.5, stagger: 0.05 }, "-=0.2")
          .from(card, { autoAlpha: 0, y: 24, duration: 0.8 }, "-=0.3");
      }, rootRef);
    })();
    return () => ctx?.revert();
  }, [reduceMotion]);

  return rootRef;
}
