import type { Metadata } from "next";
import { CategoryPage } from "@/components/sections/category-page";

export const metadata: Metadata = {
  title: "Tree Service in White House, TN: Removal, Trimming & Stump Grinding",
  description:
    "Tree service in White House, TN: tree removal, trimming and pruning, stump grinding, storm damage cleanup and lot clearing, with haul off. Call (615) 970-0360.",
  alternates: { canonical: "/tree-services" },
  openGraph: { url: "/tree-services" },
};

export default function TreeServicesPage() {
  return <CategoryPage category="tree" />;
}
