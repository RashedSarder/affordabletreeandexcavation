import type { Metadata } from "next";
import { ProjectsShowcase } from "@/components/sections/projects-showcase";
import { SplitSolutions } from "@/components/sections/split-solutions";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Our Projects: Tree Removal, Land Clearing & Excavation Work",
  description:
    "Tree removal, stump grinding, land clearing, excavation, grading, drainage and pond projects by Affordable Tree Service & Excavation in White House, TN.",
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Our Projects", href: "/projects" },
        ])}
      />
      <ProjectsShowcase full />
      <SplitSolutions />
      <FinalCta />
    </>
  );
}
