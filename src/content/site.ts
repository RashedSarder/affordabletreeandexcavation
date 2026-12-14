/**
 * Business facts used across the site.
 *
 * Everything here was verified from public listings (Better Business Bureau,
 * Alignable, the company's Facebook page and logo) or supplied in the project
 * brief. Do not add licences, insurance, years in business or guarantees here
 * unless the owner confirms them.
 */

const PLACE_ID = "ChIJIfbR-fdHNwERBlg9YOAkEoY";

export const site = {
  name: "Affordable Tree Service & Excavation LLC",
  shortName: "Affordable Tree Service & Excavation",
  owner: "Michael Cox",

  /** The services line printed on the company's own logo. */
  logoTagline: ["Trimming", "Haul Off", "Stump Grinding", "Excavation"],

  phone: {
    display: "(615) 970-0360",
    e164: "+16159700360",
    href: "tel:+16159700360",
  },

  address: {
    locality: "White House",
    region: "TN",
    regionName: "Tennessee",
    postalCode: "37188",
    poBox: "1415",
    country: "US",
  },

  facebook: "https://www.facebook.com/AffordableTreeandExcavationLLC/",
  googlePlaceId: PLACE_ID,
  googleMaps: `https://www.google.com/maps/place/?q=place_id:${PLACE_ID}`,
  googleWriteReview: `https://search.google.com/local/writereview?placeid=${PLACE_ID}`,
  mapEmbed:
    "https://www.google.com/maps?q=Affordable+Tree+Service+%26+Excavation+LLC,+White+House,+TN+37188&z=11&output=embed",

  /** Google rating as supplied in the project brief. Update as reviews come in. */
  rating: { value: 5.0, count: 38, source: "Google" },

  /**
   * Set to true only once the owner confirms estimates are free.
   * It switches every CTA from "Request an Estimate" to "Get a Free Estimate".
   */
  freeEstimates: false,

  /** Public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL in production. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
} as const;

export const estimateCta = site.freeEstimates ? "Get a Free Estimate" : "Request an Estimate";
export const estimateSubmit = site.freeEstimates ? "Request My Free Estimate" : "Request My Estimate";
export const locationLabel = `${site.address.locality}, ${site.address.region}`;
export const ratingLabel = `${site.rating.value.toFixed(1)}-Star ${site.rating.source} Rating`;
export const reviewCountLabel = `${site.rating.count} Customer Reviews`;
