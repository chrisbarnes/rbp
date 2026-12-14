import NextImage from "next/image";
import { contentfulLoader, isContentfulImage } from "../../lib/imageLoader";

// Drop-in replacement for next/image that never uses Vercel's image optimization.
// Contentful images are resized by Contentful; anything else (e.g. Instagram)
// is served as-is.
const Image = (props) =>
  isContentfulImage(props.src) ? <NextImage loader={contentfulLoader} {...props} /> : <NextImage {...props} unoptimized />;

export default Image;
