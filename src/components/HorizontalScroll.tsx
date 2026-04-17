"use client";

import { useLayoutEffect, useRef, Children, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function HorizontalScroll({ children }: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const panelCount = Children.count(children);

  useLayoutEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let ctx: any = null;

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const outer = outerRef.current;
      const track = trackRef.current;
      if (!outer || !track) return;

      ctx = gsap.context(() => {
        const totalScrollDist = () => track.scrollWidth - window.innerWidth;

        gsap.to(track, {
          x: () => -totalScrollDist(),
          ease: "none",
          scrollTrigger: {
            trigger: outer,
            pin: true,
            scrub: 1.1,
            invalidateOnRefresh: true,
            end: () => `+=${totalScrollDist()}`,
            onUpdate: (self) => {
              // Update a CSS variable so child components can react
              document.documentElement.style.setProperty(
                "--scroll-progress",
                String(self.progress)
              );
            },
          },
        });

        ScrollTrigger.refresh();
      });
    };

    init();

    return () => ctx?.revert();
  }, []);

  return (
    <div ref={outerRef} className="h-scroll-outer">
      <div
        ref={trackRef}
        className="h-scroll-track"
        style={{ width: `${panelCount * 100}vw` }}
      >
        {children}
      </div>
    </div>
  );
}
