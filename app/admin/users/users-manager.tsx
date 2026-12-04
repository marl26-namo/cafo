"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LogoMark from "@/app/components/logo-mark";

type AdminRole = "admin" | "editor";
type AdminUser = {
  id: string;
  email: string;
  role: AdminRole;
  isActive: boolean;
  createdAt: string;
  lastLoginAt: string | null;
};

export default function AdminUsersManager({ currentUserId }: { currentUserId: string }) {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AdminRole>("editor");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const router = useRouter();

  async function loadUsers() {
    const response = await fetch("/api/admin/users");
    const data = await response.json();
    if (response.status === 401 || response.status === 403) {
      router.replace("/admin/login");
      setLoading(false);
      return;
    }
    if (!response.ok) {
      setStatus(data.error || "Unable to load users");
      setLoading(false);
      return;
    }
    setUsers(data.users);
    setLoading(false);
  }

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/users").then(async response => {
      const data = await response.json();
      if (cancelled) return;
      if (!response.ok) {
        setStatus(data.error || "Unable to load users");
        setLoading(false);
        return;
      }
      setUsers(data.users);
      setLoading(false);
    }).catch(error => {
      if (cancelled) return;
      console.error("Unable to load admin users:", error);
      setStatus("Unable to load users");
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  async function createUser(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setStatus("");
    const response = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    });
    const data = await response.json();
    setBusy(false);
    if (!response.ok) {
      setStatus(data.error || "Unable to create user");
      return;
    }
    setEmail("");
    setPassword("");
    setStatus("User created.");
    await loadUsers();
  }

  async function updateUser(id: string, changes: { role?: AdminRole; isActive?: boolean; password?: string }): Promise<boolean> {
    setBusy(true);
    setStatus("");
    const response = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...changes }),
    });
    const data = await response.json();
    setBusy(false);
    if (!response.ok) {
      setStatus(data.error || "Unable to update user");
      return false;
    }
    setStatus("User updated.");
    await loadUsers();
    return true;
  }

  async function logout() {
    const response = await fetch("/api/admin/login", { method: "DELETE" });
    if (response.ok) router.replace("/admin/login");
    else setStatus("Unable to sign out. Please try again.");
  }

  return <main className="min-h-screen bg-mist text-ink">
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <Link href="/admin" className="flex items-center gap-3">
          <LogoMark className="h-14 w-14" />
          <span>
            <span className="block text-sm font-extrabold leading-tight tracking-tight">CHILDREN&apos;S <span className="text-accent">AID</span></span>
            <span className="block text-[10px] font-bold tracking-[.19em] text-brand">FOUNDATION</span>
            <span className="mt-1 block text-sm font-semibold">Admin users</span>
          </span>
        </Link>
        <div className="flex gap-3">
          <a href="/admin" className="rounded-lg border border-line bg-white px-4 py-2 text-sm hover:bg-mist">Dashboard</a>
          <button onClick={logout} className="rounded-lg border border-line bg-white px-4 py-2 text-sm hover:bg-mist">Sign out</button>
        </div>
      </div>
    </header>

    <div className="mx-auto max-w-5xl space-y-8 px-5 py-8">
      <section className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-7">
        <h2 className="text-xl font-semibold">Add an account</h2>
        <p className="mt-2 text-sm text-muted">Passwords must be at least 12 characters. Share initial passwords securely.</p>
        <form onSubmit={createUser} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm">Email
            <input type="email" autoComplete="off" required maxLength={254} value={email} onChange={event => setEmail(event.target.value)} className="mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15" />
          </label>
          <label className="text-sm">Initial password
            <input type="password" autoComplete="new-password" required minLength={12} maxLength={128} value={password} onChange={event => setPassword(event.target.value)} className="mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15" />
          </label>
          <label className="text-sm">Role
            <select value={role} onChange={event => setRole(event.target.value as AdminRole)} className="mt-2 w-full rounded-lg border border-line bg-white px-4 py-3 focus:border-brand focus:ring-2 focus:ring-brand/15">
              <option value="editor">Editor — manage site content</option>
              <option value="admin">Administrator — manage users</option>
            </select>
          </label>
          <div className="flex items-end">
            <button disabled={busy} className="rounded-lg bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-deep disabled:opacity-50">Create account</button>
          </div>
        </form>
      </section>

      <section className="rounded-xl border border-line bg-white p-5 shadow-sm sm:p-7">
        <h2 className="text-xl font-semibold">Existing accounts</h2>
        <p aria-live="polite" className="mt-3 min-h-5 text-sm text-muted">{loading ? "Loading accounts…" : status}</p>
        <div className="mt-4 space-y-4">
          {users.map(user => <AdminUserRow key={`${user.id}-${user.role}`} user={user} isCurrentUser={user.id === currentUserId} busy={busy} onUpdate={updateUser} />)}
        </div>
        {!loading && users.length === 0 && <p className="mt-4 text-sm text-muted">No admin accounts found.</p>}
      </section>
    </div>
  </main>;
}

function AdminUserRow({
  user,
  isCurrentUser,
  busy,
  onUpdate,
}: {
  user: AdminUser;
  isCurrentUser: boolean;
  busy: boolean;
  onUpdate: (id: string, changes: { role?: AdminRole; isActive?: boolean; password?: string }) => Promise<boolean>;
}) {
  const [role, setRole] = useState(user.role);
  const [password, setPassword] = useState("");

  return <article className="rounded-lg border border-line p-4">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="font-medium">{user.email}{isCurrentUser ? " (you)" : ""}</h3>
        <p className="mt-1 text-xs text-muted">
          Created {new Date(user.createdAt).toLocaleDateString()} · Last login {user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : "never"}
        </p>
      </div>
      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${user.isActive ? "bg-brand/10 text-brand" : "bg-mist text-muted"}`}>
        {user.isActive ? "Active" : "Inactive"}
      </span>
    </div>
    <div className="mt-4 flex flex-wrap items-end gap-3">
      <label className="text-sm">Role
        <select value={role} onChange={event => setRole(event.target.value as AdminRole)} className="mt-1 block rounded-lg border border-line bg-white px-3 py-2">
          <option value="editor">Editor</option>
          <option value="admin">Administrator</option>
        </select>
      </label>
      <button disabled={busy || role === user.role} onClick={() => void onUpdate(user.id, { role })} className="rounded-lg border border-line px-3 py-2 text-sm hover:bg-mist disabled:opacity-50">Save role</button>
      <button disabled={busy} onClick={() => void onUpdate(user.id, { isActive: !user.isActive })} className="rounded-lg border border-line px-3 py-2 text-sm hover:bg-mist disabled:opacity-50">
        {user.isActive ? "Deactivate" : "Reactivate"}
      </button>
    </div>
    <form className="mt-4 flex flex-wrap items-end gap-3" onSubmit={event => { event.preventDefault(); void onUpdate(user.id, { password }).then(updated => { if (updated) setPassword(""); }); }}>
      <label className="text-sm">Set new password
        <input type="password" autoComplete="new-password" minLength={12} maxLength={128} required value={password} onChange={event => setPassword(event.target.value)} className="mt-1 block rounded-lg border border-line bg-white px-3 py-2" />
      </label>
      <button disabled={busy || !user.isActive} className="rounded-lg border border-line px-3 py-2 text-sm hover:bg-mist disabled:opacity-50">Reset password</button>
    </form>
  </article>;
}
