"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminShell, { type NavGroup } from "../admin-shell";
import { cardClass, inputClass, primaryButtonClass, secondaryButtonClass } from "../ui";

type AdminRole = "admin" | "editor";
type AdminUser = {
  id: string;
  email: string;
  role: AdminRole;
  isActive: boolean;
  createdAt: string;
  lastLoginAt: string | null;
};

export default function AdminUsersManager({ currentUserId, email: currentEmail }: { currentUserId: string; email?: string }) {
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

  const groups: NavGroup[] = [
    { heading: "Website sections", items: [{ key: "dashboard", label: "Content editor", icon: "home", href: "/admin" }] },
    {
      heading: "Settings",
      items: [
        { key: "settings", label: "Settings", icon: "gear", href: "/admin/settings" },
        { key: "users", label: "Manage users", icon: "users", href: "/admin/users", active: true },
      ],
    },
  ];

  return <AdminShell email={currentEmail} role="admin" groups={groups} contentKey="users">
    <div className="space-y-5">
      <section className="overflow-hidden rounded-2xl border border-hairline bg-white">
        <div className="relative h-24 bg-gradient-to-r from-brand-deep via-brand to-brand/85">
          <dl className="absolute bottom-3 right-3 flex divide-x divide-white/25 rounded-xl bg-white/15 px-1 py-2 text-white backdrop-blur-sm sm:right-5">
            <div className="px-4 text-center"><dd className="text-base font-semibold leading-tight">{users.length}</dd><dt className="text-[11px] leading-tight text-white/80">accounts</dt></div>
            <div className="px-4 text-center"><dd className="text-base font-semibold leading-tight">{users.filter(user => user.isActive).length}</dd><dt className="text-[11px] leading-tight text-white/80">active</dt></div>
          </dl>
        </div>
        <div className="px-5 pb-6 sm:px-7">
          <p className="mt-5 text-xs font-bold uppercase tracking-[.18em] text-brand">Administration</p>
          <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">Admin users</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate">Create accounts for the people who edit your website, and manage what they can do.</p>
        </div>
      </section>

      <section className={cardClass}>
        <h2 className="text-lg font-semibold">Add an account</h2>
        <p className="mt-1 text-sm text-slate">Passwords must be at least 12 characters. Share initial passwords securely.</p>
        <form onSubmit={createUser} className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">Email
            <input type="email" autoComplete="off" required maxLength={254} value={email} onChange={event => setEmail(event.target.value)} className={inputClass} />
          </label>
          <label className="text-sm font-semibold">Initial password
            <input type="password" autoComplete="new-password" required minLength={12} maxLength={128} value={password} onChange={event => setPassword(event.target.value)} className={inputClass} />
          </label>
          <label className="text-sm font-semibold">Role
            <select value={role} onChange={event => setRole(event.target.value as AdminRole)} className={inputClass}>
              <option value="editor">Editor — manage site content</option>
              <option value="admin">Administrator — manage users</option>
            </select>
          </label>
          <div className="flex items-end">
            <button disabled={busy} className={primaryButtonClass}>Create account</button>
          </div>
        </form>
      </section>

      <section className={cardClass}>
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">Existing accounts</h2>
          <span className="rounded-full bg-fog px-2 py-0.5 text-xs font-semibold text-slate">{users.length}</span>
        </div>
        <p aria-live="polite" className="mt-2 min-h-5 text-sm text-slate">{loading ? "Loading accounts…" : status}</p>
        <div className="mt-4 space-y-4">
          {users.map(user => <AdminUserRow key={`${user.id}-${user.role}`} user={user} isCurrentUser={user.id === currentUserId} busy={busy} onUpdate={updateUser} />)}
        </div>
        {!loading && users.length === 0 && <p className="mt-4 text-sm text-slate">No admin accounts found.</p>}
      </section>
    </div>
  </AdminShell>;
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

  return <article className="rounded-2xl border border-hairline bg-fog/60 p-4">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="font-medium">{user.email}{isCurrentUser ? " (you)" : ""}</h3>
        <p className="mt-1 text-xs text-slate">
          Created {new Date(user.createdAt).toLocaleDateString()} · Last login {user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : "never"}
        </p>
      </div>
      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${user.isActive ? "bg-navy text-white" : "bg-hairline text-slate"}`}>
        {user.isActive ? "Active" : "Inactive"}
      </span>
    </div>
    <div className="mt-4 flex flex-wrap items-end gap-3">
      <label className="text-sm font-semibold">Role
        <select value={role} onChange={event => setRole(event.target.value as AdminRole)} className="mt-1 block rounded-xl border border-hairline bg-white px-3 py-2 text-sm font-normal">
          <option value="editor">Editor</option>
          <option value="admin">Administrator</option>
        </select>
      </label>
      <button disabled={busy || role === user.role} onClick={() => void onUpdate(user.id, { role })} className={secondaryButtonClass}>Save role</button>
      <button disabled={busy} onClick={() => void onUpdate(user.id, { isActive: !user.isActive })} className={secondaryButtonClass}>
        {user.isActive ? "Deactivate" : "Reactivate"}
      </button>
    </div>
    <form className="mt-4 flex flex-wrap items-end gap-3" onSubmit={event => { event.preventDefault(); void onUpdate(user.id, { password }).then(updated => { if (updated) setPassword(""); }); }}>
      <label className="text-sm font-semibold">Set new password
        <input type="password" autoComplete="new-password" minLength={12} maxLength={128} required value={password} onChange={event => setPassword(event.target.value)} className="mt-1 block rounded-xl border border-hairline bg-white px-3 py-2 text-sm font-normal" />
      </label>
      <button disabled={busy || !user.isActive} className={secondaryButtonClass}>Reset password</button>
    </form>
  </article>;
}
