"use client";

import "@/lib/rafFallback";
import { scrollToTarget } from "@/lib/smoothScroll";
import {
  Component,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { hero } from "@/lib/content";
import {
  cityJourney,
  signalCityReady,
} from "@/lib/city";
import { prefetchCityModels } from "@/lib/cityModels";
import GlassWordmark from "./GlassWordmark";
import ManhattanMap from "./city/ManhattanMap";

// Load code and cached models concurrently. The page stays interactive.
const CityCanvas = dynamic(
  () =>
    Promise.all([import("./city/CityCanvas"), prefetchCityModels()]).then(([module, buffers]) => {
      module.primeModelCache(buffers);
      return module.default;
    }),
  { ssr: false },
);
class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [settings, setSettings] = useState<{
    mobile: boolean;
    reduced: boolean;
  } | null>(null);
  const [available, setAvailable] = useState(true);
  const [ready, setReady] = useState(false);

  const [inView, setInView] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const reduced = settings?.reduced ?? false;
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => {
    setAvailable(false);
    setReady(true);
    signalCityReady();
  }, []);

  // Moves the camera along the map → skyline path and syncs the overlay copy to it.
  const setJourney = useCallback((p: number) => {
    cityJourney.progress = p;
    const view = viewport.current;
    if (!view) return;

    view.dataset.stage = p > 0.66 ? "skyline" : p > 0.12 ? "descent" : "map";

  }, []);

  // Start the original 3D timeline as soon as the renderer is ready.
  useEffect(() => {
    if (!ready) return;
    const finish = () => {
      cityJourney.reveal = 1;
      setJourney(1);
      setRevealed(true);
    };
    if (!available || reduced) {
      finish();
      return;
    }
    // Linear here: the camera rig eases every move itself (city/CityCanvas).
    const flight = { p: cityJourney.progress };
    const timeline = gsap
      .timeline({ paused: true })
      // A beat while the sheet lifts, then the blueprint extrudes and is printed (city/Blueprint).
      .to(cityJourney, { reveal: 1, duration: 4.6, ease: "none" }, 0.9)
      // The flight to the skyline starts while the last towers print, so the move never stops.
      .to(flight, { p: 1, duration: 3.6, ease: "none", onUpdate: () => setJourney(flight.p) }, 3.7);
    // The 3D render loop steps the timeline, one step per rendered frame.
    let done = false;
    cityJourney.intro = {
      advance: (seconds) => {
        if (done) return;
        timeline.time(timeline.time() + seconds);
        if (timeline.progress() >= 1) {
          done = true;
          cityJourney.intro = null;
          finish();
        }
      },
    };
    return () => {
      cityJourney.intro = null;
      timeline.kill();
    };
  }, [ready, available, reduced, setJourney]);
  useEffect(() => {
    if (revealed) delete document.documentElement.dataset.cityLoading;
  }, [revealed]);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setSettings({ mobile: mobile.matches, reduced: reduced.matches });
    };
    update();
    mobile.addEventListener("change", update);
    reduced.addEventListener("change", update);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2");
    if (!context) { document.documentElement.dataset.glUnavailable=""; onFailure(); }
    else context.getExtension("WEBGL_lose_context")?.loseContext();
    return () => {
      mobile.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, [onFailure]);

  useEffect(() => {
    // A stalled renderer must never gate the headline or contact actions.
    if (!inView || revealed || !available) return;
    const timeout = setTimeout(onFailure, 12400);
    return () => clearTimeout(timeout);
  }, [revealed, available, inView, onFailure]);

  useEffect(() => {
    if (!section.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting),
    );
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={section}
      id="top"
      className="city-journey"
      aria-label="ELXR's New York"
    >
      <div
        ref={viewport}
        className={`city-viewport ${ready ? "is-ready" : ""} ${!available ? "scene-fallback" : ""} ${revealed ? "is-revealed" : ""}`}
        data-stage="map"

      >
        <div className="city-map-fallback">
          {(!revealed && available) && <ManhattanMap />}
        </div>
        {settings && available && (
          <div className={`city-live-scene ${ready ? "is-visible" : ""}`}>
            <SceneBoundary onFailure={onFailure}>
              <CityCanvas
                mobile={settings.mobile}
                reduced={reduced}
                // Pause the flight off screen and resume on return.
                active={inView || !ready}
                onReady={onReady}
                onFailure={onFailure}
              />
            </SceneBoundary>
          </div>
        )}
        <div className="city-vignette" aria-hidden="true" />
        <div className="elxr-reveal">
          <GlassWordmark active={revealed && inView && !reduced} />
          <h1><span className="sr-only">ELXR. </span>{hero.headline}</h1>
          <div className="reveal-actions">
            <a href={hero.primaryCta.href}>{hero.primaryCta.label}</a>
            <a href={hero.secondaryCta.href}>{hero.secondaryCta.label}</a>
          </div>
        </div>
        <div className="city-footer-bar">
          <button
            className="city-scroll-button"
            onClick={() =>
              scrollToTarget(document.getElementById("founder-brands"), { immediate: reduced })
            }
          >
            <span>{hero.nextCue}</span>
            <span className="scroll-arrow" aria-hidden="true">
              ↓
            </span>
          </button>
        </div>

      </div>
    </section>
  );
}
