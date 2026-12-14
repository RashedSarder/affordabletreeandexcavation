/**
 * Service area.
 *
 * Only White House, TN is confirmed from public listings. Add nearby towns
 * here once the owner confirms the company works there. Each entry powers the
 * "Do you serve my area?" checker, the Service Area page and local SEO markup.
 */

export interface ServiceArea {
  name: string;
  county?: string;
  state: "TN" | "KY";
  zips: string[];
  primary?: boolean;
}

export const serviceAreas: ServiceArea[] = [
  { name: "White House", state: "TN", zips: ["37188"], primary: true },
];
