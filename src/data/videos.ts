/**
 * The video library. The /videos page, its nav link and its sitemap entry
 * all appear automatically once this list has an entry, and stay hidden
 * while it's empty. To publish a film: add a web encode (1080p H.264, a few
 * tens of MB) under public/video and a poster frame under public/images/video,
 * then add an entry here. Larger masters belong in external storage; that
 * host must then be added to media-src and img-src in next.config.ts.
 */
export interface Video {
  slug: string;
  title: string;
  /** One or two sentences, plain and calm, per the brand voice. */
  description: string;
  /** e.g. "2:14" */
  duration: string;
  /** e.g. "2026-12-15" */
  published: string;
  src: string;
  poster: string;
}

export const videos: Video[] = [];
