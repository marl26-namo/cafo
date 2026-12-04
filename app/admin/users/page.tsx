import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/app/lib/admin-auth";
import AdminUsersManager from "./users-manager";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  if (admin.role !== "admin") redirect("/admin");

  return <AdminUsersManager currentUserId={admin.id} email={admin.email} />;
}
