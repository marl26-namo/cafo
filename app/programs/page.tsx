import type { Metadata } from "next";
import ProgramsPage from "../pages/programs";

export const metadata: Metadata = { title: "Our programs" };

export const dynamic = "force-dynamic";

export default function Page() {
  return <ProgramsPage />;
}
