"use client";

import Image from "next/image";
import { Suspense, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { Check, ChevronDown, CircleCheck, Copy, ImagePlus, LoaderCircle, MessageSquare, Phone, X } from "lucide-react";
import { excavationServices, treeServices, type ServiceCategory } from "@/content/services";
import { estimateSubmit, site } from "@/content/site";
import { ESTIMATE_LIMITS, estimateSummary, validateEstimate, type EstimateFields, type FieldErrors } from "@/lib/estimate";
import { FacebookIcon } from "@/components/ui/brand-icons";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "fallback";
interface PhotoItem {
  file: File;
  url: string;
}

const empty: EstimateFields = { name: "", phone: "", email: "", category: "", service: "", address: "", description: "" };

/** Downscale a photo in the browser so uploads stay small on mobile connections. */
async function compressImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  try {
    const bitmap = await createImageBitmap(file);
    const max = 1600;
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.8));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file; // e.g. HEIC in browsers that can't decode it; send as-is
  }
}

function Field({
  label,
  htmlFor,
  error,
  hint,
  optional,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between gap-2 text-[0.95rem] font-semibold text-charcoal">
        {label}
        {optional ? <span className="text-xs font-normal text-ink/50">Optional</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${htmlFor}-hint`} className="mt-1.5 text-sm text-ink/55">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const inputCls = (err?: string) =>
  cn(
    "block w-full rounded-md border bg-white px-3.5 py-3 text-base text-charcoal outline-none transition-[border-color,box-shadow] placeholder:text-ink/35 focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20",
    err ? "border-red-600" : "border-black/15",
  );

interface EstimateFormProps {
  defaultService?: string;
  defaultCategory?: ServiceCategory;
}

/** Pre-selects a service from links like /contact?service=tree-removal. */
function EstimateFormFromUrl(props: EstimateFormProps) {
  const fromUrl = useSearchParams().get("service");
  const slug = props.defaultService ?? fromUrl ?? undefined;
  return <EstimateFormInner key={slug ?? "none"} {...props} defaultService={slug} />;
}

export function EstimateForm(props: EstimateFormProps) {
  return (
    <Suspense fallback={<EstimateFormInner {...props} />}>
      <EstimateFormFromUrl {...props} />
    </Suspense>
  );
}

function EstimateFormInner({ defaultService, defaultCategory }: EstimateFormProps) {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [values, setValues] = useState<EstimateFields>(() => {
    const svc = [...treeServices, ...excavationServices].find((s) => s.slug === defaultService);
    return { ...empty, category: svc?.category ?? defaultCategory ?? "", service: svc?.slug ?? "" };
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const set = (key: keyof EstimateFields) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value, ...(key === "category" ? { service: "" } : {}) }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const serviceOptions = values.category === "tree" ? treeServices : values.category === "excavation" ? excavationServices : [];
  const serviceLabel = serviceOptions.find((s) => s.slug === values.service)?.title ?? "Not sure / other";
  const summary = estimateSummary(values, serviceLabel, photos.length);

  const addPhotos = async (files: FileList | null) => {
    if (!files?.length) return;
    const room = ESTIMATE_LIMITS.maxPhotos - photos.length;
    const picked = Array.from(files).filter((f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name)).slice(0, room);
    const compressed = await Promise.all(picked.map(compressImage));
    setPhotos((p) => [...p, ...compressed.map((file) => ({ file, url: URL.createObjectURL(file) }))]);
    setErrors((er) => ({ ...er, photos: files.length > room ? `You can attach up to ${ESTIMATE_LIMITS.maxPhotos} photos.` : undefined }));
    if (fileRef.current) fileRef.current.value = "";
  };

  const removePhoto = (i: number) =>
    setPhotos((p) => {
      URL.revokeObjectURL(p[i].url);
      return p.filter((_, j) => j !== i);
    });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validateEstimate(values);
    const total = photos.reduce((n, p) => n + p.file.size, 0);
    if (total > ESTIMATE_LIMITS.maxTotalBytes) found.photos = "Those photos are too large to send. Try fewer photos.";
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    const body = new FormData(e.currentTarget);
    body.delete("photos");
    photos.forEach((p) => body.append("photos", p.file, p.file.name));

    try {
      const res = await fetch("/api/estimate", { method: "POST", body });
      if (res.ok) {
        setStatus("success");
        return;
      }
      if (res.status === 400) {
        const data = (await res.json().catch(() => null)) as { fields?: FieldErrors } | null;
        if (data?.fields) {
          setErrors(data.fields);
          setStatus("idle");
          return;
        }
      }
      setStatus("fallback");
    } catch {
      setStatus("fallback");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard unavailable: the summary is visible to copy manually */
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-lg bg-white p-8 text-center shadow-sm ring-1 ring-black/5 sm:p-12" role="status">
        <CircleCheck className="mx-auto size-14 text-forest-600" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-charcoal">Thanks, {values.name.split(" ")[0]}! Your request is in.</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink/70">
          We&rsquo;ll reach out at {values.phone} to talk through your project. Need us sooner? Call{" "}
          <a href={site.phone.href} className="font-semibold text-forest-700 underline">
            {site.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  if (status === "fallback") {
    const smsHref = `sms:${site.phone.e164}?&body=${encodeURIComponent(summary)}`;
    return (
      <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-10" role="status">
        <h3 className="text-2xl font-extrabold tracking-tight text-charcoal">Almost there: send us your details</h3>
        <p className="mt-2 leading-relaxed text-ink/70">
          Your request couldn&rsquo;t be sent online right now. Your details are ready below. Call us, or send them by text
          message{photos.length ? " (attach your photos to the text)" : ""}.
        </p>
        <pre className="mt-6 max-h-64 overflow-auto rounded-md bg-bone p-4 font-sans text-[0.95rem] whitespace-pre-wrap text-ink/85 ring-1 ring-black/5">
          {summary}
        </pre>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={site.phone.href}
            className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-amber-cta px-5 font-display text-sm font-bold tracking-wide text-charcoal uppercase hover:bg-amber-cta-hover"
          >
            <Phone className="size-4" aria-hidden="true" /> Call {site.phone.display}
          </a>
          <a
            href={smsHref}
            className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-forest-700 px-5 font-display text-sm font-bold tracking-wide text-white uppercase hover:bg-forest-600"
          >
            <MessageSquare className="size-4" aria-hidden="true" /> Text these details
          </a>
          <button
            type="button"
            onClick={copy}
            className="flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-black/10 px-5 font-display text-sm font-bold tracking-wide text-charcoal uppercase hover:border-forest-600"
          >
            {copied ? <Check className="size-4 text-forest-600" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            {copied ? "Copied" : "Copy details"}
          </button>
          <a
            href={site.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-black/10 px-5 font-display text-sm font-bold tracking-wide text-charcoal uppercase hover:border-forest-600"
          >
            <FacebookIcon className="size-4 text-[#1877F2]" /> Message on Facebook
          </a>
        </div>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-forest-700 underline">
          Back to the form
        </button>
      </div>
    );
  }

  const describedBy = (k: keyof FieldErrors, hint?: boolean) =>
    errors[k] ? `${id(k)}-error` : hint ? `${id(k)}-hint` : undefined;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative rounded-lg bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8 lg:p-10">
      {/* Honeypot for spam bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" htmlFor={id("name")} error={errors.name}>
          <input
            id={id("name")}
            data-field="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            required
            maxLength={ESTIMATE_LIMITS.name}
            className={inputCls(errors.name)}
          />
        </Field>
        <Field label="Phone Number" htmlFor={id("phone")} error={errors.phone}>
          <input
            id={id("phone")}
            data-field="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(615) 555-0123"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
            required
            maxLength={ESTIMATE_LIMITS.phone}
            className={inputCls(errors.phone)}
          />
        </Field>
        <Field label="Email Address" htmlFor={id("email")} error={errors.email} optional className="sm:col-span-2">
          <input
            id={id("email")}
            data-field="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            maxLength={ESTIMATE_LIMITS.email}
            className={inputCls(errors.email)}
          />
        </Field>

        <fieldset className="sm:col-span-2" aria-describedby={errors.category ? `${id("category")}-error` : undefined}>
          <legend className="mb-1.5 text-[0.95rem] font-semibold text-charcoal">Service Category</legend>
          <div className="grid grid-cols-2 gap-3">
            {(
              [
                ["tree", "Tree Services", "Removal, trimming, stumps"],
                ["excavation", "Excavation", "Clearing, grading, drainage"],
              ] as const
            ).map(([val, label, sub], i) => (
              <label
                key={val}
                className={cn(
                  "relative flex cursor-pointer flex-col rounded-md border-2 p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-amber-cta",
                  values.category === val
                    ? val === "tree"
                      ? "border-forest-600 bg-forest-50"
                      : "border-earth-500 bg-earth-50"
                    : errors.category
                      ? "border-red-600"
                      : "border-black/10 hover:border-black/25",
                )}
              >
                <input
                  type="radio"
                  name="category"
                  value={val}
                  checked={values.category === val}
                  onChange={set("category")}
                  data-field={i === 0 ? "category" : undefined}
                  className="sr-only"
                />
                <span className="font-display font-bold text-charcoal">{label}</span>
                <span className="text-sm text-ink/60">{sub}</span>
                {values.category === val ? (
                  <Check className={cn("absolute top-3 right-3 size-5", val === "tree" ? "text-forest-600" : "text-earth-600")} aria-hidden="true" />
                ) : null}
              </label>
            ))}
          </div>
          {errors.category ? (
            <p id={`${id("category")}-error`} className="mt-1.5 text-sm font-semibold text-red-700">
              {errors.category}
            </p>
          ) : null}
        </fieldset>

        <Field
          label="Specific Service Needed"
          htmlFor={id("service")}
          hint={values.category ? undefined : "Choose a category first."}
          className="sm:col-span-2"
        >
          <div className="relative">
            <select
              id={id("service")}
              name="service"
              value={values.service}
              onChange={set("service")}
              disabled={!values.category}
              aria-describedby={describedBy("service", !values.category)}
              className={cn(inputCls(), "appearance-none pr-10 disabled:bg-bone disabled:text-ink/40")}
            >
              <option value="">Not sure / something else</option>
              {serviceOptions.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-ink/60" aria-hidden="true" />
          </div>
        </Field>

        <Field label="Property Address" htmlFor={id("address")} error={errors.address} className="sm:col-span-2">
          <input
            id={id("address")}
            data-field="address"
            name="address"
            autoComplete="street-address"
            placeholder="Street address, city"
            value={values.address}
            onChange={set("address")}
            aria-invalid={!!errors.address}
            aria-describedby={describedBy("address")}
            required
            maxLength={ESTIMATE_LIMITS.address}
            className={inputCls(errors.address)}
          />
        </Field>

        <Field label="Project Description" htmlFor={id("description")} error={errors.description} className="sm:col-span-2">
          <textarea
            id={id("description")}
            data-field="description"
            name="description"
            rows={5}
            placeholder="What needs to be done? Number and size of trees, area to clear, drainage problem, access to the property, timing…"
            value={values.description}
            onChange={set("description")}
            aria-invalid={!!errors.description}
            aria-describedby={describedBy("description")}
            required
            maxLength={ESTIMATE_LIMITS.description}
            className={cn(inputCls(errors.description), "resize-y")}
          />
        </Field>

        <div className="sm:col-span-2">
          <p className="mb-1.5 flex items-baseline justify-between text-[0.95rem] font-semibold text-charcoal">
            Project Photos <span className="text-xs font-normal text-ink/50">Optional, up to {ESTIMATE_LIMITS.maxPhotos}</span>
          </p>
          <div className="flex flex-wrap gap-3">
            {photos.map((p, i) => (
              <div key={p.url} className="relative size-20 overflow-hidden rounded-md ring-1 ring-black/10">
                <Image src={p.url} alt={`Selected photo ${i + 1}`} fill unoptimized sizes="80px" className="object-cover" />
                <button
                  type="button"
                  onClick={() => removePhoto(i)}
                  aria-label={`Remove photo ${i + 1}`}
                  className="absolute top-1 right-1 flex size-6 items-center justify-center rounded-full bg-black/70 text-white"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
            {photos.length < ESTIMATE_LIMITS.maxPhotos ? (
              <label
                htmlFor={id("photos")}
                className="flex size-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-md border-2 border-dashed border-black/15 text-ink/55 transition-colors hover:border-forest-600 hover:text-forest-700 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-amber-cta"
              >
                <ImagePlus className="size-6" aria-hidden="true" />
                <span className="text-xs font-semibold">Add</span>
                <input
                  ref={fileRef}
                  id={id("photos")}
                  type="file"
                  name="photos"
                  accept="image/*"
                  multiple
                  onChange={(e) => addPhotos(e.target.files)}
                  className="sr-only"
                  aria-describedby={errors.photos ? `${id("photos")}-error` : undefined}
                />
              </label>
            ) : null}
          </div>
          {errors.photos ? (
            <p id={`${id("photos")}-error`} className="mt-1.5 text-sm font-semibold text-red-700">
              {errors.photos}
            </p>
          ) : (
            <p className="mt-1.5 text-sm text-ink/55">Photos of the trees or area help us understand the job.</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-8 flex min-h-14 w-full items-center justify-center gap-2 rounded-md bg-amber-cta px-7 font-display text-[0.95rem] font-bold tracking-wide text-charcoal uppercase shadow-[0_8px_24px_-10px_rgba(240,180,41,0.7)] transition-colors hover:bg-amber-cta-hover disabled:opacity-70"
      >
        {status === "submitting" ? <LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> : null}
        {status === "submitting" ? "Sending…" : estimateSubmit}
      </button>
      <p className="mt-4 text-center text-sm text-ink/55">
        Prefer to talk?{" "}
        <a href={site.phone.href} className="font-semibold text-forest-700 underline underline-offset-2">
          Call {site.phone.display}
        </a>
      </p>
    </form>
  );
}
