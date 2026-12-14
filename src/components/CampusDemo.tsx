import { useState } from "react";
import { Link } from "react-router-dom";
import campus from "../assets/campus.webp";
import {
  buildings,
  junctions,
  lake,
  tolls,
  routeTo,
  wires,
  consolidate,
} from "../data/campus";
import "./CampusDemo.css";

const tree = consolidate(wires);
const total = (edges: typeof wires) =>
  edges.reduce((sum, edge) => sum + edge.meters, 0);
const center = (i: number) => [
  240 + 355 * (i % 4),
  195 + 310 * Math.floor(i / 4),
];
function Grid({ reduced }: { reduced: boolean }) {
  const edges = reduced ? tree : wires;
  return (
    <g>
      {edges.map(({ a, b }) => (
        <path
          key={a + "-" + b}
          d={`M${center(a)} L${center(b)}`}
          stroke={reduced ? "#15bc83" : "#2855ff"}
          strokeWidth={20}
        />
      ))}
      {buildings.map((name, i) => (
        <circle
          key={name}
          cx={center(i)[0]}
          cy={center(i)[1]}
          r={23}
          stroke="white"
          strokeWidth={9}
          fill="#112143"
        />
      ))}
    </g>
  );
}
function Road({ destination, path }: { destination: number; path: number[] }) {
  const start = junctions[path[0]],
    end = junctions[path.at(-1)!];
  const finish = end.y + (destination < 8 ? -45 : 66);
  const d = `M${start.x} ${start.y + 68} ${path.map((i) => junctions[i].x + "," + junctions[i].y).join(" ")} ${end.x} ${finish}`;
  return (
    <>
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={d} stroke="white" strokeWidth="31" />
        <path
          key={d}
          className="drive"
          pathLength="1"
          d={d}
          stroke="#1649ff"
          strokeWidth="21"
        />
      </g>
      {[...tolls].map((i) => (
        <g key={i} transform={`translate(${junctions[i].x} ${junctions[i].y})`}>
          <circle r="31" fill="#ffcc45" stroke="white" strokeWidth="7" />
          <text
            y="16"
            textAnchor="middle"
            fontSize="46"
            fontWeight="bold"
            fill="#392610"
          >
            $
          </text>
        </g>
      ))}
      <circle
        cx={start.x}
        cy={start.y + 68}
        r="31"
        fill="#214bfa"
        stroke="white"
        strokeWidth="11"
      />
      <g transform={`translate(${end.x} ${finish})`}>
        <path
          d="M0 2 C-16 -21 -55 -49 -55 -84 A55 55 0 1 1 55 -84 C55 -49 16 -21 0 2Z"
          fill="#ff5237"
          stroke="white"
          strokeWidth="8"
        />
        <circle cy="-84" r="19" fill="white" />
      </g>
    </>
  );
}
export default function CampusDemo({ detail = false }: { detail?: boolean }) {
  const [destination, setDestination] = useState(3);
  const [avoid, setAvoid] = useState(false);
  const [grid, setGrid] = useState(false);
  const [reduced, setReduced] = useState(false);
  const trip = routeTo(destination, avoid);
  const edges = reduced ? tree : wires;
  return (
    <section
      className={"campus-demo" + (detail ? " expanded-demo" : "")}
      aria-label="WaddleWorks interactive demo"
    >
      <div>
        <div className="campus-map">
          <img
            src={campus}
            width="1536"
            height="1024"
            alt="Illustrated campus with twelve blocks on a street grid"
          />
          <svg viewBox="0 0 1536 1024" aria-hidden="true">
            {grid ? (
              <Grid reduced={reduced} />
            ) : (
              <Road destination={destination} path={trip.path} />
            )}
          </svg>
          {!grid && (
            <div className="destinations">
              {buildings.map((name, i) => (
                <button
                  key={name}
                  title={i === lake ? "Lake · Reset to library" : name}
                  aria-label={
                    i === lake ? "Reset route to library" : "Route to " + name
                  }
                  aria-pressed={destination === i}
                  onClick={() => setDestination(i === lake ? 3 : i)}
                />
              ))}
            </div>
          )}
        </div>
        <div className="route-info">
          <div role="status">
            {grid ? (
              <>
                <strong>
                  {edges.length} wires · {total(edges)} m
                </strong>
                <span>{total(wires) - total(edges)} m saved</span>
              </>
            ) : (
              <>
                <strong>Lake → {buildings[destination]}</strong>
                <span>
                  {trip.seconds === 0
                    ? "Across the street"
                    : `${Math.floor(trip.seconds / 60)}m ${trip.seconds % 60}s`}{" "}
                  · {trip.tolls} {trip.tolls === 1 ? "toll" : "tolls"}
                </span>
              </>
            )}
          </div>
          {grid ? (
            <button className="mode-btn" onClick={() => setReduced(!reduced)}>
              {reduced ? "Restore grid" : "Reduce wiring"}
            </button>
          ) : (
            <button
              className="mode-btn"
              aria-pressed={avoid}
              onClick={() => setAvoid(!avoid)}
            >
              <span aria-hidden="true" />
              Avoid tolls
            </button>
          )}
        </div>
      </div>
      {detail ? (
        <div className="demo-notes">
          <div className="demo-tabs">
            {["Roads", "Power grid"].map((label, i) => (
              <button
                className="mode-btn"
                key={label}
                aria-pressed={grid === Boolean(i)}
                onClick={() => setGrid(Boolean(i))}
              >
                {label}
              </button>
            ))}
          </div>
          {grid ? (
            <>
              <h2>Keep every building connected</h2>
              <p>
                Reduce the wiring to see Kruskal’s algorithm select the shortest
                available wire that connects two separate groups. With 12
                buildings, it takes just 11 wires to connect the campus.
              </p>
              <p>
                That saves cable, but it also removes every backup path. A
                single break would split this network.
              </p>
            </>
          ) : (
            <>
              <h2>Is the fastest route worth a toll?</h2>
              <p>
                Pick a destination, then switch on Avoid tolls. The yellow
                markers are toll intersections. Try the library first to see how
                much extra time the detour adds.
              </p>
              <p>
                The route planner counts tolls first when avoidance is on.
                Travel time breaks ties, so a route can still cross a toll if
                every alternative does too.
              </p>
            </>
          )}
          <small>
            Interactive TypeScript adaptation of my Java project. The campus,
            travel times and wire lengths are illustrative.
          </small>
        </div>
      ) : (
        <div className="demo-caption">
          Pick a destination on the map
          <Link to="/projects/waddleworks">WaddleWorks ↗</Link>
        </div>
      )}
    </section>
  );
}
