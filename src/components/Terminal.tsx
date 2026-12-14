import { skillGroups, spokenLanguages } from "../data/skills";
import bee from "../assets/terminal-bee.svg";
import { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { projects } from "../data/projects";
import { resumePdfUrl } from "../data/resume";
const responses: Record<string, string> = {
  help: "Try whoami, projects, open folio, skills, experience, education, contact, resume or clear. ↑ and ↓ recall commands.",
  whoami: "Zaw Lin Than · CS at Georgia Tech · Project manager at GT WebDev",
  skills: [
    ...skillGroups.map(
      ({ title, skills }) =>
        title + " — " + skills.map((skill) => skill.name).join(", "),
    ),
    "Spoken languages — " + spokenLanguages.map((l) => l.name).join(", "),
  ].join("\n"),
  experience:
    "GT WebDev · Project manager\nPhi Theta Kappa · VP of Scholarship and research lead\nMelo Melo · Shift lead",
  education:
    "Georgia Tech · B.S. Computer Science, expected May 2028\nSanta Monica College · A.S. Computer Science, 2026",
};
function Output({ command }: { command: string }) {
  switch (command) {
    case "projects":
      return (
        <>
          {projects.map((p) => (
            <Link key={p.slug} to={"/projects/" + p.slug}>
              {p.slug} ↗
            </Link>
          ))}
        </>
      );
    case "contact":
      return <a href="mailto:zthan3@gatech.edu">zthan3@gatech.edu</a>;
    case "resume":
      return <a href={resumePdfUrl}>Download résumé ↗</a>;
    default:
      return Object.hasOwn(responses, command)
        ? responses[command]
        : "Unknown command. Try help or projects.";
  }
}
export default function Terminal() {
  const navigate = useNavigate();
  const shell = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [cursor, setCursor] = useState(0);
  const draft = useRef("");
  const cleared = history.lastIndexOf("clear");
  useEffect(() => {
    if (shell.current) shell.current.scrollTop = shell.current.scrollHeight;
  }, [history]);
  function run(raw: string) {
    const key = raw.trim().toLowerCase().replace(/^\.\//, "");
    if (!key) return;
    const next = [...history, key].slice(-50);
    setHistory(next);
    setCursor(next.length);
    setInput("");
    draft.current = "";
    if (key.startsWith("open ")) {
      const project = projects.find((p) => p.slug === key.slice(5).trim());
      if (project) navigate("/projects/" + project.slug);
    }
  }
  return (
    <div
      className="console-panel"
      aria-label="Interactive portfolio terminal"
      role="region"
    >
      <div className="console-bar">
        <span aria-hidden="true">🔴 🟡 🟢</span>zaw ~ portfolio
      </div>
      <div className="console-body" ref={shell}>
        {cleared === -1 && (
          <>
            <b>❯ whoami</b>
            <div className="console-profile">
              <img src={bee} alt="" width="126" height="112" />
              <div>
                <strong>zaw@gatech</strong>
                <br />
                ───────────────
                <br />
                <b>Major</b> Computer Science
                <br />
                <b>Focus</b> AI &amp; Information Internetworks
                <br />
                <b>GPA</b> 4.00
                <br />
                <b>Class</b> May 2028
                <br />
                <b>City</b> Atlanta, GA
              </div>
            </div>
          </>
        )}
        <div role="log">
          {history.slice(cleared + 1).map((command, i) => (
            <div key={i}>
              <strong>❯ {command}</strong>
              <br />
              <Output command={command} />
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(input);
          }}
        >
          <b>❯</b>
          <input
            id="terminal"
            aria-label="Terminal command"
            autoCapitalize="off"
            autoComplete="off"
            spellCheck={false}
            placeholder="Type help to explore"
            maxLength={60}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
              e.preventDefault();
              if (cursor === history.length) draft.current = input;
              const next = Math.max(
                0,
                Math.min(
                  history.length,
                  cursor + (e.key === "ArrowUp" ? -1 : 1),
                ),
              );
              setCursor(next);
              setInput(history[next] ?? draft.current);
            }}
          />
          <button aria-label="Run command">↵</button>
        </form>
      </div>
      <div className="console-buttons">
        {["help", "projects", "skills", "contact", "clear"].map((key) => (
          <button key={key} onClick={() => run(key)}>
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}
