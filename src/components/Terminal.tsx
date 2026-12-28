import { Command } from "cmdk";
import { suggestSkills } from "../data/skillSuggestions";
import {
  resolveSkillQuery,
  skillGroups,
  spokenLanguages,
} from "../data/skills";
import TerminalBee from "./TerminalBee/TerminalBee";
import {
  type Ref,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  useLayoutEffect,
  memo,
  useCallback,
} from "react";
import { Link, useNavigate } from "react-router-dom";
import { projects } from "../data/projects";
import { resumePdfUrl } from "../data/resume";
import { timeline } from "../data/experience";
import { honors } from "../data/honors";
import { walk, stops } from "../data/walking";

const guide = [
  ["now", "Current work & availability"],
  ["projects", "Browse all projects"],
  ["find python", "Search by tool or topic"],
  ["info folio", "Preview a project"],
  ["open waddleworks", "Open a case study"],
  ["walk", "Compare two campus routes"],
  ["skills", "Technical toolkit"],
  ["experience", "Work & leadership"],
  ["education", "Degrees & concentrations"],
  ["awards", "Honors & placements"],
  ["languages", "Spoken languages"],
  ["contact", "Email & social links"],
  ["resume", "Download résumé"],
  ["whoami", "Profile"],
  ["clear", "Return to the profile"],
];
const completions = [
  "help",
  ...guide.map(([cmd]) => cmd),
  ...projects.flatMap((p) => ["info " + p.slug, "open " + p.slug]),
];
function normalize(value: string) {
  return value.trim().toLowerCase().replace(/^\.\//, "").replace(/\s+/g, " ");
}
function suggestions(value: string) {
  const typed = normalize(value);
  if (!typed) return [];
  const { verb, query } = parseCommand(typed);
  if ((verb === "find" || verb === "projects") && value.includes(" ")) {
    return suggestSkills(query, (term) => searchProjects(term).length).map(
      ({ name, count }) => ({ command: verb + " " + name, count }),
    );
  }
  if (completions.includes(typed)) return [];
  return [...new Set(completions)]
    .filter((cmd) => cmd.startsWith(typed))
    .slice(0, 5)
    .map((command) => ({ command, count: undefined }));
}
function Profile() {
  return (
    <div className="console-profile">
      <TerminalBee />
      <div>
        <strong>Zaw Lin Than @ GT</strong>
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
  );
}
function WalkExample() {
  const start = stops.findIndex((s) => s.name === "Clough");
  const end = stops.findIndex((s) => s.name === "Instructional Center");
  const fast = walk(start, end),
    preferred = walk(start, end, ["Stairs"]);
  return (
    <>
      <b>Clough to Instructional Center</b>
      {(
        [
          ["Fastest", fast],
          ["Avoid stairs", preferred],
        ] as const
      ).map(([label, trip]) => (
        <div key={label}>
          {label} / {trip.meters} m /{" "}
          {trip.obstacles.filter((o) => o.kind === "Stairs").length} stair
          segments
        </div>
      ))}
      <Link to="/projects/waddleworks">Explore the routing demo</Link>
    </>
  );
}
function parseCommand(command: string) {
  const [verb, ...args] = command.split(" ");
  const query = args.join(" ");
  const project = projects.find(
    (p) => p.slug === query || p.title.toLowerCase() === query,
  );
  return { verb, query, project };
}
function searchProjects(query: string) {
  const term = resolveSkillQuery(query);
  if (term === "c") return projects.filter((p) => p.stack.includes("C"));
  return projects.filter((p) =>
    [p.slug, p.title, p.category, p.summary, ...p.stack].some((t) =>
      t.toLowerCase().includes(term),
    ),
  );
}
const lifetimes = {
  typing: 380,
  sent: 550,
  confused: 1600,
  excited: 1100,
  heart: 1300,
};
type Reaction = keyof typeof lifetimes;
function mood(command: string): Reaction {
  const { verb, project, query } = parseCommand(command);
  if (verb === "open" || verb === "info")
    return project ? "excited" : "confused";
  if (verb === "find" || verb === "projects") {
    if ((verb === "find" && !query) || !searchProjects(query).length)
      return "confused";
    return "excited";
  }
  if (verb === "awards") return "excited";
  if (verb === "contact") return "heart";
  return completions.includes(verb) ? "sent" : "confused";
}
const Output = memo(function Output({
  command,
  run,
}: {
  command: string;
  run: (command: string) => void;
}) {
  const { verb, query, project } = parseCommand(command);
  switch (verb) {
    case "help":
      return (
        <>
          <div>Choose a command or type your own.</div>
          <div className="console-guide">
            {guide.map(([cmd, description]) => (
              <button key={cmd} onClick={() => run(cmd)}>
                <strong>{cmd}</strong>
                <span>{description}</span>
              </button>
            ))}
          </div>
          Up/Down for history / Right to complete / Esc to reset / Ctrl+L to
          clear
        </>
      );
    case "whoami":
      return <Profile />;
    case "now":
      return (
        <>
          Open to software engineering internships and co-ops.{"\n"}
          {timeline
            .filter((r) => !r.end)
            .map((r) => (
              <div key={r.title}>
                <b>
                  {r.title} / {r.organization}
                </b>
                <br />
                {r.description}
              </div>
            ))}
          <Link to="/projects/folio">See Folio</Link>
        </>
      );
    case "walk":
      return <WalkExample />;
    case "info":
    case "open":
      return project ? (
        <>
          <b>{project.title}</b>
          <br />
          {project.summary}
          <br />
          {project.stack.join(" / ")}
          <Link to={"/projects/" + project.slug}>View case study</Link>
        </>
      ) : (
        <>
          Use {verb} followed by a project name.{" "}
          <button onClick={() => run("projects")}>List projects</button>
        </>
      );
    case "find":
    case "projects": {
      if (verb === "find" && !query)
        return "Try find ts, find graphs or find react.";
      const matches = searchProjects(query);
      if (!matches.length)
        return (
          <>
            No matches for “{query}”.{" "}
            <button onClick={() => run("projects")}>Browse all projects</button>
          </>
        );
      return (
        <>
          <b>
            {matches.length} project{matches.length === 1 ? "" : "s"}
          </b>{" "}
          / Select to preview
          <div className="console-guide">
            {matches.map((p) => (
              <button key={p.slug} onClick={() => run("info " + p.slug)}>
                {p.title}
              </button>
            ))}
          </div>
        </>
      );
    }
    case "skills":
      return (
        <>
          {skillGroups.map((g) => (
            <div className="console-item" key={g.title}>
              <b>{g.title}</b>
              <br />
              {g.skills.map((s) => s.name).join(", ")}
            </div>
          ))}
          <button onClick={() => run("languages")}>Spoken languages</button>
        </>
      );
    case "languages":
      return spokenLanguages.map((l) => l.name + " / " + l.level).join("\n");
    case "awards":
      return honors.map(([name, award, date]) => (
        <div className="console-item" key={name}>
          <b>{name}</b>
          <br />
          {award} / {date}
        </div>
      ));
    case "experience":
      return timeline.map((r) => (
        <div className="console-item" key={r.title}>
          <b>{r.title}</b> / {r.organization}
          <br />
          {r.start} – {r.end ?? "Present"}
          <br />
          {r.description}
        </div>
      ));
    case "education":
      return (
        <>
          Georgia Tech / B.S. Computer Science / Expected May 2028
          <br />
          AI &amp; Information Internetworks
          <br />
          Santa Monica College / A.S. Computer Science / 2026
          <Link to="/#education">Coursework &amp; transcripts</Link>
        </>
      );
    case "contact":
      return (
        <>
          <a href="mailto:zthan3@gatech.edu">zthan3@gatech.edu</a>
          <a href="https://github.com/ZawLinThan">GitHub</a>
          <a href="https://www.linkedin.com/in/zaw-lin-than-88541b192">
            LinkedIn
          </a>
        </>
      );
    case "resume":
      return <a href={resumePdfUrl}>Download résumé</a>;
    default:
      return (
        <>
          Unknown command.{" "}
          <button onClick={() => run("help")}>See available commands</button>
        </>
      );
  }
});
export interface TerminalHandle {
  prefillSkillSearch: (name: string) => void;
}

export default function Terminal({ ref }: { ref: Ref<TerminalHandle> }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const shell = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [skillPrefilled, setSkillPrefilled] = useState(false);
  useEffect(() => {
    if (!skillPrefilled) return;
    function dismissHighlight(event: MouseEvent) {
      if (event.target !== inputRef.current) setSkillPrefilled(false);
    }
    // Capture before a skill's click handler applies a new prefill.
    document.addEventListener("click", dismissHighlight, true);
    return () => document.removeEventListener("click", dismissHighlight, true);
  }, [skillPrefilled]);
  const [cursor, setCursor] = useState(0);
  const draft = useRef("");
  const cleared = history.lastIndexOf("clear");
  const visible = history.slice(cleared + 1);
  const [reaction, setReaction] = useState<Reaction | "">("");
  const timer = useRef<number | undefined>(undefined);
  useLayoutEffect(() => () => window.clearTimeout(timer.current), []);
  function reactToCommand(kind: Reaction) {
    window.clearTimeout(timer.current);
    setReaction(kind);
    timer.current = window.setTimeout(() => setReaction(""), lifetimes[kind]);
  }
  const [editing, setEditing] = useState(false);
  const choices = editing ? suggestions(input) : [];
  const expanded = choices.length > 0;
  function complete(command: string) {
    setInput(command);
    setEditing(false);
    setCursor(history.length);
    inputRef.current?.focus({ preventScroll: true });
  }
  useLayoutEffect(() => {
    const body = shell.current;
    if (body) {
      const latest = body.querySelector<HTMLElement>(
        '[role="log"] > div:last-child',
      );
      body.scrollTop = latest ? latest.offsetTop - 12 : 0;
    }
  }, [history]);
  const run = useCallback(
    (raw: string) => {
      const key = normalize(raw);
      if (!key) return;
      setSkillPrefilled(false);
      setEditing(false);
      reactToCommand(mood(key));
      const next = [...history, key].slice(-50);
      setHistory(next);
      setCursor(next.length);
      setInput("");
      draft.current = "";
      const { verb, project } = parseCommand(key);
      if (verb === "open" && project) {
        const launch = () => navigate("/projects/" + project.slug);
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          launch();
        else {
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(launch, 460);
        }
      }
    },
    [history, navigate],
  );
  useImperativeHandle(
    ref,
    () => ({
      prefillSkillSearch(name) {
        setSkillPrefilled(true);
        setEditing(false);
        setInput(normalize(`find ${name}`));
        setCursor(history.length);
        inputRef.current?.blur();
        panelRef.current?.scrollIntoView({ block: "center" });
      },
    }),
    [history.length],
  );
  return (
    <div
      id="terminal"
      ref={panelRef}
      className="console-panel"
      data-reaction={reaction}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const panel = event.currentTarget;
        const bee = panel.querySelector<SVGSVGElement>(".terminal-bee");
        if (!bee) return;
        const box = bee.getBoundingClientRect();
        const dx = event.clientX - box.left - box.width / 2;
        const dy = event.clientY - box.top - box.height / 2;
        const distance = Math.max(48, Math.hypot(dx, dy));
        panel.style.setProperty("--bee-x", dx / distance + "px");
        panel.style.setProperty("--bee-y", dy / distance + "px");
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--bee-x");
        event.currentTarget.style.removeProperty("--bee-y");
      }}
      aria-label="Interactive portfolio terminal"
      role="region"
    >
      <div className="console-bar">
        {visible.length > 0 ? (
          <TerminalBee key={history.length} />
        ) : (
          <span className="window-lights" aria-hidden="true" />
        )}
        zaw ~ portfolio
      </div>
      <div className="console-body" ref={shell}>
        {visible.length === 0 && (
          <>
            <b>❯ whoami</b>
            <Profile />
            <button className="console-try" onClick={() => run("find python")}>
              Try “find python”
            </button>
          </>
        )}
        <div role="log">
          {visible.map((command, i) => (
            <div key={i + command}>
              <strong>❯ {command}</strong>
              <br />
              <Output command={command} run={run} />
            </div>
          ))}
        </div>
      </div>
      <Command
        className="console-command"
        shouldFilter={false}
        label="Terminal command"
        vimBindings={false}
        loop
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(input);
          }}
        >
          <b>❯</b>
          <Command.Input
            asChild
            value={input}
            onValueChange={(value) => {
              setEditing(true);
              setInput(value);
              reactToCommand("typing");
            }}
          >
            <input
              ref={inputRef}
              data-skill-prefilled={skillPrefilled || undefined}
              onFocus={() => setSkillPrefilled(false)}
              aria-expanded={expanded}
              onBlur={() => setEditing(false)}
              aria-label="Terminal command"
              autoCapitalize="off"
              autoComplete="off"
              spellCheck={false}
              placeholder="Type a command or try help"
              maxLength={60}
              onKeyDown={(e) => {
                if (expanded && (e.key === "ArrowUp" || e.key === "ArrowDown"))
                  return;
                // Let the form submit the typed command, never cmdk's first match.
                e.stopPropagation();
                if (e.nativeEvent.isComposing) return;
                if (
                  expanded &&
                  ((e.key === "Tab" && !e.shiftKey) ||
                    (e.key === "ArrowRight" &&
                      e.currentTarget.selectionStart === input.length))
                ) {
                  e.preventDefault();
                  const selected = panelRef.current?.querySelector(
                    '[cmdk-item][aria-selected="true"]',
                  );
                  complete(
                    selected?.getAttribute("data-value") ?? choices[0].command,
                  );
                  return;
                }
                if (e.key === "Escape") {
                  if (expanded) {
                    setEditing(false);
                    return;
                  }
                  window.clearTimeout(timer.current);
                  setReaction("");
                  setInput("");
                  setCursor(history.length);
                  return;
                }
                if (e.ctrlKey && e.key.toLowerCase() === "l") {
                  e.preventDefault();
                  run("clear");
                  return;
                }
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
          </Command.Input>
          <button
            aria-label="Run command"
            onKeyDown={(event) => event.stopPropagation()}
          >
            Run
          </button>
        </form>
        <Command.List
          hidden={!expanded}
          label="Command suggestions"
          onMouseDown={(event) => event.preventDefault()}
        >
          {choices.map(({ command, count }) => (
            <Command.Item key={command} value={command} onSelect={complete}>
              <span>{command}</span>
              {count !== undefined && (
                <small>
                  {count} {count === 1 ? "project" : "projects"}
                </small>
              )}
            </Command.Item>
          ))}
          {expanded && (
            <div className="console-keys">Tab or → to fill · Enter to run</div>
          )}
        </Command.List>
      </Command>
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
