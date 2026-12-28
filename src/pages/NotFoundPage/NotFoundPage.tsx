import { Link } from "react-router-dom";
import PageMeta from "../../components/PageMeta";
import "./NotFoundPage.css";

function Planet404() {
  return (
    <svg viewBox="0 0 580 230" role="img" aria-label="404" fill="currentColor">
      <defs>
        <path
          id="four"
          fillRule="evenodd"
          d="M0 96 65 0h37v92h20v27h-20v29H70v-29H0Zm34-4h36V37Z"
        />
        <path id="spark" d="M0-12Q1-1 11 0 1 1 0 12 -1 1-11 0-1-1 0-12" />
        <radialGradient id="planet" cx=".28" cy=".18" r=".87">
          <stop stopColor="#b3e1ff" />
          <stop offset=".55" stopColor="#589bea" />
          <stop offset="1" stopColor="#264995" />
        </radialGradient>
        <clipPath id="globe">
          <circle r="72" />
        </clipPath>
      </defs>
      <use href="#four" x="51" y="41" />
      <use href="#four" x="407" y="41" />
      <g transform="translate(290 115) rotate(-23)">
        <ellipse
          rx="110"
          ry="21"
          stroke="#c58d38"
          strokeWidth="8"
          fill="none"
        />
        <circle r="72" fill="url(#planet)" />
        <g clipPath="url(#globe)" fill="none">
          <path
            d="M-66-52Q0-30 66-52M-80-23Q0 2 80-23"
            stroke="#fff"
            strokeOpacity=".24"
            strokeWidth="9"
          />
          <path
            d="M-75-33Q0-9 75-33M-80 32Q0 58 80 32"
            stroke="#153d88"
            strokeOpacity=".25"
            strokeWidth="5"
          />
          <path
            d="M-80 42Q0 70 80 42"
            stroke="#96cfff"
            strokeOpacity=".45"
            strokeWidth="9"
          />
        </g>
        <path
          d="M-110 0a110 21 0 0 0 220 0"
          fill="none"
          stroke="#f0c369"
          strokeWidth="9"
        />
      </g>
      <g fill="var(--cyan)">
        <use href="#spark" x="35" y="77" />
        <use href="#spark" x="370" y="36" />
        <use href="#spark" x="554" y="154" />
        <circle cx="215" cy="194" r="3" />
        <circle cx="555" cy="86" r="3" />
        <circle cx="156" cy="16" r="2.5" />
      </g>
      <g fill="#e4ad49">
        <use href="#spark" x="174" y="208" />
        <use href="#spark" x="522" y="34" />
        <circle cx="208" cy="58" r="6" />
        <circle cx="378" cy="170" r="4" />
        <circle cx="48" cy="176" r="3" />
      </g>
    </svg>
  );
}

export default function NotFoundPage() {
  return (
    <div className="wrap not-found">
      <PageMeta
        title="Page not found"
        description="This portfolio page could not be found."
      />
      <Planet404 />
      <h1>This page isn’t here.</h1>
      <p>The link may have changed. Head home or browse my projects.</p>
      <div className="not-found-actions">
        <Link className="button" to="/">
          Back home
        </Link>
        <Link className="button" to="/projects">
          Explore projects
        </Link>
      </div>
    </div>
  );
}
