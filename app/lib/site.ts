import type { ImageKey } from "./images";

export const SITE = {
  name: "Children’s Aid Foundation",
  short: "CAFO",
  location: "Blantyre, Malawi",
  // TODO: replace with CAFO's real address. The contact form opens an
  // email to this address.
  email: "info@cafo.example",
  // Add full URLs to show social icons in the footer. Empty ones are hidden.
  social: { facebook: "", instagram: "", youtube: "" },
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/programs", label: "Our programs" },
  { href: "/work", label: "Our work" },
  { href: "/contact", label: "Contact" },
];

/** Used for the "Read more" tiles at the bottom of inner pages. */
export const PAGES: {
  href: string;
  title: string;
  text: string;
  image: ImageKey;
}[] = [
  {
    href: "/about",
    title: "About us",
    text: "Who we are, who we support and how we work with communities.",
    image: "community",
  },
  {
    href: "/programs",
    title: "Our programs",
    text: "Food, education, health and protection for children in need.",
    image: "school",
  },
  {
    href: "/work",
    title: "Our work",
    text: "Our objectives and the seven districts where we work.",
    image: "child",
  },
];
