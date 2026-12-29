import * as Tabs from "@radix-ui/react-tabs";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { useState } from "react";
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
          <Tabs.List
            className="career-switch"
            aria-label="Experience view"
            data-view={calendar ? "calendar" : "timeline"}
          >
            {["Timeline", "Calendar"].map((view, index) => (
              <Tabs.Trigger key={view} value={view}>
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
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
                {view}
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
                  <div>{role.organization}</div>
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

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function ExperienceCalendar() {
  const [year, setYear] = useState<number | null>(null);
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

  const visibleYears = year === null ? years : [year];
  const from = visibleYears[0] * 12;
  const count = visibleYears.length * 12;
  const roles = timeline
    .map((role) => {
      const start = month(role.start);
      const end = role.end ? month(role.end) : Math.max(start, current);
      return { role, start, end };
    })
    .filter(({ start, end }) => start < from + count && end >= from);

  return (
    <div
      className="experience-calendar"
      style={{ "--months": count } as React.CSSProperties}
    >
      <div className="calendar-toolbar">
        <ToggleGroup.Root
          type="single"
          value={String(year ?? "all")}
          onValueChange={(value) => {
            if (value) setYear(value === "all" ? null : Number(value));
          }}
          aria-label="Filter experience by year"
          className="year-filters"
        >
          {[null, ...years].map((option) => (
            <ToggleGroup.Item
              key={option ?? "all"}
              value={String(option ?? "all")}
            >
              {" "}
              {option ?? "All years"}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
        <span role="status">
          {roles.length} {roles.length === 1 ? "role" : "roles"}
        </span>
      </div>
      <div className="calendar-head" aria-hidden="true">
        <span>Role &amp; organization</span>
        <div className="calendar-years">
          {visibleYears.map((y) => (
            <div key={y}>
              <strong>{y}</strong>
              <div>
                {monthNames.map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {roles.map(({ role, start, end }) => (
        <details key={role.title} open={!role.end}>
          <summary>
            <span className="role-name">
              <RoleIcon role={role} />
              <strong>{role.title}</strong>
              <span>{role.organization}</span>
              <span className="event-date">
                <time dateTime={role.start}>{label(role.start)}</time> –{" "}
                {role.end ? (
                  <time dateTime={role.end}>{label(role.end)}</time>
                ) : (
                  <b>Present</b>
                )}
              </span>
            </span>
            <span className="calendar-track" aria-hidden="true">
              {Array.from({ length: count }, (_, i) => {
                const active = from + i >= start && from + i <= end;
                return (
                  <span
                    key={from + i}
                    className={
                      active ? (role.end ? "worked" : "ongoing") : undefined
                    }
                  />
                );
              })}
            </span>
            <svg
              className="expand-role"
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="m5 8 5 5 5-5" />
            </svg>
          </summary>
          <p>{role.description}</p>
        </details>
      ))}
    </div>
  );
}
