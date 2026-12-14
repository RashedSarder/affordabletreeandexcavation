import { ArrowUpRight, PenLine, Quote } from "lucide-react";
import { reviews, type Review } from "@/content/reviews";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { FacebookIcon, GoogleIcon } from "@/components/ui/brand-icons";
import { Stars } from "@/components/ui/stars";
import { Reveal } from "@/components/ui/reveal";

function formatDate(d?: string) {
  if (!d) return null;
  const [y, m] = d.split("-").map(Number);
  if (!y) return null;
  return m ? new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" }) : String(y);
}

function ReviewCard({ review }: { review: Review }) {
  const date = formatDate(review.date);
  return (
    <figure className="flex h-full flex-col rounded-lg bg-white p-7 shadow-sm ring-1 ring-black/5">
      <div className="flex items-center justify-between">
        <Stars value={review.rating} />
        {review.source === "Google" ? <GoogleIcon className="size-5" /> : <FacebookIcon className="size-5 text-[#1877F2]" />}
      </div>
      <blockquote className="mt-5 flex-1 leading-relaxed text-ink/80">
        <p>&ldquo;{review.text}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6 border-t border-black/5 pt-4 text-sm">
        <span className="font-display font-bold text-charcoal">{review.author}</span>
        <span className="text-ink/50">
          {" "}
          &middot; {review.source} review{date ? `, ${date}` : ""}
        </span>
        {review.url ? (
          <a href={review.url} target="_blank" rel="noopener noreferrer" className="ml-2 font-semibold text-forest-700 underline-offset-2 hover:underline">
            View
          </a>
        ) : null}
      </figcaption>
    </figure>
  );
}

export function ReviewsSection({ limit = 6, headingLevel = "h2" }: { limit?: number; headingLevel?: "h1" | "h2" }) {
  const shown = reviews.slice(0, limit);
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <SectionHeading
          as={headingLevel}
          eyebrow="Customer reviews"
          title={<span id="reviews-heading">Rated {site.rating.value.toFixed(1)} stars by our customers on Google</span>}
          intro="Our customers' feedback is what keeps the phone ringing. Read their reviews on Google, and if we've worked on your property, we'd be grateful for yours."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-lg bg-forest-800 p-8 text-white sm:p-10">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex size-12 items-center justify-center rounded-full bg-white">
                    <GoogleIcon className="size-6" />
                  </span>
                  <span className="font-display text-sm font-bold tracking-wider text-white/70 uppercase">Google Reviews</span>
                </div>
                <p className="mt-8 flex items-end gap-4">
                  <span className="font-display text-7xl leading-none font-black">{site.rating.value.toFixed(1)}</span>
                  <span className="pb-2">
                    <Stars size={22} />
                    <span className="mt-1 block text-white/70">{site.rating.count} customer reviews</span>
                  </span>
                </p>
              </div>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <ButtonLink href={site.googleMaps} variant="light">
                  Read Google Reviews <ArrowUpRight className="size-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href={site.googleWriteReview} variant="outline-light">
                  <PenLine className="size-4" aria-hidden="true" /> Leave a Review
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          {shown.length > 0 ? (
            <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {shown.map((r, i) => (
                <Reveal as="li" key={r.author + i} delay={(i % 2) * 80}>
                  <ReviewCard review={r} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <Reveal className="lg:col-span-7">
              <div className="flex h-full flex-col justify-center rounded-lg bg-bone p-8 ring-1 ring-black/5 sm:p-10">
                <Quote className="size-10 text-forest-600" aria-hidden="true" />
                <p className="mt-6 font-serif text-2xl leading-snug text-charcoal italic sm:text-3xl">
                  A {site.rating.value.toFixed(1)}-star average across {site.rating.count} Google reviews.
                </p>
                <p className="mt-4 max-w-xl leading-relaxed text-ink/70">
                  Read what homeowners and landowners in and around White House, TN have to say about our tree removal,
                  stump grinding, clearing and excavation work, straight from the source.
                </p>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
                  <a href={site.googleMaps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-forest-700 hover:underline">
                    <GoogleIcon className="size-4" /> Reviews on Google
                  </a>
                  <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-forest-700 hover:underline">
                    <FacebookIcon className="size-4 text-[#1877F2]" /> Recommendations on Facebook
                  </a>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
