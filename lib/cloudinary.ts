const CLOUD = "ddu33nzrb";
const BASE = `https://res.cloudinary.com/${CLOUD}/image/upload`;

/**
 * Returns an optimised Cloudinary URL.
 * - Adds f_auto,q_auto transformations (auto format + quality)
 * - Accepts either a full https://res.cloudinary.com/... URL or a bare public_id
 */
export function cloudinaryUrl(
  input: string,
  transforms = "f_auto,q_auto"
): string {
  if (!input || input.startsWith("/")) return input; // local or placeholder
  if (input.startsWith(BASE)) {
    // Already a full Cloudinary URL — inject transforms after /upload/
    return input.replace(`${BASE}/`, `${BASE}/${transforms}/`);
  }
  // Bare public_id
  return `${BASE}/${transforms}/${input}`;
}
