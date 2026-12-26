import type { stops } from "../data/journeyStops";

function Pagoda({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        fill="#f6ad43"
        d="M-55 0v-10h8v-9h9l7-13h-5l4-5h6q13-8 14-30l-3-4h6l-2-5h5l6-37 6 37h5l-2 5h6l-3 4q1 22 14 30h6l4 5h-5l7 13h9v9h8V0"
      />
      <path
        fill="#c36a37"
        d="M0-99 6-74 4-68Q5-43 27-36L9-34 22-17 38-19 31-32H2L0-37Z M-47-14H47v4h-94zM-55-4H55v4H-55z"
      />
      <path
        d="M-26-36H26M-37-19H37M-8-67H8M-18-43Q-8-48-6-62"
        fill="none"
        stroke="#ffe594"
        strokeWidth="3"
      />
    </g>
  );
}

function Myanmar() {
  return (
    <>
      <path fill="#ffcfac" d="M0 0h320v144H0z" />
      <circle cx="228" cy="58" r="38" fill="#fff2bf" />
      <path fill="#df8b72" d="M0 85Q45 66 101 91T221 87T320 66V144H0" />
      <path fill="#91556b" d="M0 84Q75 121 156 98T320 88V144H0" />
      <Pagoda x={52} y={136} scale={0.65} />
      <Pagoda x={250} y={135} scale={0.53} />
      <Pagoda x={142} y={132} />
      <path
        fill="#523c59"
        d="M0 109q18-22 36 5 22-8 36 14l113 4q18-24 40-9 8-12 26-3 12-22 29-13 15-24 40-14v51H0"
      />
      <path fill="#b45047" d="M66 45C30 5 102 5 72 45ZM67 48h5v5h-5Z" />
      <path fill="#ff9757" d="M68 45C51 6 83 6 70 45Z" />
    </>
  );
}

function Pier() {
  return (
    <>
      <path fill="#92d9e8" d="M0 0h320v144H0z" />
      <circle cx="100" cy="69" r="39" fill="#fff1b4" />
      <path fill="#60aabb" d="M0 94 52 84 104 96 240 88 320 65v60H0" />
      <path fill="#2387a6" d="M0 98h320v46H0z" />
      <path
        stroke="#90e5e4"
        strokeWidth="3"
        d="M72 108h56m-66 8h42m-24 10h45m48 1h58m-26 8h47m28-12h29"
      />
      <g stroke="#fff3db" strokeWidth="2" fill="none">
        <circle cx="203" cy="56" r="36" />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${30 * i} 203 56)`}>
            <path d="M203 56V20" />
            <circle cx="203" cy="20" r="4.5" fill="#e95646" stroke="none" />
          </g>
        ))}
        <path d="m187 96 16-40 16 40" strokeWidth="5" />
      </g>
      <path
        fill="#284665"
        d="M120 93h200v7H120zM136 99h5v14h-5zm39 0h5v16h-5zm45 0h5v14h-5zm39 0h5v16h-5zm39 0h5v14h-5zM248 93V78h35v15z"
      />
      <path fill="#fe8058" d="m241 78 11-11h27l11 11z" />
      <path fill="#ffe1ab" d="M0 112Q70 114 191 144H0" />
      <path
        fill="#195366"
        d="M20 141Q47 94 43 47L48 44Q53 99 34 141ZM45 47Q17 50 5 72Q9 43 32 41Q15 33 0 37Q18 21 38 33Q31 17 14 9Q37 8 47 32Q61 8 86 17Q65 21 56 35Q83 27 93 47Q74 37 56 43Q77 49 74 71Q62 51 45 47Z"
      />
    </>
  );
}

function Atlanta() {
  return (
    <>
      <path fill="#aebff5" d="M0 0h320v144H0z" />
      <circle cx="112" cy="63" r="42" fill="#ffe6a3" />
      <path
        fill="#737dbe"
        d="M0 55h28v36h10V62l18-20v39h15V68h22v19h17V57h17v36h46V75h22V54h19v29h32V52h9l10-27 10 27h6v34h12V65h27v79H0"
      />
      <path
        fill="#404b84"
        d="M0 102h43V87h42v21h117V83h27v13h18V72h17v26h56v46H0"
      />
      <path fill="#be5942" d="M66 140v-32l40-28h118l30 28v32z" />
      <path fill="#633952" d="m64 108 39-31h123l33 31z" />
      <path
        fill="#e68a5c"
        d="M141 138V61h38v77zM91 140v-32l14-12 14 12v32zm110 0v-32l14-12 14 12v32z"
      />
      <path
        fill="#60354c"
        d="m137 61 23-54 23 54zM152 140v-22a8 8 0 0 1 16 0v22z"
      />
      <path
        stroke="#fff0bf"
        strokeWidth="4"
        d="M139 62h42m-42 22h42m-32-15v9m7-9v9m8-9v9m7-9v9m-30 23h38m-79 12v10m10-10v10m100-10v10m10-10v10"
      />
      <path
        fill="#173f51"
        d="M0 97q18-33 41 0 24-12 33 19 24-1 30 16h24v12H0zm320-12q-27-14-41 19-21-9-29 14-23-5-32 13l-28 13h130z"
      />
    </>
  );
}

export default function JourneyArt({
  stop,
}: {
  stop: (typeof stops)[number]["id"];
}) {
  return (
    <svg className="journey-art" aria-hidden="true" viewBox="0 0 320 144">
      {stop === "myanmar" ? (
        <Myanmar />
      ) : stop === "pier" ? (
        <Pier />
      ) : (
        <Atlanta />
      )}
      <path
        d="M112 30q6-2 10 4 2-7 9-7m-34 12q4-2 7 3 2-5 7-5"
        stroke="#49394a"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
