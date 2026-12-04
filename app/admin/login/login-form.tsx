"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LogoMark from "@/app/components/logo-mark";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "We couldn't sign you in. Check your details and try again.");
        return;
      }
      router.replace("/admin");
    } catch (requestError) {
      console.error("Unable to sign in:", requestError);
      setError("We couldn't connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="flex min-h-screen items-center justify-center bg-mist px-5 py-10 text-ink">
    <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-line bg-white p-8 shadow-lg sm:p-10">
      <Link href="/" className="inline-flex items-center gap-3">
        <LogoMark className="h-14 w-14" />
        <span>
          <span className="block text-sm font-extrabold leading-tight tracking-tight">CHILDREN&apos;S <span className="text-accent">AID</span></span>
          <span className="block text-[10px] font-bold tracking-[.19em] text-brand">FOUNDATION</span>
        </span>
      </Link>
      <p className="mt-8 text-sm font-semibold text-brand">Website dashboard</p>
      <h1 className="mt-2 text-3xl font-semibold">Welcome back</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">Sign in to update website information, programs, and news.</p>
      <label className="mt-8 block text-sm font-medium" htmlFor="admin-email">Email address</label>
      <input id="admin-email" autoFocus autoComplete="username" type="email" value={email} onChange={event => setEmail(event.target.value)} className="mt-2 block w-full rounded-lg border border-line bg-white px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15" required />
      <label className="mt-5 block text-sm font-medium" htmlFor="admin-password">Password</label>
      <input id="admin-password" autoComplete="current-password" type="password" value={password} onChange={event => setPassword(event.target.value)} className="mt-2 block w-full rounded-lg border border-line bg-white px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/15" required />
      <p role="alert" aria-live="polite" className="mt-3 min-h-5 text-sm text-accent">{error}</p>
      <button disabled={busy} className="mt-3 w-full rounded-lg bg-brand px-4 py-3 font-semibold text-white transition hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-50">
        {busy ? "Signing in…" : "Sign in"}
      </button>
      <Link href="/" className="mt-6 block text-center text-sm text-muted underline-offset-4 hover:text-brand hover:underline">Return to the website</Link>
    </form>
  </main>;
}
