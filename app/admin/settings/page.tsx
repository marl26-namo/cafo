import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/app/lib/admin-auth";
import AdminSettings from "./settings-manager";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  if (admin.role !== "admin") redirect("/admin");

  return <AdminSettings email={admin.email} />;
}
