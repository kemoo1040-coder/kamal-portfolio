export type ParsedVideoSource =
  | { kind: 'iframe'; src: string; provider: 'YouTube' | 'Vimeo' | 'Google Drive' }
  | { kind: 'video'; src: string };

/**
 * Converts a direct video URL, YouTube/Shorts link, Vimeo link, or Google Drive
 * share link into an embeddable player configuration for large (>20 MB) videos.
 */
export function parseVideoUrl(url: string): ParsedVideoSource {
  const trimmed = url.trim();

  // YouTube (standard, short URL, or Shorts)
  const ytMatch =
    trimmed.match(/youtu\.be\/([A-Za-z0-9_-]{11})/) ||
    trimmed.match(/youtube\.com\/shorts\/([A-Za-z0-9_-]{11})/) ||
    trimmed.match(/youtube\.com\/embed\/([A-Za-z0-9_-]{11})/) ||
    trimmed.match(/[?&]v=([A-Za-z0-9_-]{11})/);
  if (ytMatch) {
    return {
      kind: 'iframe',
      provider: 'YouTube',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`,
    };
  }

  // Vimeo
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return {
      kind: 'iframe',
      provider: 'Vimeo',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?title=0&byline=0&portrait=0`,
    };
  }

  // Google Drive file share link -> /preview embed
  const driveMatch =
    trimmed.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/) ||
    trimmed.match(/drive\.google\.com\/open\?id=([A-Za-z0-9_-]+)/);
  if (driveMatch) {
    return {
      kind: 'iframe',
      provider: 'Google Drive',
      src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  // Direct video stream (MP4, WebM, MOV, CDN URL)
  return { kind: 'video', src: trimmed };
}
