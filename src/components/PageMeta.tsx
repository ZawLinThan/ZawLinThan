import { useLocation } from "react-router-dom";

const origin = "https://www.zawlinthan.me";
const socialImage = "https://zawlinthan.me/social-preview.png";

const PageMeta = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  const { pathname } = useLocation();
  const url = origin + (pathname.replace(/\/+$/, "") || "/");
  const pageTitle =
    pathname === "/"
      ? "Zaw Lin Than — Computer Science at Georgia Tech"
      : `${title} | Zaw Lin Than`;

  return (
    <>
      <title>{pageTitle}</title>
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Zaw Lin Than" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={socialImage} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Zaw Lin Than, Computer Science at Georgia Tech"
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={socialImage} />
      <meta name="description" content={description} />
      {pathname === "/" && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": url + "#person",
            name: "Zaw Lin Than",
            url,
            description,
            image: socialImage,
            affiliation: {
              "@type": "CollegeOrUniversity",
              name: "Georgia Institute of Technology",
            },
            alumniOf: {
              "@type": "CollegeOrUniversity",
              name: "Santa Monica College",
            },
            knowsAbout: [
              "Computer Science",
              "Artificial Intelligence",
              "Information Internetworks",
            ],
            sameAs: [
              "https://github.com/ZawLinThan",
              "https://www.linkedin.com/in/zaw-lin-than-88541b192",
            ],
          }).replace(/</g, "\\u003c")}
        </script>
      )}
    </>
  );
};

export default PageMeta;
