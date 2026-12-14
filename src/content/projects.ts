import type { Photo } from "./media";

/**
 * Project portfolio.
 *
 * Add real company project photos only. Put files in /public/images/projects
 * and add an entry below. Add a `before` photo to show the project as an
 * interactive before/after comparison (use the same framing for both shots).
 *
 * Example:
 * {
 *   id: "oak-removal-2026",
 *   title: "Large oak removal over a driveway",
 *   category: "tree-removal",
 *   location: "White House, TN",
 *   description: "Removed a leaning oak in sections and hauled off the debris.",
 *   image: { src: "/images/projects/oak-after.jpg", alt: "Cleared driveway after oak removal", width: 1600, height: 1200 },
 *   before: { src: "/images/projects/oak-before.jpg", alt: "Leaning oak over the driveway", width: 1600, height: 1200 },
 * }
 */

export const projectCategories = [
  { id: "tree-removal", label: "Tree Removal" },
  { id: "tree-services", label: "Tree Services" },
  { id: "land-clearing", label: "Land Clearing" },
  { id: "excavation", label: "Excavation" },
  { id: "grading-drainage", label: "Grading & Drainage" },
  { id: "ponds", label: "Pond Projects" },
] as const;

export type ProjectCategory = (typeof projectCategories)[number]["id"];

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  location?: string;
  description?: string;
  /** The finished result (or the only photo). */
  image: Photo;
  /** Optional "before" shot for a before/after comparison. */
  before?: Photo;
}

export const projects: Project[] = [];
