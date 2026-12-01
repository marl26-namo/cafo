import type { Metadata } from "next";
import OurWorkPage from "../pages/work";

export const metadata: Metadata = { title: "Our work" };

export default function Page() {
  return <OurWorkPage />;
}
