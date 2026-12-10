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

/**
 * Pins and scrubs a scene purely as a function of native scroll progress via GSAP ScrollTrigger.
 * Multiplies scroll length by 0.6 on viewports < 768px and degrades cleanly to stacked Static flow.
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
  const effectiveLengthVh = isMobileViewport ? Math.round(lengthVh * 0.6) : lengthVh;

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      if (isStatic) {
        ScrollTrigger.refresh();
        return;
      }

      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        invalidateOnRefresh: true,
        onEnter: () => setActiveScene(sceneId, chapter),
        onEnterBack: () => setActiveScene(sceneId, chapter),
        onUpdate: (self) => {
          const docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const globalP = Math.max(0, Math.min(1, window.scrollY / docMax));
          setSceneScrollProgress(sceneId, self.progress, globalP);
          setActiveScene(sceneId, chapter);
          setGlobalProgressStep(Math.round(globalP * 100));
          onProgressRef.current?.(self.progress);
        },
      });

      ScrollTrigger.refresh();

      return () => {
        trigger.kill();
      };
    },
    { scope: containerRef, dependencies: [isStatic, effectiveLengthVh, sceneId, chapter] },
  );

  if (isStatic) {
    return (
      <section
        ref={containerRef}
        id={sceneId}
        aria-label={ariaLabel}
        data-scene={sceneId}
        data-tier="static"
        className="relative z-10 w-full border-b border-white/10 bg-[#0B0D10] px-4 pt-24 pb-16 md:px-10 md:pt-28 md:pb-24"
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
