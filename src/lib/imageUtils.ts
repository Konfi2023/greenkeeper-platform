import { getMedia } from "@/redux/api-slices/api";

/**
 * Entscheidet, ob es sich um ein Sanity-Bild (URL) oder ein Backend-Bild (Hash) handelt.
 */
export const resolveImageUrl = (hashOrUrl: string | undefined | null) => {
  if (!hashOrUrl) return ""; // Kein Bild
  
  // Ist es bereits eine volle URL (z.B. von Sanity)?
  if (hashOrUrl.startsWith("http")) {
      return hashOrUrl;
  }
  
  // Ist es ein alter Hash? Dann bauen wir die Backend-URL
  return getMedia(hashOrUrl);
};