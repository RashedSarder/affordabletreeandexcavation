import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/sections/service-detail";
import { getService, serviceHref, services } from "@/content/services";

export function generateStaticParams() {
  return services.filter((s) => s.category === "excavation").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/excavation/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService("excavation", slug);
  if (!service) return {};
  const url = serviceHref(service);
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: url },
    openGraph: { url, title: service.seoTitle, description: service.seoDescription },
  };
}

export default async function ServicePage({ params }: PageProps<"/excavation/[slug]">) {
  const { slug } = await params;
  const service = getService("excavation", slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
