/**
 * Photography slots.
 *
 * Every slot below is empty on purpose: the site never shows stock photos as
 * if they were the company's work. Until a real photo is added, each slot
 * renders a branded panel built from the company's own logo artwork.
 *
 * To add a photo:
 *   1. Put the file in /public/images (for example /public/images/hero.jpg).
 *   2. Fill in the slot: { src: "/images/hero.jpg", alt: "...", width: 2400, height: 1600 }
 *      (width/height are the file's real pixel size).
 */

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const media: {
  /** Large background photo behind the homepage hero (landscape, 2400px+ wide). */
  hero: Photo | null;
  /** Tree-work side of the "Complete Property Solutions" split. */
  treeFeature: Photo | null;
  /** Excavation side of the "Complete Property Solutions" split. */
  excavationFeature: Photo | null;
  /** Background of the final call-to-action band. */
  finalCta: Photo | null;
  /** Photo for the About page (crew, owner or equipment). */
  about: Photo | null;
  /** One photo per service, keyed by the service slug in services.ts. */
  services: Partial<Record<string, Photo>>;
} = {
  hero: null,
  treeFeature: null,
  excavationFeature: null,
  finalCta: null,
  about: null,
  services: {},
};
