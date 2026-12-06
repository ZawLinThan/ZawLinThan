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
          <p>A new version is available.</p>
          <div className="version-notice-actions">
            <button type="button" onClick={() => window.location.reload()}>
              Refresh
            </button>
            <button type="button" onClick={() => setUpdateAvailable(false)}>
              Later
            </button>
          </div>
        </aside>
      ) : null}
    </>
  );
};

export default VersionNotice;
