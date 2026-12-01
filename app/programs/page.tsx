import type { Metadata } from "next";
import ProgramsPage from "../pages/programs";

export const metadata: Metadata = { title: "Our programs" };

export default function Page() {
  return <ProgramsPage />;
}
