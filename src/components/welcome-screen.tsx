import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";
import { useEffect, useRef, useState, type PointerEventHandler } from "react";
import "./welcome-screen.css";

const artwork = (photo: string) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1000&q=85`;

const works: WorksWheelItem[] = [
  {
    title: "Stellar Nursery",
    image: artwork("photo-1462331940025-496dfbfc7564"),
  },
  {
    title: "Deep Space",
    image: artwork("photo-1475274047050-1d0c0975c63e"),
  },
  {
    title: "Milky Way",
    image: artwork("photo-1519681393784-d120267933ba"),
  },
  {
    title: "Cosmic Light",
    image: artwork("photo-1419242902214-272b3f66ee7a"),
  },
  {
    title: "Blue Horizon",
    image: artwork("photo-1451187580459-43490279c0fa"),
  },
  {
    title: "Planetary Drift",
    image: artwork("photo-1464802686167-b939a6910659"),
  },
  {
    title: "Night Sky",
    image: artwork("photo-1475274047050-1d0c0975c63e"),
  },
  {
    title: "Orbit",
    image: artwork("photo-1446776811953-b23d57bd21aa"),
  },
  {
    title: "Galactic Vista",
    image: artwork("photo-1465101046530-73398c7f28ca"),
  },
];

export interface WelcomeScreenProps {
  onEnter: () => void;
  onBeginEnter?: () => void;
  onPointerDownCapture?: PointerEventHandler<HTMLElement>;
}

export function WelcomeScreen({ onEnter, onBeginEnter, onPointerDownCapture }: WelcomeScreenProps) {
  const [entering, setEntering] = useState(false);
  const onEnterRef = useRef(onEnter);

  useEffect(() => {
    onEnterRef.current = onEnter;
  }, [onEnter]);

  useEffect(() => {
    if (!entering) return;
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 800;
    const timer = window.setTimeout(() => onEnterRef.current(), delay);
    return () => window.clearTimeout(timer);
  }, [entering]);

  function enterOrbit() {
    if (entering) return;
    onBeginEnter?.();
    setEntering(true);
  }

  return (
    <main
      className={`astro-welcome ${entering ? "astro-welcome--entering" : ""}`}
      onPointerDownCapture={onPointerDownCapture}
    >
      <div className="astro-welcome__stars" aria-hidden="true" />
      <div className="astro-welcome__glow" aria-hidden="true" />

      <div className="astro-welcome__wordmark">
        <span aria-hidden="true">✦</span>
        <span>Comfort Orbit</span>
      </div>

      <WorksWheel
        items={works}
        label="Astro"
        aria-label="Explore the Astro universe"
        className="astro-welcome__wheel"
      />
      <div className="astro-welcome__singularity" aria-hidden="true">
        <span className="astro-welcome__lens" />
        <span className="astro-welcome__disk astro-welcome__disk--back" />
        <span className="astro-welcome__disk astro-welcome__disk--front" />
        <span className="astro-welcome__event-horizon" />
      </div>

      <div className="astro-welcome__copy">
        <p className="astro-welcome__eyebrow">Your own little corner of space</p>
        <h1>Lost in the stars. Found in yourself.</h1>
        <button className="astro-welcome__enter" type="button" onClick={enterOrbit}>
          Enter your orbit <span aria-hidden="true">→</span>
        </button>
        <p className="astro-welcome__hint">Scroll or drag to explore</p>
      </div>
    </main>
  );
}
