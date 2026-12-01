import type { Metadata } from "next";
import AboutUsPage from "../pages/about-us";

export const metadata: Metadata = { title: "About us" };

export default function Page() {
  return <AboutUsPage />;
}
