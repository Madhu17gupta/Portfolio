"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/lenis";

/**
 * Inertial scrolling for the whole page, driven by GSAP's ticker so the
 * scrubbed ScrollTrigger timelines stay in step with it frame for frame.
 */
export default function SmoothScroll() {
  useEffect(() => {
    let mounted = true;
    const mm = gsap.matchMedia();

    // matchMedia rather than a one-off check, so switching the system's
    // animation setting takes effect without a reload.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        // Follows the wheel continuously. A fixed duration restarts its easing
        // on every wheel event, which stutters on trackpads.
        lerp: 0.11,
        smoothWheel: true,
        anchors: { duration: 1.1, easing: (t: number) => 1 - Math.pow(1 - t, 3) },
      });

      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);

      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      return () => {
        setLenis(null);
        gsap.ticker.remove(raf);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });

    // Web fonts can swap in late and change section heights, which would leave
    // every trigger below them firing at the wrong place.
    document.fonts?.ready.then(() => {
      if (mounted) ScrollTrigger.refresh();
    });

    return () => {
      mounted = false;
      mm.revert();
    };
  }, []);

  return null;
}
