"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenis } from "@/lib/smoothScroll";

/**
 * Inertial page scroll. Wheel and trackpad input glides to rest instead of
 * stepping, and every scroll-driven scene (the city flight, the bottle menu)
 * reads that eased position, so they move with it. Lenis runs on GSAP's
 * ticker so ScrollTrigger and the scroll update in the same frame.
 * Touch keeps native momentum; reduced motion keeps native scroll.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const showDetail = (hash: string) => {
      if (!hash.startsWith("#detail-")) return;
      const row = document.getElementById(hash.slice(1));
      if (row instanceof HTMLDetailsElement) row.open = true;
    };
    const expandFromLink = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element)?.closest<HTMLAnchorElement>('a[href^="#detail-"]');
      if (link) showDetail(link.hash);
    };
    const expandOnHash = () => showDetail(window.location.hash);
    expandOnHash();
    window.addEventListener("hashchange", expandOnHash);
    document.addEventListener("click", expandFromLink);
    const cleanup = () => {
      window.removeEventListener("hashchange", expandOnHash);
      document.removeEventListener("click", expandFromLink);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return cleanup;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      autoRaf: false,
      // The city's explore mode uses the wheel to zoom; leave it alone there.
      prevent: (node) => !!node.closest?.(".city-viewport.is-exploring"),
    });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // In-page links glide instead of jumping. `force` lets the open nav menu
    // (which pauses scrolling) still send the page to its target as it closes.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!hash) return;
      const target = hash === "#" ? null : document.getElementById(decodeURIComponent(hash.slice(1)));
      if (hash !== "#top" && !target) return;
      event.preventDefault();
      lenis.scrollTo(hash === "#top" ? 0 : target!, { duration: 1.6, force: true });
      history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);
    // Depth between sections: each oversized ghost word drifts slower than the page.
    const reflect=(event:PointerEvent)=>{
      const panel=(event.target as Element)?.closest?.<HTMLElement>(".bento-card,.work-vial");
      if(!panel)return;
      const box=panel.getBoundingClientRect();
      panel.style.setProperty("--px",event.clientX-box.left+"px");
      panel.style.setProperty("--py",event.clientY-box.top+"px");
    };
    document.addEventListener("pointermove",reflect,{passive:true});
    const drift = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".theme-split > .ghost-word").forEach((word) => {
        gsap.fromTo(
          word,
          { y: 70 },
          {
            y: -70,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: word.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    });
    return () => {
      document.removeEventListener("pointermove",reflect);
      cleanup();
      drift.revert();
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);
  return null;
}
