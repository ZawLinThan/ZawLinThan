import { useEffect, useRef, useState, type CSSProperties } from "react";
import { projectImages } from "../data/projectImages";

const sizes = {
  home: "(max-width: 800px) 86vw, min(54vw, 760px)",
  card: "(max-width: 780px) 90vw, (max-width: 1050px) 45vw, 380px",
  gallery: "(max-width: 960px) 94vw, min(50vw, 680px)",
};

function sources(src: string) {
  const data = projectImages[src];
  if (!data) return { src, srcSet: undefined };
  const variants = data.widths.slice(1);
  return {
    src: data.base + "-" + (variants[1] ?? variants[0]) + ".webp",
    srcSet: variants
      .map((w) => data.base + "-" + w + ".webp " + w + "w")
      .join(", "),
  };
}

export default function ProjectImage({
  src,
  alt,
  variant,
}: {
  src: string;
  alt: string;
  variant: keyof typeof sizes;
}) {
  const data = projectImages[src];
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const image = ref.current;
    if (!image) return;
    const ready = () => setLoaded(true);
    if (image.complete && image.naturalWidth) ready();
    else image.addEventListener("load", ready, { once: true });
    return () => image.removeEventListener("load", ready);
  }, [src, fallback]);
  return (
    <span
      className="project-image"
      data-project-preview={variant === "home" ? "" : undefined}
      data-loaded={loaded || !data || undefined}
      style={
        data
          ? ({ "--preview": "url(" + data.blur + ")" } as CSSProperties)
          : undefined
      }
    >
      <img
        ref={ref}
        {...(fallback ? { src } : sources(src))}
        sizes={sizes[variant]}
        width={data?.width}
        height={data?.height}
        alt={alt}
        loading={variant === "gallery" ? "eager" : "lazy"}
        decoding="async"
        onError={() => {
          if (fallback || !data) setLoaded(true);
          else setFallback(true);
        }}
      />
    </span>
  );
}
