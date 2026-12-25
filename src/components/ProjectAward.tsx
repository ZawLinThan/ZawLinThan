export default function ProjectAward({ award }: { award?: string[] }) {
  if (!award) return null;

  return (
    <strong className="award">
      <svg
        aria-hidden="true"
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 3h10v6a5 5 0 0 1-10 0zM7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5m-4 2v6m-4 1h8" />
      </svg>
      <span className="meta-row">
        {award.map((part) => (
          <span key={part}>{part}</span>
        ))}
      </span>
    </strong>
  );
}
