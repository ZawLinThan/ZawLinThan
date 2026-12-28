import * as Tooltip from "@radix-ui/react-tooltip";
import { useEffect, useState } from "react";

declare const __BUILD_VERSION__: string;

const checkInterval = 60_000;

const VersionNotice = () => {
  const [updateAvailable, setUpdateAvailable] = useState(false);

  useEffect(() => {
    if (!__BUILD_VERSION__) return;

    let pending: AbortController | undefined;
    let foundUpdate = false;

    const checkVersion = async () => {
      if (document.hidden || pending || foundUpdate) return;

      const request = new AbortController();
      pending = request;

      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}build-version.json`,
          { cache: "no-store", signal: request.signal },
        );

        if (!response.ok) return;

        const data = await response.json();
        const version = data?.version;

        if (
          !request.signal.aborted &&
          typeof version === "string" &&
          version &&
          version !== __BUILD_VERSION__
        ) {
          foundUpdate = true;
          setUpdateAvailable(true);
        }
      } catch {
        // Retry on the next check if the deployment or network is unavailable.
      } finally {
        pending = undefined;
      }
    };

    void checkVersion();
    const timer = window.setInterval(checkVersion, checkInterval);
    document.addEventListener("visibilitychange", checkVersion);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", checkVersion);
      pending?.abort();
    };
  }, []);

  return (
    <>
      <div className="version-notice-announcement" role="status">
        {updateAvailable ? "A new version is available." : ""}
      </div>
      {updateAvailable ? (
        <aside className="version-notice" aria-label="Site update">
          New version available
          <Tooltip.Root delayDuration={0}>
            <Tooltip.Trigger
              className="version-refresh"
              aria-label="Refresh"
              onClick={() => window.location.reload()}
            >
              {/* IconPark Outline Refresh */}
              <svg
                width="16"
                height="16"
                viewBox="0 0 48 48"
                aria-hidden="true"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="4"
                  d="M42 8v16M6 24v16m36-16c0-9.941-8.059-18-18-18a17.95 17.95 0 0 0-12.952 5.5M6 24c0 9.941 8.059 18 18 18a17.94 17.94 0 0 0 12.5-5.048"
                />
              </svg>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content className="version-tooltip" sideOffset={10}>
                Refresh
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
          <button
            type="button"
            className="version-dismiss"
            aria-label="Dismiss"
            onClick={() => setUpdateAvailable(false)}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 16 16"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </aside>
      ) : null}
    </>
  );
};

export default VersionNotice;
