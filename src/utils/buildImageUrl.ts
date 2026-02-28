import { BASE_URL } from "../lib/config";

/**
 * Constructs a complete URL from a given path
 * If the path already contains 'https', returns it as is
 * Otherwise, concatenates BASE_URL with the trimmed path
 * @param path - The URL path or complete URL
 * @returns Complete URL string
 */
export const buildImageUrl = (path: string): string => {
  if (!path) return "";

  const trimmedPath = path.trim();

  // Check if the path already contains https
  if (trimmedPath.toLowerCase().includes("https")) {
    return trimmedPath;
  }

  // Remove leading slash if present to avoid double slashes
  const cleanPath = trimmedPath.startsWith("/")
    ? trimmedPath.slice(1)
    : trimmedPath;

  // Ensure BASE_URL doesn't end with slash and cleanPath doesn't start with slash
  const baseUrl = BASE_URL.endsWith("/") ? BASE_URL.slice(0, -1) : BASE_URL;

  return `${baseUrl}/${cleanPath}`;
};