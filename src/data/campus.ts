// The coordinates follow the illustrated campus. Durations and wire lengths
// are sample data, independent of the Java assignment's input graphs.
const columns = [38, 240, 417, 598, 771, 948, 1119, 1310, 1498];
const rows = [44, 349, 658, 972];
export const junctions = rows.flatMap((y) => columns.map((x) => ({ x, y })));
export const buildings = [
  "Old Hall",
  "Science Center",
  "Arts Hall",
  "Library",
  "Lab",
  "Clock Tower",
  "Auditorium",
  "East Hall",
  "Lake",
  "Café",
  "Dorms",
  "Stadium",
];
export const lake = 8;
export const tolls = new Set([13, 22]);
const width = columns.length;
const roads = junctions.map(() => [] as { to: number; seconds: number }[]);
function road(a: number, b: number, seconds: number) {
  roads[a].push({ to: b, seconds });
  roads[b].push({ to: a, seconds });
}
junctions.forEach((_, i) => {
  const col = i % width;
  if (col < width - 1) road(i, i + 1, i >= 18 && i < 27 ? 30 : 45);
  if (col % 2 === 0 && i + width < junctions.length)
    road(i, i + width, col === 6 ? 40 : 60);
});
function entrance(block: number) {
  return (block < 4 ? width : 2 * width) + 2 * (block % 4) + 1;
}
type Cost = { tolls: number; seconds: number };
function better(a: Cost, b: Cost, avoid: boolean) {
  if (avoid && a.tolls !== b.tolls) return a.tolls < b.tolls;
  return a.seconds < b.seconds;
}
// Dijkstra with the same two-part ordering as WaddleWorks.calculateRoute.
// A linear scan is sufficient for the 36 intersections in the demo.
export function routeTo(block: number, avoid: boolean) {
  const start = entrance(lake),
    goal = entrance(block);
  const costs: Cost[] = junctions.map(() => ({
    tolls: Infinity,
    seconds: Infinity,
  }));
  costs[start] = { tolls: 0, seconds: 0 };
  const previous = new Map<number, number>();
  const pending = new Set(junctions.keys());
  while (pending.size) {
    let current = -1;
    for (const i of pending)
      if (current < 0 || better(costs[i], costs[current], avoid)) current = i;
    if (current === goal) break;
    pending.delete(current);
    for (const { to, seconds } of roads[current]) {
      const candidate = {
        tolls: costs[current].tolls + Number(tolls.has(to)),
        seconds: costs[current].seconds + seconds,
      };
      if (better(candidate, costs[to], avoid)) {
        costs[to] = candidate;
        previous.set(to, current);
      }
    }
  }
  const path = [goal];
  while (previous.has(path[0])) path.unshift(previous.get(path[0])!);
  return { ...costs[goal], path };
}

export type Wire = { a: number; b: number; meters: number };
export const wires: Wire[] = [];
buildings.forEach((_, a) => {
  if (a % 4 < 3) wires.push({ a, b: a + 1, meters: 80 + ((a * 17) % 49) });
  if (a < 8) wires.push({ a, b: a + 4, meters: 70 + ((a * 29) % 55) });
});
// Kruskal's algorithm joins separate components in increasing length order.
export function consolidate(edges: Wire[], size = buildings.length) {
  const parent = Array.from({ length: size }, (_, i) => i);
  function root(i: number): number {
    if (parent[i] !== i) parent[i] = root(parent[i]);
    return parent[i];
  }
  return [...edges]
    .sort((a, b) => a.meters - b.meters)
    .filter(({ a, b }) => {
      const left = root(a),
        right = root(b);
      if (left === right) return false;
      parent[left] = right;
      return true;
    });
}
