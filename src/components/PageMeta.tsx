import { useLocation } from "react-router-dom";

const origin = "https://www.zawlinthan.me";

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
      <meta property="og:image" content={origin + "/social-preview.jpg"} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta
        property="og:image:alt"
        content="Zaw Lin Than, Computer Science at Georgia Tech"
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="description" content={description} />
    </>
  );
};

export default PageMeta;
