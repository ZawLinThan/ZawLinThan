import ControlHint from "./ControlHint";
import { projectImages } from "../data/projectImages";
import ProjectImage from "./ProjectImage";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { Project } from "../data/projects";
import ActionIcon from "./ActionIcon";

export default function ProjectGallery({
  screenshots,
  video,
}: Pick<Project, "screenshots" | "video">) {
  const [index, setIndex] = useState(0);
  const [viewport, carousel] = useEmblaCarousel({
    loop: true,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  useEffect(() => {
    if (!carousel) return;
    const update = () => setIndex(carousel.selectedScrollSnap());
    carousel.on("select", update);
    return () => {
      carousel.off("select", update);
    };
  }, [carousel]);
  const count = screenshots.length + (video ? 1 : 0);
  const image = screenshots[index - (video ? 1 : 0)];
  const showingVideo = video && index === 0;
  if (!count) return null;

  function go(nextIndex: number) {
    // Only adjacent full-size images are mounted. Skip blank intermediate slides.
    const distance = Math.abs(nextIndex - index);
    carousel?.scrollTo(nextIndex, Math.min(distance, count - distance) > 1);
  }
  function step(delta: number) {
    go((index + count + delta) % count);
  }

  return (
    <section
      className="screenshot-gallery"
      aria-label="Project gallery"
      onKeyDown={(event) => {
        if (count <= 1) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          step(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(-1);
        }
      }}
    >
      <figure>
        <div className="gallery-frame" data-project-preview="" ref={viewport}>
          <div className="gallery-track">
            {video && (
              <div className="gallery-slide" inert={!showingVideo}>
                {showingVideo && (
                  <iframe
                    className="project-video"
                    src={video.embedUrl}
                    title={video.title}
                    loading="lazy"
                    allow="fullscreen"
                    allowFullScreen
                  />
                )}
              </div>
            )}
            {screenshots.map((slide, i) => {
              const distance = Math.abs(i + (video ? 1 : 0) - index);
              return (
                <a
                  key={slide.src}
                  className="gallery-slide"
                  inert={distance !== 0}
                  href={slide.src}
                  target="_blank"
                  rel="noreferrer"
                  draggable={false}
                  aria-label={`Open screenshot: ${slide.alt}`}
                >
                  {Math.min(distance, count - distance) <= 1 && (
                    <ProjectImage
                      variant="gallery"
                      src={slide.src}
                      alt={slide.alt}
                    />
                  )}
                </a>
              );
            })}
          </div>
        </div>
        <figcaption>
          <span aria-live="polite" aria-atomic="true">
            <span className="gallery-count">
              {index + 1} / {count}
            </span>
            <a
              href={showingVideo ? video.url : image.src}
              target="_blank"
              rel="noreferrer"
              title={showingVideo ? "Watch on Google Drive" : "Open full size"}
            >
              {showingVideo
                ? "Watch on Google Drive"
                : (image.caption ?? image.alt)}
              <ActionIcon name={showingVideo ? "play" : "expand"} />
            </a>
          </span>
          {count > 1 && (
            <div className="gallery-arrows">
              <ControlHint>
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() => step(-1)}
                >
                  <ActionIcon name="previous" />
                </button>
              </ControlHint>
              <ControlHint>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() => step(1)}
                >
                  <ActionIcon name="next" />
                </button>
              </ControlHint>
            </div>
          )}
        </figcaption>
      </figure>
      <div className="gallery-options">
        {video && (
          <button
            type="button"
            aria-pressed={index === 0}
            onClick={() => go(0)}
          >
            ▶ Demo
          </button>
        )}
        {screenshots.map((item, i) => (
          <button
            type="button"
            key={item.src}
            aria-pressed={index === i + (video ? 1 : 0)}
            onClick={() => go(i + (video ? 1 : 0))}
            aria-label={item.caption ?? item.alt}
            title={item.caption}
          >
            <img
              src={
                projectImages[item.src]
                  ? projectImages[item.src].base + "-160.webp"
                  : item.src
              }
              alt=""
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
