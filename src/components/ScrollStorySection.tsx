import { type ReactNode, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { type ChapterId } from '../design/tokens';
import { setSceneScrollProgress, useSceneStore } from '../store/sceneStore';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ScrollStorySectionProps {
  sceneId: string;
  chapter: ChapterId;
  lengthVh: number;
  ariaLabel: string;
  onProgress?: (p: number) => void;
  staticContent: ReactNode;
  children: ReactNode;
}

let cachedDocMax = 1;
let docMaxListenerBound = false;

function refreshDocMax() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  cachedDocMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
}

function ensureDocMaxCache() {
  if (docMaxListenerBound || typeof window === 'undefined') return;
  docMaxListenerBound = true;
  refreshDocMax();
  window.addEventListener('resize', refreshDocMax, { passive: true });
  ScrollTrigger.addEventListener('refresh', refreshDocMax);
}

/**
 * Pins and scrubs animated scenes as a function of native scroll progress via GSAP ScrollTrigger.
 * Plan chapter scenes flow naturally without sticky pinning traps so scrolling stays 100% fluid.
 */
export function ScrollStorySection({
  sceneId,
  chapter,
  lengthVh,
  ariaLabel,
  onProgress,
  staticContent,
  children,
}: ScrollStorySectionProps) {
  const containerRef = useRef<HTMLElement>(null);
  const tier = useSceneStore((s) => s.tier);
  const isMobileViewport = useSceneStore((s) => s.isMobileViewport);
  const setActiveScene = useSceneStore((s) => s.setActiveScene);
  const setGlobalProgressStep = useSceneStore((s) => s.setGlobalProgressStep);
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  const isStatic = tier === 'static';
  const isNaturalFlow = isStatic || chapter === 'Plan';
  const effectiveLengthVh = isMobileViewport ? Math.round(lengthVh * 0.6) : lengthVh;

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;
      ensureDocMaxCache();

      if (isStatic) {
        return;
      }

      const trigger = ScrollTrigger.create({
        trigger: el,
        start: isNaturalFlow ? 'top 65%' : 'top top',
        end: isNaturalFlow ? 'bottom 35%' : 'bottom bottom',
        scrub: isNaturalFlow ? false : 0.35,
        invalidateOnRefresh: true,
        onEnter: (self) => {
          setActiveScene(sceneId, chapter);
          onProgressRef.current?.(isNaturalFlow ? 0.05 : self.progress);
        },
        onEnterBack: (self) => {
          setActiveScene(sceneId, chapter);
          onProgressRef.current?.(isNaturalFlow ? 0.5 : self.progress);
        },
        onUpdate: (self) => {
          const globalP = Math.max(0, Math.min(1, window.scrollY / cachedDocMax));
          setSceneScrollProgress(sceneId, self.progress, globalP);
          setActiveScene(sceneId, chapter);
          setGlobalProgressStep(Math.round(globalP * 100));
          onProgressRef.current?.(self.progress);
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: containerRef, dependencies: [isStatic, isNaturalFlow, effectiveLengthVh, sceneId, chapter] },
  );

  if (isNaturalFlow) {
    return (
      <section
        ref={containerRef}
        id={sceneId}
        aria-label={ariaLabel}
        data-scene={sceneId}
        data-tier={isStatic ? 'static' : tier}
        className="relative z-10 w-full border-b border-white/10 bg-[#0B0D10] px-4 pt-24 pb-20 md:px-10 md:pt-28 md:pb-24"
      >
        <div className="mx-auto max-w-6xl">{staticContent}</div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id={sceneId}
      aria-label={ariaLabel}
      data-scene={sceneId}
      data-tier={tier}
      data-scroll-length-vh={effectiveLengthVh}
      style={{ height: `${effectiveLengthVh + 100}vh` }}
      className="relative z-10 w-full pointer-events-none"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none">
        {children}
      </div>
    </section>
  );
}
