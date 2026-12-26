import ControlHint from "./ControlHint";
import { toast } from "sonner";
import { useState, type ReactNode, type MouseEvent } from "react";
import { resumeFilename, resumePdfUrl } from "../data/resume";

const ResumeDownload = ({
  toasterId,
  className,
  children,
  iconOnly = false,
  url = resumePdfUrl,
  filename = resumeFilename,
  documentLabel = "résumé",
}: {
  toasterId: string;
  className?: string;
  children: ReactNode;
  iconOnly?: boolean;
  url?: string;
  filename?: string;
  documentLabel?: string;
}) => {
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState(false);

  const download = async (event: MouseEvent<HTMLAnchorElement>) => {
    // Preserve the usual browser behavior for opening a link with modifier keys.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    if (url === resumePdfUrl) {
      toast("Résumé download requested", { toasterId });
      return;
    }
    event.preventDefault();
    if (downloading) return;
    setDownloading(true);
    setError(false);
    try {
      const response = await fetch(url, { credentials: "omit" });
      if (
        !response.ok ||
        !response.headers.get("content-type")?.includes("application/pdf")
      ) {
        throw new Error("PDF export unavailable");
      }
      const objectUrl = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success("Download started", { toasterId });
      setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    } catch {
      setError(true);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <>
      <ControlHint inline>
        <a
          className={className}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={download}
          aria-disabled={downloading}
          aria-busy={downloading}
          aria-label={
            iconOnly
              ? downloading
                ? `Downloading ${documentLabel}`
                : `Download ${documentLabel}`
              : undefined
          }
        >
          {downloading && !iconOnly
            ? `Downloading ${documentLabel}…`
            : children}
        </a>
      </ControlHint>
      {error && (
        <span role="alert">
          Download failed. Try again or{" "}
          <a href={url} target="_blank" rel="noopener noreferrer">
            open the PDF directly
          </a>
          .
        </span>
      )}
    </>
  );
};

export default ResumeDownload;
