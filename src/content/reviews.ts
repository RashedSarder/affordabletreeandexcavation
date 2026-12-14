/**
 * Customer reviews.
 *
 * Only paste reviews exactly as they appear on Google (or another public
 * source), with the reviewer's public display name. Never write or edit
 * review text. The reviews section shows the rating summary and links to
 * Google until reviews are added here.
 *
 * Example:
 * {
 *   author: "Jane D.",
 *   rating: 5,
 *   text: "Exact review text copied from Google…",
 *   date: "2026-10",
 *   source: "Google",
 *   tags: ["tree-removal"],
 * }
 */

export interface Review {
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** Year-month the review was posted, e.g. "2026-10". */
  date?: string;
  source: "Google" | "Facebook";
  /** Direct link to the review, if available. */
  url?: string;
  /** Optional service slugs the review mentions, used to show it on service pages. */
  tags?: string[];
}

export const reviews: Review[] = [];
