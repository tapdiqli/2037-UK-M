const BLOB_PREFIX =
  "https://qokbynptuwcxxogg.public.blob.vercel-storage.com/partners/";

/** Resolve a brand logo filename to a display URL. */
export function resolveLogo(filename: string | null | undefined): string {
  if (!filename) return "/placeholder.svg";
  if (filename.startsWith("/")) return filename;
  if (filename.startsWith(BLOB_PREFIX)) {
    return `/deck-assets/${filename.replace(BLOB_PREFIX, "")}`;
  }
  if (filename.startsWith("http")) return filename;
  return `/deck-assets/${filename}`;
}
