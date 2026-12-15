import { useId } from "react";
import "./TerminalBee.css";

export default function TerminalBee() {
  const wing = useId();
  return (
    <svg
      className="terminal-bee"
      aria-hidden="true"
      viewBox="0 0 36 32"
      shapeRendering="crispEdges"
    >
      {/* Antennae and wing pairs */}
      <path
        fill="#ffc840"
        d="M10 2h3v3h2v3h-1V6h-2V5h-2zm16 0h-3v3h-2v3h1V6h2V5h2z"
      />
      <g className="bee-wings">
        <g id={wing}>
          <path fill="#89bbf4" d="M2 12h5v2h3v10H4v-2H2v-2H1v-6h1z" />
          <path fill="#daf6ff" d="M3 13h3v2h2v5H5v-1H3z" />
          <path fill="#fff" d="M3 13h3v1H4v2H3z" />
          <path fill="#6491de" d="M4 20h4v1H4z" />
        </g>
        <use href={"#" + wing} transform="translate(36 0) scale(-1 1)" />
      </g>
      <g className="bee-head">
        {/* Striped head */}
        <path
          fill="#0a1022"
          d="M12 5h12v1h3v2h2v3h1v10h-2v3H8v-3H6V11h1V8h2V6h3z"
        />
        <path
          fill="#f5a123"
          d="M12 6h12v1h2v2h2v3h1v8h-2v2H9v-2H7v-8h1V9h2V7h2z"
        />
        <path
          fill="#ffda49"
          d="M12 6h12v1h2v2h1v3h1v6h-2v2H10v-2H8v-6h1V9h1V7h2z"
        />
        <path
          fill="#25213a"
          d="M13 6h3v3h-1v2h-2V9h-1V7h1zm7 0h3v1h1v2h-1v2h-2V9h-1z"
        />
        <path fill="#fff494" d="M10 9h2v1h-1v2H9v-2h1zm6-2h4v1h-4z" />
        <path
          className="bee-smile"
          fill="#17192d"
          d="M16 17h1v1h2v-1h1v2h-4z"
        />
        <path
          className="bee-puzzled"
          fill="#17192d"
          d="M10 12h5v1h-5zM21 10h5v1h-5zM12 14h2v3h-2zM22 13h2v4h-2zM17 18h3v2h-3z"
        />
        <path
          className="bee-happy"
          fill="#17192d"
          d="M10 16v-2h1v-1h1v-1h2v1h1v1h1v2h-2v-2h-2v2zm10 0v-2h1v-1h1v-1h2v1h1v1h1v2h-2v-2h-2v2zM16 17h4v2h-1v1h-2v-1h-1z"
        />
        <g className="bee-gaze">
          <g className="bee-eyes">
            <path
              fill="#17192d"
              d="M11 13h1v-1h2v1h1v4h-1v1h-2v-1h-1zm10 0h1v-1h2v1h1v4h-1v1h-2v-1h-1z"
            />
            <path fill="#fff" d="M12 13h2v2h-2zm10 0h2v2h-2z" />
          </g>
        </g>
        <path fill="#ff8661" d="M9 17h2v2H9zm16 0h2v2h-2z" />
      </g>
      <g className="bee-laptop">
        <path fill="#9fa9ff" d="M9 20h18v1h1v8H8v-8h1z" />
        <path fill="#364471" d="M9 21h18v8H9z" />
        <path
          fill="#85f4d4"
          d="M14 22h1v1h1v1h1v1h-1v1h-1v1h-1v-2h1v-1h-1zm4 4h4v1h-4z"
        />
        <path fill="#c2ccff" d="M6 28h24v2H6z" />
        <path fill="#808ec7" d="M7 30h22v1H7zm9-2h4v1h-4z" />
      </g>
      <path
        className="bee-stars"
        fill="#fff2aa"
        d="M4 5h1v2h2v1H5v2H4V8H2V7h2zm27 2h1v1h1v1h-1v1h-1V9h-1V8h1z"
      />
      <path
        className="bee-question"
        fill="#ffdc84"
        d="M32 3h2V1h6v2h2v5h-2v2h-2v2h-3V8h2V6h2V4h-4v2h-3zM35 14h3v3h-3z"
      />
      <path
        className="bee-heart"
        fill="#ff8989"
        d="M31 4h2V2h3v2h2V2h3v2h2v4h-2v2h-2v2h-1v1h-2v-1h-1v-2h-2V8h-2z"
      />
    </svg>
  );
}
