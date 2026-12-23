import { useId, useRef, type ReactNode } from "react";
import { resumeViewUrl, resumePdfUrl, resumeFilename } from "../data/resume";
import ResumeDownload from "./ResumeDownload";
import ActionIcon from "./ActionIcon";

const ResumeViewer = ({
  className,
  children,
  documentTitle = "Zaw Lin Than — Résumé",
  previewUrl = resumeViewUrl,
  downloadUrl = resumePdfUrl,
  downloadFilename = resumeFilename,
  triggerLabel,
  documentLabel = "résumé",
}: {
  className?: string;
  children: ReactNode;
  documentTitle?: string;
  previewUrl?: string;
  downloadUrl?: string;
  downloadFilename?: string;
  triggerLabel?: string;
  documentLabel?: string;
}) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  return (
    <>
      <button
        type="button"
        className={`resume-trigger ${className ?? ""}`}
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        aria-label={triggerLabel}
      >
        {children}
      </button>
      <dialog
        className="resume-dialog"
        ref={dialog}
        aria-labelledby={headingId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="resume-toolbar">
          <h2 id={headingId}>{documentTitle}</h2>
          <div className="resume-toolbar-actions">
            <ResumeDownload
              className="resume-icon-button"
              iconOnly
              url={downloadUrl}
              filename={downloadFilename}
              documentLabel={documentLabel}
            >
              <ActionIcon name="download" />
            </ResumeDownload>
            <button
              type="button"
              className="resume-icon-button"
              aria-label="Close preview"
              title="Close preview"
              onClick={() => dialog.current?.close()}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m6 6 12 12M6 18 18 6" />
              </svg>
            </button>
          </div>
        </div>
        <iframe src={previewUrl} title={documentTitle} loading="lazy" />
      </dialog>
    </>
  );
};

export default ResumeViewer;
