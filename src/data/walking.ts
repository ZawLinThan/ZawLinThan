// © OpenStreetMap contributors, ODbL https://www.openstreetmap.org/copyright
// Campus extract in local metres from 33.782, -84.409 (east, south).
import map from "./georgiaTech.json" with { type: "json" };
export const { points, stops } = map;
export const paths = map.paths
  .map((line) => "M" + line.map((i) => points[i].join(",")).join(" "))
  .join("");

// OSM way indices by tag: highway=steps, footway=crossing, bridge=yes,
// incline=up/down (excluding steps), construction=footway.
export const kinds = [
  "Stairs",
  "Crossings",
  "Inclines",
  "Bridges",
  "Construction",
] as const;
export type Kind = (typeof kinds)[number];
const features = new Map<number, Kind>();
for (const kind of kinds)
  for (const index of map.features[kind]) features.set(index, kind);
// Standalone highway=crossing nodes outside tagged crossing ways.
const crossings = new Set(map.crossings);
type Edge = { next: number; length: number; kind?: Kind };
const graph = points.map((): Edge[] => []);
map.paths.forEach((line, index) => {
  const kind = features.get(index);
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1],
      b = line[i];
    const length = Math.hypot(
      points[a][0] - points[b][0],
      points[a][1] - points[b][1],
    );
    graph[a].push({ next: b, length, kind });
    graph[b].push({ next: a, length, kind });
  }
});
type Step = {
  id: number;
  kind?: Kind;
  previous?: Step;
  count: number;
  distance: number;
};
const compare = (a: Step, b: Step) =>
  a.count - b.count || a.distance - b.distance;
function result(end: Step) {
  const route: number[][] = [];
  const obstacles: { kind: Kind; at: number[] }[] = [];
  for (let step: Step | undefined = end; step; step = step.previous) {
    const p = points[step.id];
    route.push(p);
    if (step.kind && step.kind !== step.previous?.kind && step.previous) {
      const q = points[step.previous.id];
      obstacles.push({
        kind: step.kind,
        at: crossings.has(step.id) ? p : [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2],
      });
    }
  }
  return {
    route: route.reverse(),
    meters: Math.round(end.distance),
    obstacles: obstacles.reverse(),
  };
}
// WaddleWorks.calculateRoute compares avoided encounters before duration.
// At constant walking speed, metres order routes exactly as duration does.
// Keep the incoming type in the state so a stair flight or bridge split
// into several map edges counts once, regardless of geometry detail.
export function walk(from: number, to: number, avoid: readonly Kind[] = []) {
  const best = new Map<number, Step>();
  const queue: Step[] = [];
  function offer(step: Step) {
    const key =
      step.id * (kinds.length + 1) +
      (step.kind ? kinds.indexOf(step.kind) + 1 : 0);
    const old = best.get(key);
    if (old && compare(old, step) <= 0) return;
    best.set(key, step);
    let low = 0,
      high = queue.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (compare(queue[mid], step) > 0) low = mid + 1;
      else high = mid;
    }
    queue.splice(low, 0, step);
  }
  for (const id of stops[from].doors) offer({ id, count: 0, distance: 0 });
  while (queue.length) {
    const current = queue.pop()!;
    if (stops[to].doors.includes(current.id)) return result(current);
    for (const edge of graph[current.id]) {
      const kind =
        edge.kind ?? (crossings.has(edge.next) ? "Crossings" : undefined);
      const penalty =
        kind && current.kind !== kind && avoid.includes(kind) ? 1 : 0;
      offer({
        id: edge.next,
        kind,
        previous: current,
        count: current.count + penalty,
        distance: current.distance + edge.length,
      });
    }
  }
  throw new Error("Disconnected campus entrance");
}
