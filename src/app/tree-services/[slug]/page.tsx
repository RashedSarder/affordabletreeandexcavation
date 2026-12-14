import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/sections/service-detail";
import { getService, serviceHref, services } from "@/content/services";

export function generateStaticParams() {
  return services.filter((s) => s.category === "tree").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tree-services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService("tree", slug);
  if (!service) return {};
  const url = serviceHref(service);
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: url },
    openGraph: { url, title: service.seoTitle, description: service.seoDescription },
  };
}

export default async function ServicePage({ params }: PageProps<"/tree-services/[slug]">) {
  const { slug } = await params;
  const service = getService("tree", slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
