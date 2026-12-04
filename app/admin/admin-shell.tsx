"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LogoMark from "@/app/components/logo-mark";
import Icon, { type IconName } from "./admin-icon";

export type NavItem = {
  key: string;
  label: string;
  icon: IconName;
  badge?: number;
  href?: string;
  active?: boolean;
  onSelect?: () => void;
};
export type NavGroup = { heading?: string; items: NavItem[] };

const itemBase = "flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-left text-sm font-medium transition";

function NavRow({ item }: { item: NavItem }) {
  const className = `${itemBase} ${item.active ? "bg-brand/10 text-brand" : "text-slate hover:bg-fog hover:text-navy"}`;
  const inner = <>
    <span className={`flex size-8 shrink-0 items-center justify-center rounded-full ${item.active ? "bg-brand text-white" : "bg-fog text-navy"}`}><Icon name={item.icon} className="size-4" /></span>
    <span className="min-w-0 flex-1 truncate">{item.label}</span>
    {item.badge !== undefined && item.badge > 0 && <span className="rounded-full bg-flame px-2 py-0.5 text-[11px] font-semibold text-white">{item.badge}</span>}
  </>;
  return item.href
    ? <Link href={item.href} className={className} aria-current={item.active ? "page" : undefined}>{inner}</Link>
    : <button type="button" onClick={item.onSelect} className={className} aria-current={item.active ? "page" : undefined}>{inner}</button>;
}

export default function AdminShell({ email, role, groups, children, contentKey }: {
  email?: string;
  role?: "admin" | "editor";
  groups: NavGroup[];
  children: ReactNode;
  contentKey?: string;
}) {
  const [query, setQuery] = useState("");
  const [logoutError, setLogoutError] = useState("");
  const contentScroller = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousRootOverscroll = root.style.overscrollBehavior;
    const previousBodyOverscroll = body.style.overscrollBehavior;

    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    root.style.overscrollBehavior = "none";
    body.style.overscrollBehavior = "none";

    return () => {
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      root.style.overscrollBehavior = previousRootOverscroll;
      body.style.overscrollBehavior = previousBodyOverscroll;
    };
  }, []);

  useEffect(() => {
    contentScroller.current?.scrollTo({ top: 0 });
  }, [contentKey]);

  const needle = query.trim().toLowerCase();
  const visible = groups
    .map(group => ({ ...group, items: needle ? group.items.filter(item => item.label.toLowerCase().includes(needle)) : group.items }))
    .filter(group => group.items.length > 0);

  async function logout() {
    setLogoutError("");
    try {
      const response = await fetch("/api/admin/login", { method: "DELETE" });
      if (response.ok) router.replace("/admin/login");
      else setLogoutError("Unable to sign out. Please try again.");
    } catch (error) {
      console.error("Unable to sign out:", error);
      setLogoutError("Unable to sign out. Please try again.");
    }
  }

  const brand = <Link href="/admin" className="flex items-center gap-3">
    <LogoMark className="h-11 w-11 border border-hairline" />
    <span>
      <span className="block text-sm font-extrabold leading-tight tracking-tight text-navy">CHILDREN&apos;S <span className="text-flame">AID</span></span>
      <span className="block text-[10px] font-bold tracking-[.19em] text-brand">FOUNDATION</span>
    </span>
  </Link>;

  return <main data-admin-shell className="h-dvh w-full overflow-hidden bg-fog text-navy">
    <div className="grid h-full min-h-0 w-full grid-rows-[minmax(0,1fr)] overflow-hidden bg-white lg:grid-cols-[250px_minmax(0,1fr)]">
      <aside className="hidden border-r border-hairline lg:flex lg:h-full lg:flex-col lg:overflow-hidden">
        <div className="flex h-full min-h-0 flex-col px-5 py-6">
          <div className="shrink-0">{brand}</div>
          <nav aria-label="Dashboard" className="mt-8 min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain">
            {visible.map((group, index) => <div key={group.heading ?? index}>
              {group.heading && <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate">{group.heading}</p>}
              <div className="space-y-1">{group.items.map(item => <NavRow key={item.key} item={item} />)}</div>
            </div>)}
            {visible.length === 0 && <p className="px-3 text-sm text-slate">No sections match “{query}”.</p>}
          </nav>
          <div className="mt-8">
            <button type="button" onClick={logout} className={`${itemBase} text-slate hover:bg-fog hover:text-navy`}>
              <span className="flex size-8 items-center justify-center rounded-full bg-fog text-navy"><Icon name="logout" className="size-4" /></span>
              Log out
            </button>
            {logoutError && <p role="alert" className="mt-2 px-3 text-xs text-accent">{logoutError}</p>}
          </div>
        </div>
      </aside>

      <div className="flex h-full min-w-0 min-h-0 flex-col bg-fog">
        <header className="flex flex-wrap items-center gap-3 border-b border-hairline bg-white px-4 py-3 sm:px-6">
          <div className="lg:hidden">{brand}</div>
          <label className="relative order-last w-full sm:order-none sm:ml-0 sm:w-auto sm:min-w-64 sm:flex-1 sm:max-w-md lg:mr-auto">
            <span className="sr-only">Search sections</span>
            <input
              type="search"
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search sections…"
              className="w-full rounded-full border-0 bg-fog py-2.5 pl-4 pr-12 text-sm text-navy outline-none placeholder:text-slate/70 focus:ring-4 focus:ring-navy/10"
            />
            <span className="pointer-events-none absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-navy text-white"><Icon name="search" className="size-4" /></span>
          </label>
          <div className="ml-auto flex items-center gap-3 sm:ml-0">
            <a href="/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-deep">
              View website <Icon name="external" className="size-4" />
            </a>
            {email && <div className="hidden items-center gap-3 sm:flex">
              <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-navy text-sm font-semibold uppercase text-white">{email[0]}</span>
              <span className="max-w-40 leading-tight">
                <span className="block truncate text-sm font-semibold">{email}</span>
                <span className="block text-xs text-slate">{role === "admin" ? "Administrator" : "Editor"}</span>
              </span>
            </div>}
          </div>
        </header>

        <nav aria-label="Dashboard sections" className="flex gap-2 overflow-x-auto border-b border-hairline bg-white px-4 py-3 lg:hidden">
          {visible.flatMap(group => group.items).map(item => {
            const className = `inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${item.active ? "border-brand bg-brand text-white" : "border-hairline bg-white text-navy"}`;
            const inner = <>{item.label}{item.badge !== undefined && item.badge > 0 && <span className="rounded-full bg-flame px-1.5 text-[11px] font-semibold text-white">{item.badge}</span>}</>;
            return item.href
              ? <Link key={item.key} href={item.href} className={className} aria-current={item.active ? "page" : undefined}>{inner}</Link>
              : <button key={item.key} type="button" onClick={item.onSelect} className={className} aria-current={item.active ? "page" : undefined}>{inner}</button>;
          })}
          <button type="button" onClick={logout} className="inline-flex shrink-0 items-center rounded-full border border-hairline bg-white px-4 py-2 text-sm font-medium text-slate">Log out</button>
        </nav>

        <div ref={contentScroller} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-6">
          <div className="min-w-0">{children}</div>
        </div>
      </div>
    </div>
  </main>;
}
