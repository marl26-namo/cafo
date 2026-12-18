import type { Metadata } from "next";
import ContactPage from "../pages/contact";

export const metadata: Metadata = { title: "Contact" };

export const dynamic = "force-dynamic";

export default function Page() {
  return <ContactPage />;
}
