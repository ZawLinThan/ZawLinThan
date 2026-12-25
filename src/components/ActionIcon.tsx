interface ActionIconProps {
  name:
    | "previous"
    | "next"
    | "info"
    | "mail"
    | "document"
    | "play"
    | "swap"
    | "expand"
    | "download"
    | "linkedin"
    | "github";
}

const ActionIcon = ({ name }: ActionIconProps) => {
  const paths = {
    previous: <path d="m15 6-6 6 6 6" />,
    next: <path d="m9 6 6 6-6 6" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9.5" />
        <path d="M12 11v6M12 7v.2" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    document: <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h4" />,
    play: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m10 8 6 4-6 4z" />
      </>
    ),
    swap: <path d="M4 8h16l-4-4m4 12H4l4 4" />,
    expand: <path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5" />,
    download: (
      <>
        <path d="M12 3v12m-5-5 5 5 5-5" />
        <path d="M5 16v4h14v-4" />
      </>
    ),
    linkedin: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M7 10v7m0-10v.01M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
      </>
    ),
    github: (
      <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.4c0-1 .1-1.5-.5-2.1 3.1-.4 6.3-1.5 6.3-6.9a5.4 5.4 0 0 0-1.5-3.7c.2-.4.6-1.8-.1-3.6 0 0-1.2-.4-3.8 1.4a13 13 0 0 0-6.8 0C6 1.2 4.8 1.6 4.8 1.6c-.7 1.8-.3 3.2-.1 3.6a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.2 6.5 6.3 6.9-.6.6-.6 1.2-.5 2.1v3.4" />
    ),
  };

  return (
    <svg
      className="action-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
};

export default ActionIcon;
