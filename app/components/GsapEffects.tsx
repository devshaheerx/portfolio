"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// GSAP drives the hero entrance, the scroll progress bar and the experience timeline.
// ScrollTrigger makes the scroll effects work in every browser, including Safari and Firefox.
export default function GsapEffects() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".hero-in > *", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.09 })
        .fromTo(".board-in", { autoAlpha: 0, y: 28, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1 }, 0.25);

      gsap.fromTo(
        ".scroll-progress",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
      );

      gsap.fromTo(
        ".timeline-fill",
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 75%", end: "bottom 60%", scrub: 0.5 } },
      );
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set([".hero-in > *", ".board-in"], { autoAlpha: 1, clearProps: "transform" });
      gsap.set(".timeline-fill", { scaleY: 1 });
    });
  });

  return null;
}
