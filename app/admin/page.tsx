import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/app/lib/admin-auth";
import AdminDashboard from "./dashboard";
export const dynamic = "force-dynamic";
export default async function AdminPage() { const admin = await getCurrentAdmin(); if (!admin) redirect("/admin/login"); return <AdminDashboard canManageUsers={admin.role === "admin"} email={admin.email} />; }
