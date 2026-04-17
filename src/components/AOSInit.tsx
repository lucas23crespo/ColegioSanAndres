"use client";

import { useEffect } from "react";

export default function AOSInit() {
  useEffect(() => {
    // Dynamically import AOS to avoid SSR issues
    const initAOS = async () => {
      const AOS = (await import("aos")).default;
      await import("aos/dist/aos.css");
      AOS.init({
        duration: 420,
        easing: "ease-out",
        once: true,
        offset: 80,
        delay: 0,
      });
    };
    initAOS();
  }, []);

  return null;
}
