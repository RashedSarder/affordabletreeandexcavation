import { services } from "@/content/services";
import { site } from "@/content/site";
import { ESTIMATE_LIMITS, estimateSummary, validateEstimate, type EstimateFields } from "@/lib/estimate";

/*
 * Receives estimate requests from the website form.
 *
 * Delivery (configure one in the hosting environment; see .env.example):
 *   - RESEND_API_KEY + ESTIMATE_TO_EMAIL  -> email with photos attached
 *   - ESTIMATE_WEBHOOK_URL                -> JSON POST (Zapier, Make, n8n...)
 * With neither configured, it answers 503 and the form falls back to a
 * pre-filled call/text so no request is silently lost.
 */

const json = (body: unknown, status = 200) => Response.json(body, { status });

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function field(form: FormData, key: string) {
  const v = form.get(key);
  return typeof v === "string" ? v : "";
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "invalid_request" }, 400);
  }

  // Honeypot: real visitors never see or fill this field.
  if (field(form, "company")) return json({ ok: true });

  const fields: EstimateFields = {
    name: field(form, "name"),
    phone: field(form, "phone"),
    email: field(form, "email"),
    category: field(form, "category"),
    service: field(form, "service"),
    address: field(form, "address"),
    description: field(form, "description"),
  };

  const errors = validateEstimate(fields);

  const photos = form.getAll("photos").filter((p): p is File => typeof p !== "string" && p.size > 0);
  const total = photos.reduce((n, p) => n + p.size, 0);
  if (photos.length > ESTIMATE_LIMITS.maxPhotos) errors.photos = `Please attach up to ${ESTIMATE_LIMITS.maxPhotos} photos.`;
  else if (photos.some((p) => !p.type.startsWith("image/") || p.size > ESTIMATE_LIMITS.maxPhotoBytes) || total > ESTIMATE_LIMITS.maxTotalBytes)
    errors.photos = "Photos must be images and a few megabytes in total.";

  if (Object.keys(errors).length) return json({ error: "validation", fields: errors }, 400);

  const serviceLabel = services.find((s) => s.slug === fields.service)?.title ?? "Not sure / other";
  const summary = estimateSummary(fields, serviceLabel, photos.length);

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.ESTIMATE_TO_EMAIL;
  const webhook = process.env.ESTIMATE_WEBHOOK_URL;

  try {
    if (resendKey && to) {
      const attachments = await Promise.all(
        photos.map(async (p, i) => ({
          filename: p.name || `photo-${i + 1}.jpg`,
          content: Buffer.from(await p.arrayBuffer()).toString("base64"),
        })),
      );
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.ESTIMATE_FROM_EMAIL || "Website Estimates <onboarding@resend.dev>",
          to: to.split(",").map((s) => s.trim()),
          reply_to: fields.email.trim() || undefined,
          subject: `Estimate request: ${serviceLabel} – ${fields.name.trim()}`,
          text: `${summary}\n\nSent from the ${site.shortName} website.`,
          html: `<pre style="font:15px/1.5 system-ui,sans-serif;white-space:pre-wrap">${escapeHtml(summary)}</pre>`,
          attachments,
        }),
      });
      if (!res.ok) throw new Error(`Resend responded ${res.status}`);
      return json({ ok: true });
    }

    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, serviceLabel, summary, photoCount: photos.length, submittedAt: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      return json({ ok: true });
    }
  } catch (err) {
    console.error("Estimate delivery failed:", err);
    return json({ error: "delivery_failed" }, 502);
  }

  return json({ error: "not_configured" }, 503);
}
