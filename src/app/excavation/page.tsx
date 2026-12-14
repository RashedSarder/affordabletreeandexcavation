import type { Metadata } from "next";
import { CategoryPage } from "@/components/sections/category-page";

export const metadata: Metadata = {
  title: "Excavation Contractor in White House, TN: Clearing, Grading & Drainage",
  description:
    "Excavation in White House, TN: site preparation, land clearing, grading and driveway prep, French and storm drains, curtain drains, swales and pond construction. Call (615) 970-0360.",
  alternates: { canonical: "/excavation" },
  openGraph: { url: "/excavation" },
};

export default function ExcavationPage() {
  return <CategoryPage category="excavation" />;
}
