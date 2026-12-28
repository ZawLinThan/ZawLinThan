import ControlHint from "../ControlHint";
import * as Tabs from "@radix-ui/react-tabs";
import * as Popover from "@radix-ui/react-popover";
import Dropdown from "../Dropdown";
import ActionIcon from "../ActionIcon";
import Arrow from "../Arrow";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import map from "../../data/georgiaTech.json";
import { walk, paths, points, stops, kinds, type Kind } from "../../data/walking";

import { consolidate, type Wire } from "../../data/campus";

const stopOptions = stops.map(({ name }, i) => ({
  value: String(i),
  label: name,
}));
const sites = stops.map((stop) => points[stop.doors[0]]);
// Simulate straight cable spans between mapped entrances. Include each
// site's three nearest neighbours plus any links needed for connectivity.
const spans = sites
  .flatMap(([x, y], a) =>
    sites.slice(a + 1).map(([u, v], j) => ({
      a,
      b: a + j + 1,
      meters: Math.round(Math.hypot(x - u, y - v)),
    })),
  )
  .sort((a, b) => a.meters - b.meters);
const network = new Set(consolidate(spans, sites.length));
sites.forEach((_, i) =>
  spans
    .filter((e) => e.a === i || e.b === i)
    .slice(0, 3)
    .forEach((e) => network.add(e)),
);
const tree = consolidate([...network], sites.length);
const total = (edges: Wire[]) => edges.reduce((sum, e) => sum + e.meters, 0);
const original = total([...network]);
const line = (edge: Wire) => "M" + sites[edge.a] + "L" + sites[edge.b];

function PowerGrid() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const finished = step === tree.length;
  const chosen = tree.slice(0, step);
  const current = chosen.at(-1);
  const length = total(chosen);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStep(step + 1);
      if (step + 1 === tree.length) setPlaying(false);
    }, 520);
    return () => clearInterval(timer);
  }, [playing, step]);
  function seek(value: number) {
    setPlaying(false);
    setStep(value);
  }
  function play() {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (
      !finished &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      seek(tree.length);
      return;
    }
    if (finished) setStep(0);
    setPlaying(true);
  }
  return (
    <div className="gt-walk power">
      <div className="power-caption">
        <strong>Georgia Tech</strong>
        <span>Simulated power grid</span>
      </div>
      <svg
        className="power-map"
        viewBox="520 310 965 820"
        role="img"
        aria-label={`${sites.length} campus buildings, ${step} of ${tree.length} connections selected`}
      >
        <CampusPaths />
        {[...network].map((e) => (
          <path
            key={line(e)}
            d={line(e)}
            className="power-wire"
            opacity={step || playing ? 0.24 : 1}
          />
        ))}
        {chosen.map((e) => (
          <path
            key={line(e)}
            d={line(e)}
            className="power-kept"
            pathLength={1}
          />
        ))}
        {stops.map(({ name }, i) => {
          const active = current && (current.a === i || current.b === i);
          return (
            <circle
              key={name}
              cx={sites[i][0]}
              cy={sites[i][1]}
              r={active ? 13 : 9}
              fill={active ? "var(--accent)" : "var(--gt-dot)"}
              stroke="var(--gt-ring)"
              strokeWidth="4"
            >
              <title>{name}</title>
            </circle>
          );
        })}
      </svg>
      <div className="power-caption">
        <strong>
          {step || playing
            ? `${step} / ${tree.length} kept`
            : `${network.size} wires`}
        </strong>
        <span className="meta-row">
          <span>{step || playing ? length : original} m</span>
          {finished && <span>{original - length} m saved</span>}
        </span>
      </div>
      <input
        type="range"
        aria-label="Kruskal connections selected"
        min={0}
        max={tree.length}
        value={step}
        onChange={(e) => seek(Number(e.target.value))}
      />
      <p className="meta-row" aria-live={playing ? "off" : "polite"}>
        {current ? (
          <>
            <span>
              {stops[current.a].name} to {stops[current.b].name}
            </span>
            <span>{current.meters} m</span>
          </>
        ) : (
          "Drag the slider to inspect each connection."
        )}
      </p>
      <div className="power-actions">
        <button className="mode-btn" onClick={play}>
          {playing
            ? "Pause"
            : finished
              ? "Replay"
              : step
                ? "Resume"
                : "Reduce wiring"}
        </button>
        {!finished && (
          <button className="mode-btn" onClick={() => seek(tree.length)}>
            Finish
          </button>
        )}
        <button
          className="mode-btn"
          disabled={!step && !playing}
          onClick={() => seek(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
// Stream the large path data after the layout so it cannot shift the hero.
export function CampusMapDefinitions() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      style={{ position: "absolute" }}
    >
      <defs>
        <g id="campus-paths">
          <CampusPaths />
        </g>
      </defs>
    </svg>
  );
}

function CampusPaths() {
  return (
    <g>
      {" "}
      <path d={map.grass} fill="var(--gt-grass)" />
      <path d={map.water} fill="var(--gt-water)" />
      <path
        d={map.roads}
        fill="none"
        stroke="var(--gt-roads)"
        strokeWidth="8"
      />
      <path
        d={map.blocks}
        fill="var(--gt-blocks)"
        stroke="var(--gt-outline)"
        strokeWidth="1.1"
      />
      <path d={paths} fill="none" stroke="var(--gt-paths)" strokeWidth="4" />
    </g>
  );
}
type View = { cx: number; cy: number; width: number };
type Pixel = { x: number; y: number };
const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));
function move(
  view: View,
  scale: number,
  at: Pixel,
  delta: Pixel = { x: 0, y: 0 },
) {
  const width = clamp(view.width * scale, 120, 1480);
  return {
    width,
    cx: clamp(
      view.cx + at.x * (view.width - width) - delta.x * view.width,
      180 + width / 2,
      1660 - width / 2,
    ),
    cy: clamp(
      view.cy + at.y * (view.width - width) - delta.y * view.width,
      120 + width * 0.3,
      1210 - width * 0.3,
    ),
  };
}
const middle = { x: 0, y: 0 };
function gesture(pointers: Map<number, Pixel>) {
  const [a, b = a] = pointers.values();
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
    size: Math.max(0.01, Math.hypot(a.x - b.x, a.y - b.y)),
  };
}

function useCamera(bounds: View & { span: number }) {
  const [mapElement, setMapElement] = useState<HTMLDivElement | null>(null);
  const [pixels, setPixels] = useState(550);
  // Reserve space for the floating controls and endpoint radius on narrow maps.
  const fit = useMemo(() => {
    const w = Math.max(240, pixels);
    const width = Math.max(
      bounds.width,
      bounds.span * 1.4,
      (bounds.span * w) / (w - 88),
    );
    const inset = Math.max(0, 64 - w * (0.5 - (0.5 * bounds.span) / width));
    return { ...bounds, width, cx: bounds.cx + (width * inset) / w };
  }, [bounds, pixels]);
  const [custom, setCustom] = useState<View | null>(null);
  const pointers = useRef(new Map<number, Pixel>());
  const dragged = useRef(false);
  const view = custom ?? fit;
  function zoom(scale: number) {
    setCustom(move(view, scale, middle));
  }
  useEffect(() => {
    if (!mapElement) return;
    const el = mapElement;
    const observer = new ResizeObserver(() => setPixels(el.clientWidth));
    observer.observe(el);
    function wheel(event: WheelEvent) {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const at = {
        x: (event.clientX - rect.left) / rect.width - 0.5,
        y: (event.clientY - rect.top) / rect.width - 0.3,
      };
      setCustom((prev) =>
        move(prev ?? fit, Math.exp(clamp(event.deltaY * 0.01, -0.4, 0.4)), at),
      );
    }
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      observer.disconnect();
      el.removeEventListener("wheel", wheel);
    };
  }, [fit, mapElement]);
  function location(e: React.PointerEvent) {
    const r = e.currentTarget.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) / r.width - 0.5,
      y: (e.clientY - r.top) / r.width - 0.3,
    };
  }
  function end(e: React.PointerEvent) {
    pointers.current.delete(e.pointerId);
  }
  const handlers = {
    onPointerDown(e: React.PointerEvent) {
      if (e.button !== 0) return;
      if (!pointers.current.size) dragged.current = false;
      else dragged.current = true;
      pointers.current.set(e.pointerId, location(e));
      (e.target as Element).setPointerCapture(e.pointerId);
    },
    onPointerMove(e: React.PointerEvent) {
      const active = pointers.current;
      const last = active.get(e.pointerId);
      if (!last) return;
      const next = location(e);
      if (
        !dragged.current &&
        Math.hypot(next.x - last.x, next.y - last.y) * pixels < 5
      )
        return;
      dragged.current = true;
      const before = gesture(active);
      active.set(e.pointerId, next);
      const after = gesture(active);
      setCustom((prev) =>
        move(prev ?? fit, before.size / after.size, after, {
          x: after.x - before.x,
          y: after.y - before.y,
        }),
      );
    },
    onPointerUp: end,
    onPointerCancel: end,
    onLostPointerCapture: end,
    onClickCapture(e: React.MouseEvent) {
      if (e.detail && dragged.current) e.stopPropagation();
    },
    onKeyDown(e: React.KeyboardEvent) {
      const offsets: Record<string, Pixel> = {
        ArrowLeft: { x: 0.12, y: 0 },
        ArrowRight: { x: -0.12, y: 0 },
        ArrowUp: { x: 0, y: 0.12 },
        ArrowDown: { x: 0, y: -0.12 },
      };
      if (offsets[e.key]) setCustom(move(view, 1, middle, offsets[e.key]));
      else if (e.key === "+" || e.key === "=") zoom(0.7);
      else if (e.key === "-") zoom(1 / 0.7);
      else if (e.key === "Home") setCustom(null);
      else return;
      e.preventDefault();
    },
  };
  return {
    mapElement,
    setMapElement,
    handlers,
    pixels,
    view,
    zoom,
    reset: () => setCustom(null),
  };
}

const symbols: Record<Kind, string> = {
  Stairs: "M2 19h5v-5h5V9h5V4h5",
  Crossings: "M3 4h18M3 20h18M5 8v8m5-8v8m5-8v8m5-8v8",
  Bridges: "M2 11h20M4 19a8 6 0 0 1 16 0M5 7v4m14-4v4",
  Inclines: "M2 19h20V6ZM3 12l10-7m-5 0h5v5",
  Construction: "M3 7h18v8H3zM6 15v5m12-5v5M4 14l6-7m0 8 6-8m0 8 5-6",
};
const descriptions: Record<Kind, string> = {
  Stairs: "Mapped stair flights",
  Crossings: "Pedestrian crossings",
  Bridges: "Pedestrian bridges",
  Inclines: "Mapped slopes in either direction. Grade unknown.",
  Construction: "Footway tagged for construction. Current status unverified.",
};
function SymbolIcon({ kind }: { kind: Kind }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={symbols[kind]} />
    </svg>
  );
}
function duration(meters: number) {
  return Math.max(1, Math.round(meters / 80));
}
function WalkingMap({ detail }: { detail: boolean }) {
  const [traceRoute, setTraceRoute] = useState(detail);
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(1);
  const [lastMarker, setLastMarker] = useState<Kind | null>(null);
  const [avoid, setAvoid] = useState<Kind[]>(["Stairs"]);
  const fastest = useMemo(() => walk(from, to), [from, to]);
  const preferred = useMemo(
    () => (avoid.length ? walk(from, to, avoid) : fastest),
    [from, to, avoid, fastest],
  );
  const { route, meters } = preferred;
  const count = (trip: typeof fastest) =>
    trip.obstacles.filter((o) => avoid.includes(o.kind)).length;
  const remaining = count(preferred);
  const saved = count(fastest) - remaining;
  const avoidedTypes = avoid.filter((k) =>
    fastest.obstacles.some((o) => o.kind === k),
  );
  const extraMinutes = duration(meters) - duration(fastest.meters);

  const combined = [...route, ...fastest.route];
  const xs = combined.map((p) => p[0]),
    ys = combined.map((p) => p[1]);
  const left = Math.min(...xs),
    top = Math.min(...ys),
    right = Math.max(...xs),
    bottom = Math.max(...ys);

  const { mapElement, setMapElement, handlers, reset, zoom, view, pixels } =
    useCamera(
      useMemo(
        () => ({
          cx: (left + right) / 2,
          cy: (top + bottom) / 2,
          span: right - left,
          width: Math.max(470, (bottom - top) * 2.35),
        }),
        [left, right, top, bottom],
      ),
    );
  const { width, cx, cy } = view;
  // Keep the dash and path in SVG units so the trace reaches B at 100%.
  // Convert only the stroke thickness from screen pixels.
  const unitsPerPixel = width / Math.max(1, pixels);
  const routePoints = route.join(" ");
  const height = width * 0.6,
    x = cx - width / 2,
    y = cy - height / 2;

  // Match the SVG's 5:3 viewport even before ResizeObserver measures it.
  function markerPosition(left: number, top: number) {
    return {
      left: (left / pixels) * 100 + "%",
      top: (top / (pixels * 0.6)) * 100 + "%",
    };
  }

  function toggle(kind: Kind, marker = false) {
    setTraceRoute(true);
    setLastMarker(marker ? kind : null);
    setAvoid((old) =>
      old.includes(kind) ? old.filter((k) => k !== kind) : [...old, kind],
    );
    reset();
    setSelected(null);
  }
  const [selected, setSelected] = useState<number | null>(null);
  // Collapse adjacent flights at overview scale. Zooming in separates them.
  const markers: { left: number; top: number; kind: Kind }[] = [];
  for (const { kind, at } of [...preferred.obstacles, ...fastest.obstacles]) {
    const left = ((at[0] - x) * pixels) / width,
      top = ((at[1] - y) * pixels) / width;
    if (left < 12 || left > pixels - 12 || top < 12 || top > pixels * 0.6 - 12)
      continue;
    if (markers.some((m) => Math.hypot(m.left - left, m.top - top) < 26))
      continue;
    markers.push({ left, top, kind });
  }
  const swap = () => {
    setTraceRoute(true);
    reset();
    setFrom(to);
    setTo(from);
  };
  function choose(i: number, start: boolean) {
    setTraceRoute(true);
    setLastMarker(null);
    if (i === (start ? to : from)) swap();
    else if (start) setFrom(i);
    else setTo(i);
    reset();
    setSelected(null);
  }
  function picker(start: boolean) {
    return (
      <div className="gt-endpoint">
        <span aria-hidden="true">{start ? "A" : "B"}</span>
        <Dropdown
          label={start ? "From" : "To"}
          value={String(start ? from : to)}
          options={stopOptions}
          onValueChange={(value) => choose(Number(value), start)}
        />
      </div>
    );
  }
  return (
    <div className="gt-walk">
      <div className="gt-pickers">
        {picker(true)}
        <ControlHint>
          <button onClick={swap} aria-label="Swap start and destination">
            <ActionIcon name="swap" />
          </button>
        </ControlHint>
        {picker(false)}
      </div>
      <div className="gt-map-frame">
        <div
          className="gt-plan"
          ref={setMapElement}
          {...handlers}
          tabIndex={0}
          role="group"
          aria-label="Georgia Tech map. Arrow keys pan, plus and minus zoom, Home fits the route."
        >
          <svg
            viewBox={[x, y, width, height].join(" ")}
            aria-hidden="true"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            {detail ? <CampusPaths /> : <use href="#campus-paths" />}
            {saved > 0 && (
              <polyline
                points={fastest.route.join(" ")}
                stroke="var(--gt-baseline)"
                strokeWidth="4"
                strokeDasharray="6 7"
                vectorEffect="non-scaling-stroke"
                fill="none"
              />
            )}
            <polyline
              key={"outline-" + from + "-" + to + "-" + avoid.join()}
              points={routePoints}
              className={traceRoute ? "drive" : "initial-route"}
              pathLength="1"
              stroke="var(--gt-route-outline)"
              strokeWidth={6.5 * unitsPerPixel}
              fill="none"
            />
            <polyline
              key={from + "-" + to + "-" + avoid.join()}
              points={routePoints}
              className={traceRoute ? "drive" : "initial-route"}
              pathLength="1"
              stroke="var(--gt-route)"
              strokeWidth={5 * unitsPerPixel}
              fill="none"
            />
            {!traceRoute && (
              <g className="route-traveler" fill="none" strokeDasharray="0 2">
                {/* One round dash on the same path keeps the dot exactly at the tip. */}
                <polyline
                  points={routePoints}
                  pathLength="1"
                  stroke="white"
                  strokeWidth={15 * unitsPerPixel}
                />
                <polyline
                  points={routePoints}
                  pathLength="1"
                  stroke="var(--gt-route)"
                  strokeWidth={11 * unitsPerPixel}
                />
              </g>
            )}
          </svg>
          {markers.map(({ left, top, kind }, i) => (
            <button
              key={i + kind}
              className="gt-feature"
              style={markerPosition(left, top)}
              aria-pressed={avoid.includes(kind)}
              aria-label={"Avoid " + kind.toLowerCase()}
              title={descriptions[kind] + " Click to toggle avoidance."}
              onClick={() => toggle(kind, true)}
            >
              <SymbolIcon kind={kind} />
            </button>
          ))}
          {stops.map(({ name, doors }, i) => {
            const marker = i === from ? "A" : i === to ? "B" : "";
            const [mx, my] =
              i === from
                ? route[0]
                : i === to
                  ? route[route.length - 1]
                  : points[doors[0]];
            const left = ((mx - x) * pixels) / width,
              top = ((my - y) * pixels) / width;
            if (
              left < 4 ||
              left > pixels - 4 ||
              top < 4 ||
              top > pixels * 0.6 - 4
            )
              return null;
            const half = Math.min(94, pixels / 2 - 5);
            const open = selected === i;
            const above = top >= pixels * 0.3;
            return (
              <Popover.Root
                key={name}
                open={open}
                onOpenChange={(show) =>
                  setSelected((current) =>
                    show ? i : current === i ? null : current,
                  )
                }
              >
                <Popover.Trigger
                  className="gt-stop"
                  style={markerPosition(left, top)}
                  aria-label={
                    name +
                    (marker === "A"
                      ? ", current start"
                      : marker === "B"
                        ? ", current destination"
                        : "")
                  }
                >
                  <span
                    className="gt-dot"
                    data-destination={marker === "B" || undefined}
                  >
                    {marker}
                  </span>
                  <span
                    aria-hidden="true"
                    className="gt-tip"
                    style={{
                      left:
                        14 + clamp(left, half + 4, pixels - half - 4) - left,
                      top: top < 50 ? 32 : -32,
                    }}
                  >
                    {name}
                  </span>
                </Popover.Trigger>
                <Popover.Content
                  aria-label={name}
                  className="gt-popup"
                  side={above ? "top" : "bottom"}
                  sideOffset={4}
                  collisionBoundary={mapElement}
                  collisionPadding={4}
                  updatePositionStrategy="always"
                  onPointerDown={(e) => e.stopPropagation()}
                  onCloseAutoFocus={(e) => {
                    if (document.activeElement === mapElement)
                      e.preventDefault();
                  }}
                >
                  <strong>{name}</strong>
                  <button
                    onClick={() => {
                      choose(i, true);
                      mapElement?.focus({ preventScroll: true });
                    }}
                  >
                    Start here
                  </button>
                  <button
                    onClick={() => {
                      choose(i, false);
                      mapElement?.focus({ preventScroll: true });
                    }}
                  >
                    Go here
                  </button>
                </Popover.Content>
              </Popover.Root>
            );
          })}
        </div>
        <div className="gt-controls">
          <ControlHint>
            <button
              aria-label="Zoom in"

              disabled={width <= 120}
              onClick={() => zoom(0.7)}
            >
              +
            </button>
          </ControlHint>
          <ControlHint>
            <button
              aria-label="Zoom out"

              disabled={width >= 1480}
              onClick={() => zoom(1 / 0.7)}
            >
              −
            </button>
          </ControlHint>
          <ControlHint>
            <button aria-label="Fit route" onClick={reset}>
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" />
                <circle cx="12" cy="12" r="2" />
              </svg>
            </button>
          </ControlHint>
        </div>
      </div>
      <div className="gt-tools">
        <details className="gt-filters">
          <summary>
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M3 7h3m6 0h9M3 17h9m6 0h3" />
              <circle cx="9" cy="7" r="3" />
              <circle cx="15" cy="17" r="3" />
            </svg>
            <span>
              {avoid.length === 0
                ? "Route options"
                : avoid.length > 2
                  ? "Avoiding " + avoid.length + " features"
                  : "Avoiding " + avoid.join(", ").toLowerCase()}
            </span>
          </summary>
          <div
            className="gt-options"
            role="group"
            aria-label="Avoid on this walk"
          >
            {kinds.map((kind) => (
              <label key={kind} title={descriptions[kind]}>
                <input
                  type="checkbox"
                  checked={avoid.includes(kind)}
                  onChange={() => toggle(kind)}
                />
                <SymbolIcon kind={kind} />
                {kind}
              </label>
            ))}
          </div>
        </details>
      </div>
      <div className="gt-comparison" role="status">
        {lastMarker && (
          <p className="meta-row">
            <span>{descriptions[lastMarker]}</span>
            <span>
              {avoid.includes(lastMarker) ? "Avoidance on" : "Avoidance off"}
            </span>
          </p>
        )}
        {saved > 0 && (
          <div className="gt-baseline">
            Fastest{" "}
            <strong className="meta-row">
              <span>{fastest.meters} m</span>
              <span>~{duration(fastest.meters)} min</span>
            </strong>
          </div>
        )}
        <div>
          {avoid.length ? "Preferred" : "Fastest"}{" "}
          <strong className="meta-row">
            <span>{meters} m</span>
            <span>~{duration(meters)} min</span>
          </strong>
        </div>
        <p className="meta-row">
          {saved > 0 ? (
            <>
              <span>{`${saved} ${avoidedTypes.length === 1 && avoidedTypes[0] === "Stairs" ? "stair segment" : "obstacle"}${saved === 1 ? "" : "s"} avoided`}</span>
              <span>+{meters - fastest.meters} m</span>
              {extraMinutes > 0 && <span>+{extraMinutes} min</span>}
            </>
          ) : avoid.length ? (
            "Fastest route retained"
          ) : (
            "Select a feature to compare routes."
          )}
          {remaining > 0 && (
            <span>{remaining} unavoidable on mapped paths</span>
          )}
        </p>
      </div>
      {lastMarker !== "Construction" &&
        (avoid.includes("Construction") ||
          markers.some((m) => m.kind === "Construction")) && (
          <small>{descriptions.Construction}</small>
        )}
      <div className="gt-stats">
        <span>No live closure data</span>
        <a href="https://www.openstreetmap.org/copyright">
          © OpenStreetMap contributors
        </a>
      </div>
    </div>
  );
}
export default function CampusDemo({ detail = false }: { detail?: boolean }) {
  const [grid, setGrid] = useState(false);
  return (
    <Tabs.Root
      asChild
      value={grid ? "power" : "walking"}
      onValueChange={(value) => setGrid(value === "power")}
    >
      <section
        className={"campus-demo" + (detail ? " expanded-demo" : "")}
        aria-label="WaddleWorks interactive demo"
      >
        <div data-project-preview={detail ? "" : undefined}>
          {grid ? (
            <PowerGrid />
          ) : (
            <>
              <div className="demo-caption">
                <Link to="/projects/waddleworks">
                  WaddleWorks <Arrow />
                </Link>
                <span>Walking routes at Georgia Tech</span>
              </div>
              <WalkingMap detail={detail} />
            </>
          )}
        </div>
        {detail ? (
          <div className="demo-notes">
            <Tabs.List className="demo-tabs" aria-label="WaddleWorks view">
              <Tabs.Trigger className="mode-btn" value="walking">
                Walking
              </Tabs.Trigger>
              <Tabs.Trigger className="mode-btn" value="power">
                Power grid
              </Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content value="power">
              <h2>Keep every building connected</h2>
              <p>
                Reduce the wiring to see Kruskal’s algorithm select the shortest
                available wire that connects two separate groups. The green
                lines connect all {sites.length} buildings with {tree.length}{" "}
                wires.
              </p>
              <p>
                That saves cable, but it also removes every backup path. A
                single break would split this network.
              </p>
            </Tabs.Content>
            <Tabs.Content value="walking">
              <h2>Walk across Georgia Tech</h2>
              <p>
                Select a dot on the map, then choose “Start here” or “Go here”.
                Choose what to avoid or tap an orange marker. My version of
                Dijkstra’s algorithm minimizes encounters with those features
                first, then chooses the fastest walk.
              </p>
              <p>
                The dashed line shows the fastest route when a detour helps. If
                every path crosses an obstacle, the gold route keeps those
                encounters to a minimum. Times assume 80 metres per minute.
              </p>
            </Tabs.Content>
            <small>
              Interactive adaptation of my Java project. Cable lengths are
              straight-line estimates between mapped entrances. The wiring is
              simulated.
            </small>
          </div>
        ) : null}
      </section>
    </Tabs.Root>
  );
}

export function CampusPreview() {
  const route = useMemo(() => walk(0, 1, ["Stairs"]).route, []);
  return (
    <svg
      className="gt-walk"
      viewBox="580 590 648 360"
      width="100%"
      style={{ display: "block", background: "var(--gt-land)" }}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <CampusPaths />
      <polyline
        points={route.join(" ")}
        fill="none"
        stroke="var(--gt-route-outline)"
        strokeWidth="13"
      />
      <polyline
        points={route.join(" ")}
        fill="none"
        stroke="var(--gt-route)"
        strokeWidth="9"
      />
      {[route[0], route[route.length - 1]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="23" fill="#10243a" stroke="white" strokeWidth="4" />
          <text
            y="8"
            textAnchor="middle"
            fill="white"
            fontWeight="700"
            fontSize="24"
          >
            {i ? "B" : "A"}
          </text>
        </g>
      ))}
      <rect x="580" y="916" width="276" height="34" fill="var(--gt-land)" />
      <text x="592" y="939" fill="var(--ink)" fontSize="19">
        © OpenStreetMap contributors
      </text>
    </svg>
  );
}
