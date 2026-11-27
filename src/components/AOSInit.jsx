"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AOSInit() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      disable: prefersReducedMotion,
    });

    // Sync AOS element offsets whenever GSAP ScrollTrigger recalculates pinned spacers
    const handleRefresh = () => {
      AOS.refresh();
    };

    ScrollTrigger.addEventListener("refresh", handleRefresh);

    const timer = setTimeout(() => {
      AOS.refresh();
    }, 300);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.removeEventListener("refresh", handleRefresh);
    };
  }, []);

  return null;
}
