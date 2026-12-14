// Serve Contentful images straight from Contentful's own Images API instead of
// Vercel's image optimization. Contentful resizes and compresses on its CDN, so
// pages stay fast and the Vercel Hobby image limits are never touched.
// https://www.contentful.com/developers/docs/references/images-api/

const CONTENTFUL_IMAGE_HOST = "images.ctfassets.net";
const CONTENTFUL_MAX_WIDTH = 4000;

export const isContentfulImage = (src) => {
  if (typeof src !== "string") return false;
  try {
    return new URL(src).hostname === CONTENTFUL_IMAGE_HOST;
  } catch {
    return false;
  }
};

export const contentfulLoader = ({ src, width, quality }) => {
  const url = new URL(src);
  url.searchParams.set("w", String(Math.min(width, CONTENTFUL_MAX_WIDTH)));
  url.searchParams.set("q", String(quality || 75));
  if (!url.searchParams.has("fm")) url.searchParams.set("fm", "webp");
  return url.toString();
};
