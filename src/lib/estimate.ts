/** Shared rules for the estimate request form (used by the browser and the API route). */

export const ESTIMATE_LIMITS = {
  name: 100,
  phone: 30,
  email: 200,
  address: 300,
  description: 4000,
  maxPhotos: 5,
  /** Per-photo limit after browser-side compression. */
  maxPhotoBytes: 3 * 1024 * 1024,
  /** Total upload limit, kept under typical serverless request limits. */
  maxTotalBytes: 4 * 1024 * 1024,
};

export interface EstimateFields {
  name: string;
  phone: string;
  email: string;
  category: string;
  service: string;
  address: string;
  description: string;
}

export type FieldErrors = Partial<Record<keyof EstimateFields | "photos", string>>;

export function validateEstimate(f: EstimateFields): FieldErrors {
  const e: FieldErrors = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  else if (f.name.length > ESTIMATE_LIMITS.name) e.name = "That name is too long.";

  const digits = f.phone.replace(/\D/g, "");
  if (!digits) e.phone = "Please enter a phone number so we can reach you.";
  else if (digits.length < 10 || digits.length > 11) e.phone = "Please enter a 10-digit phone number.";

  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Please check the email address.";
  if (f.email.length > ESTIMATE_LIMITS.email) e.email = "That email address is too long.";

  if (f.category !== "tree" && f.category !== "excavation") e.category = "Choose tree services or excavation.";
  if (!f.address.trim()) e.address = "Please enter the property address or nearest road.";
  else if (f.address.length > ESTIMATE_LIMITS.address) e.address = "That address is too long.";

  if (!f.description.trim()) e.description = "Tell us a little about the project.";
  else if (f.description.length > ESTIMATE_LIMITS.description) e.description = "Please shorten the description.";
  return e;
}

export function estimateSummary(f: EstimateFields, serviceLabel: string, photoCount = 0) {
  const lines = [
    "Estimate request",
    `Name: ${f.name.trim()}`,
    `Phone: ${f.phone.trim()}`,
    f.email.trim() ? `Email: ${f.email.trim()}` : null,
    `Category: ${f.category === "tree" ? "Tree Services" : "Excavation"}`,
    `Service: ${serviceLabel}`,
    `Property: ${f.address.trim()}`,
    `Project: ${f.description.trim()}`,
    photoCount ? `Photos: ${photoCount} attached` : null,
  ];
  return lines.filter(Boolean).join("\n");
}
