/**
 * Converts a string to a URL-friendly slug
 * Example: "Sarah Johnson" -> "sarah-johnson"
 */
export function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "") // Remove special characters
      .replace(/[\s_-]+/g, "-") // Replace spaces and underscores with hyphens
      .replace(/^-+|-+$/g, "")
  ) // Remove leading/trailing hyphens
}

/**
 * Generates a unique slug by appending a random string if needed
 */
export function generateUniqueSlug(
  name: string,
  existingSlugs: string[] = [],
): string {
  let slug = slugify(name)

  // If slug already exists, append a random short ID
  if (existingSlugs.includes(slug)) {
    const randomId = Math.random().toString(36).substring(2, 6)
    slug = `${slug}-${randomId}`
  }

  return slug
}
