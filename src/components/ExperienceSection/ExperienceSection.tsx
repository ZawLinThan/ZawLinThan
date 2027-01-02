import * as Tabs from "@radix-ui/react-tabs";
import { useRef, useState } from "react";
import { timeline } from "../../data/experience";

function month(value: string) {
  const [year, number] = value.split("-").map(Number);
  return year * 12 + number - 1;
}
const format = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
});
function label(value: string) {
  const index = month(value);
  return format.format(new Date(Math.floor(index / 12), index % 12));
}

const icons: Record<string, string> = {
  "Project Manager":
    "M3 5h18v14H3z M3 9h18 M7 7h.1 M10 12l-2 2 2 2 M14 12l2 2-2 2",
  "Vice President of Scholarship":
    "M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v7",
  "Research Project Lead":
    "M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0 M15 15l6 6 M8 12v-2 M12 12V8",
  "Shift Lead":
    "M4 11v9h16v-9 M3 9l2-5h14l2 5q-1 5-6 2-3 3-6 0-5 3-6-2z M10 20v-5h4v5",
  "Website Committee": "M8 7l-6 5 6 5 M16 7l6 5-6 5 M14 4l-4 16",
};
export default function ExperienceSection() {
  const [calendar, setCalendar] = useState(false);
  return (
    <Tabs.Root
      asChild
      value={calendar ? "Calendar" : "Timeline"}
      onValueChange={(value) => setCalendar(value === "Calendar")}
    >
      <section
        tabIndex={-1}
        id="experience"
        className="wrap block-section career"
      >
        <div className="career-heading">
          <h2>Experience &amp; leadership</h2>
          <Tabs.List className="career-switch" aria-label="Experience view">
            {["Timeline", "Calendar"].map((view, index) => (
              <Tabs.Trigger key={view} value={view} aria-label={view}>
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d={
                      index
                        ? "M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4 M8 14h2 M14 14h2 M8 17h2"
                        : "M5 4v16 M10 5h11 M10 12h8 M10 19h11 M3 5h4 M3 12h4 M3 19h4"
                    }
                  />
                </svg>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </div>
        <Tabs.Content value="Timeline" asChild>
          <ol className="career-list">
            {timeline.map((role) => (
              <li key={role.title}>
                <div className="career-date">
                  <time dateTime={role.start}>{label(role.start)}</time> –{" "}
                  {role.end ? (
                    <time dateTime={role.end}>{label(role.end)}</time>
                  ) : (
                    <strong>Present</strong>
                  )}
                </div>
                <RoleIcon role={role} />
                <div className="career-role">
                  <h3>{role.title}</h3>
                  <div className="career-organization">{role.organization}</div>
                </div>
                <p>{role.description}</p>
              </li>
            ))}
          </ol>
        </Tabs.Content>
        <Tabs.Content value="Calendar">
          <ExperienceCalendar />
        </Tabs.Content>
      </section>
    </Tabs.Root>
  );
}

function RoleIcon({ role }: { role: (typeof timeline)[number] }) {
  return (
    <span className="career-icon" data-past={!!role.end} aria-hidden="true">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={icons[role.title]} />
      </svg>
    </span>
  );
}

function ExperienceCalendar() {
  const [selected, setSelected] = useState(timeline[0]);
  const detailsRef = useRef<HTMLDivElement>(null);
  const now = new Date();
  const current = now.getFullYear() * 12 + now.getMonth();
  const first = Math.floor(
    Math.min(...timeline.map((role) => month(role.start))) / 12,
  );
  const last = Math.floor(
    Math.max(
      current,
      ...timeline.map((role) => month(role.end ?? role.start)),
    ) / 12,
  );
  const years = Array.from({ length: last - first + 1 }, (_, i) => first + i);

  const from = first * 12;
  const count = years.length * 12;

  return (
    <div className="experience-calendar">
      <div
        ref={detailsRef}
        className="calendar-details"
        aria-live="polite"
        aria-atomic="true"
      >
        {timeline.map((role) => (
          <div
            className="calendar-detail"
            key={role.title}
            aria-hidden={role !== selected}
          >
            <div>
              <h3>{role.title}</h3>
              <span className="career-organization">{role.organization}</span>
              <span className="event-date">
                <time dateTime={role.start}>{label(role.start)}</time> –{" "}
                {role.end ? (
                  <time dateTime={role.end}>{label(role.end)}</time>
                ) : (
                  "Present"
                )}
              </span>
            </div>
            <p>{role.description}</p>
          </div>
        ))}
      </div>
      <div className="calendar-head">
        <div className="calendar-years" aria-hidden="true">
          {years.map((year) => (
            <span key={year}>{year}</span>
          ))}
        </div>
      </div>
      {timeline.map((role) => {
        const start = month(role.start);
        const end = role.end ? month(role.end) : Math.max(start, current);
        return (
          <button
            key={role.title}
            type="button"
            className="calendar-row"
            aria-pressed={selected === role}
            onClick={() => {
              setSelected(role);
              if (matchMedia("(max-width: 740px)").matches) {
                detailsRef.current?.scrollIntoView({
                  block: "nearest",
                  behavior: matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "instant"
                    : "smooth",
                });
              }
            }}
          >
            <strong>{role.title}</strong>
            <span
              className="calendar-track"
              aria-hidden="true"
              style={{ gridTemplateColumns: `repeat(${count}, 1fr)` }}
            >
              <span
                className="calendar-bar"
                style={{
                  gridColumn: `${start - from + 1} / span ${end - start + 1}`,
                }}
              />
            </span>
          </button>
        );
      })}
    </div>
  );
}
