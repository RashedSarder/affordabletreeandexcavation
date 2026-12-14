import { excavationServices, serviceHref, treeServices } from "./services";

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Tree Services",
    href: "/tree-services",
    children: treeServices.map((s) => ({ label: s.title, href: serviceHref(s) })),
  },
  {
    label: "Excavation",
    href: "/excavation",
    children: excavationServices.map((s) => ({ label: s.title, href: serviceHref(s) })),
  },
  { label: "Our Projects", href: "/projects" },
  { label: "About Us", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];
