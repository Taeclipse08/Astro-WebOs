"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";
import "./works-wheel.css";

export interface WorksWheelItem {
  title: string;
  image: string;
  href?: string;
}

export interface WorksWheelProps extends Omit<
  React.ComponentPropsWithoutRef<"section">,
  "children"
> {
  items: WorksWheelItem[];
  label?: string;
  action?: string;
}

const CARD_H = 0.38;
const CARD_MAX_W = 0.42;
const CARD_RATIO = 1.45;
const STEP = 40;
const DRUM = 2.22;
const LENS = 2.7;
const RING_R = 1.14;
const BOW = 1.82;
const TITLE = 0.124;
const INDEX = 0.04;
const CULL = 1.6;
const WHEEL_UNITS = 900;
const DRAG_UNITS = 420;
const SETTLE = 140;
const EASE = 0.12;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));
const lerp = (start: number, end: number, amount: number) =>
  start + (end - start) * amount;
const rad = (degrees: number) => (degrees * Math.PI) / 180;
const bowAt = (drumDeg: number, bow: number) =>
  -bow * (1 - Math.cos(rad(drumDeg)));

type Stage = { w: number; h: number };
type Metrics = {
  cardW: number;
  cardH: number;
  ringR: number;
  ringScale: number;
  drumR: number;
  bow: number;
  depth: number;
  title: number;
  index: number;
};

function place(
  ringDeg: number,
  drumDeg: number,
  ringR: number,
  drumR: number,
  bow: number,
  mix: number,
) {
  return (
    `translateX(${mix * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - mix) * ringDeg}deg) translateY(${-(1 - mix) * ringR}px)` +
    ` rotateX(${mix * drumDeg}deg) translateZ(${mix * drumR}px)`
  );
}

export function WorksWheel({
  items,
  label = "Works '26",
  action = "View",
  className,
  ...props
}: WorksWheelProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const wheelRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const labelRef = React.useRef<HTMLDivElement>(null);
  const titleRef = React.useRef<HTMLDivElement>(null);
  const turn = React.useRef(0);
  const target = React.useRef(0);
  const drag = React.useRef<number | null>(null);
  const settling = React.useRef<ReturnType<typeof window.setTimeout> | null>(null);
  const [active, setActive] = React.useState(0);
  const [stage, setStage] = React.useState<Stage>({ w: 0, h: 0 });
  const [reduced, setReduced] = React.useState(false);

  const count = items.length;
  const last = Math.max(count - 1, 0);

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);

  React.useEffect(() => {
    const element = stageRef.current;
    if (!element) return;

    const read = () =>
      setStage({ w: element.clientWidth, h: element.clientHeight });
    read();
    const observer = new ResizeObserver(read);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const metrics = React.useMemo<Metrics>(() => {
    const { w, h } = stage;
    const widthLimit = w < 600 ? 0.3 : CARD_MAX_W;
    const cardW = Math.min(h * CARD_H * CARD_RATIO, w * widthLimit);
    const cardH = cardW / CARD_RATIO;
    const ringR = cardH * RING_R;
    const ringScale = count
      ? clamp((((2 * Math.PI * ringR) / count) * 0.82) / (cardW || 1), 0.16, 1)
      : 1;

    return {
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR: cardH * DRUM,
      bow: cardH * BOW,
      depth: cardH * LENS,
      title: Math.max(14, cardH * TITLE),
      index: Math.max(10, cardH * INDEX),
    };
  }, [stage, count]);

  const to = React.useCallback(
    (next: number) => {
      target.current = clamp(next, 0, last + 1);
    },
    [last],
  );

  React.useEffect(() => {
    if (!stage.h) return;

    let frame = 0;
    const { ringR, ringScale, drumR, bow } = metrics;
    const draw = () => {
      frame = requestAnimationFrame(draw);
      const gap = target.current - turn.current;
      if (Math.abs(gap) < 0.0005) turn.current = target.current;
      else turn.current += gap * (reduced ? 1 : EASE);

      const current = turn.current;
      const mix = clamp(current, 0, 1);
      const position = Math.max(0, current - 1);

      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateZ(${-mix * drumR}px)`;
      }

      for (let index = 0; index < count; index += 1) {
        const distance = index - position;
        const drumDeg = distance * STEP;
        const card = cardRefs.current[index];
        if (!card) continue;

        card.style.transform = place(
          distance * (360 / count),
          drumDeg,
          ringR,
          drumR,
          bow,
          mix,
        );
        card.style.opacity =
          mix > 0.5 && Math.abs(distance) > CULL ? "0" : "1";
        card.style.zIndex = String(Math.round(100 - Math.abs(distance) * 2));

        const face = card.firstElementChild as HTMLElement | null;
        if (face) face.style.transform = `scale(${lerp(ringScale, 1, mix)})`;
      }

      if (labelRef.current) labelRef.current.style.opacity = String(1 - mix);
      if (titleRef.current) titleRef.current.style.opacity = String(mix);
      const near = clamp(Math.round(position), 0, last);
      setActive((previous) => (previous === near ? previous : near));
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [count, last, metrics, reduced, stage.h]);

  React.useEffect(() => {
    const element = stageRef.current;
    if (!element) return;

    const onWheel = (event: WheelEvent) => {
      const next = target.current + event.deltaY / WHEEL_UNITS;
      if (next > 0 && next < last + 1) event.preventDefault();
      to(next);
      if (settling.current !== null) window.clearTimeout(settling.current);
      settling.current = window.setTimeout(() => {
        to(Math.round(target.current));
      }, SETTLE);
    };

    element.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      element.removeEventListener("wheel", onWheel);
      if (settling.current !== null) window.clearTimeout(settling.current);
    };
  }, [last, to]);

  return (
    <section
      aria-label={label}
      className={cn(
        "bg-background text-foreground relative h-full min-h-[24rem] w-full overflow-hidden select-none",
        className,
      )}
      {...props}
    >
      <div
        ref={stageRef}
        tabIndex={0}
        role="listbox"
        aria-label={label}
        aria-activedescendant={count ? `works-wheel-${active}` : undefined}
        className="focus-visible:outline-foreground absolute inset-0 cursor-grab touch-pan-x outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 active:cursor-grabbing"
        style={{ perspective: `${metrics.depth}px` }}
        onPointerDown={(event) => {
          drag.current = event.clientY;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (drag.current === null) return;
          to(target.current + (drag.current - event.clientY) / DRAG_UNITS);
          drag.current = event.clientY;
        }}
        onPointerUp={() => {
          drag.current = null;
          if (target.current > 1) to(Math.round(target.current));
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") to(Math.round(target.current) + 1);
          else if (event.key === "ArrowUp") to(Math.round(target.current) - 1);
          else return;
          event.preventDefault();
        }}
      >
        <div
          ref={wheelRef}
          className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]"
        >
          {items.map((item, index) => (
            <div
              id={`works-wheel-${index}`}
              key={item.title}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              role="option"
              aria-selected={index === active}
              className="group absolute [backface-visibility:hidden]"
              style={{
                width: metrics.cardW,
                height: metrics.cardH,
                marginLeft: -metrics.cardW / 2,
                marginTop: -metrics.cardH / 2,
              }}
            >
              {item.href ? (
                <a className="works-wheel-card" href={item.href}>
                  <CardFace item={item} action={action} />
                </a>
              ) : (
                <CardFace item={item} action={undefined} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        ref={labelRef}
        className="pointer-events-none absolute inset-0 grid place-items-center tracking-tight"
        style={{ fontSize: metrics.title }}
      >
        {label}
      </div>
      <div
        ref={titleRef}
        className="pointer-events-none absolute top-1/2 left-[8%] -translate-y-1/2 tracking-tight opacity-0"
        style={{ fontSize: metrics.title }}
      >
        {items[active]?.title}
      </div>

      <ol
        className="works-wheel__index text-muted-foreground absolute top-[7.5%] right-[2.5%] text-right leading-[1.75]"
        style={{ fontSize: metrics.index }}
      >
        {items.map((item, index) => (
          <li key={item.title}>
            <button
              type="button"
              onClick={() => to(index + 1)}
              className={cn(
                "works-wheel__index-button focus-visible:outline-foreground cursor-pointer transition-colors outline-none focus-visible:outline-1",
                index === active && "text-foreground font-medium",
              )}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

function CardFace({
  item,
  action,
}: {
  item: WorksWheelItem;
  action?: string;
}) {
  return (
    <span className="bg-muted shadow-foreground/12 relative block size-full overflow-hidden rounded-lg shadow-[0_18px_40px_-18px_var(--tw-shadow-color)]">
      <img
        src={item.image}
        alt={item.title}
        draggable={false}
        className="size-full object-cover"
      />
      {action && (
        <span className="bg-background/80 text-foreground pointer-events-none absolute right-3 bottom-3 flex translate-y-1 items-center gap-1 rounded-full px-2.5 py-1 text-[0.7rem] opacity-0 backdrop-blur-sm transition group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-2.5" aria-hidden="true" />
          {action}
        </span>
      )}
    </span>
  );
}

export default WorksWheel;
