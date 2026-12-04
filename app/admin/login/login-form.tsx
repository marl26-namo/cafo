"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import LogoMark from "@/app/components/logo-mark";
import { IMAGES } from "@/app/lib/images";
import Icon from "../admin-icon";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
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

  const fieldClass = "flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-black/5 transition focus-within:ring-2 focus-within:ring-flame";

  return <main className="min-h-screen bg-shell p-3 text-navy sm:p-5">
    <div className="relative mx-auto flex min-h-[calc(100vh-1.5rem)] max-w-[1400px] flex-col overflow-hidden rounded-[28px] bg-navy sm:min-h-[calc(100vh-2.5rem)]">
      <Image src={IMAGES.login} alt="" fill priority sizes="100vw" className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/45 to-navy/10" />

      <div className="relative flex flex-1 flex-col gap-10 p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-16">
        <div className="on-dark max-w-xl text-white lg:self-stretch lg:py-2">
          <Link href="/" className="inline-flex items-center gap-3">
            <LogoMark className="h-12 w-12" />
            <span>
              <span className="block text-sm font-extrabold leading-tight tracking-tight">CHILDREN&apos;S AID</span>
              <span className="block text-[10px] font-bold tracking-[.19em] text-white/80">FOUNDATION</span>
            </span>
          </Link>
          <div className="lg:mt-[22vh]">
            <h1 className="mt-10 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:mt-0 lg:text-6xl">Every child deserves a bright start</h1>
            <p className="mt-5 text-lg text-white/90">Log in and keep the website growing.</p>
          </div>
        </div>

        <form onSubmit={submit} className="w-full max-w-md rounded-3xl bg-cream p-7 shadow-2xl sm:p-10 lg:mr-6">
          <h2 className="text-center text-2xl font-semibold">Log in to your account</h2>
          <p className="mt-2 text-center text-sm text-slate">Update website information, programs and news.</p>

          <label className="mt-8 block text-sm font-semibold" htmlFor="admin-email">Email address</label>
          <div className={`mt-2 ${fieldClass}`}>
            <Icon name="mail" className="size-5 shrink-0 text-navy/70" />
            <input id="admin-email" autoFocus autoComplete="username" type="email" placeholder="Enter your email" value={email} onChange={event => setEmail(event.target.value)} className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate/60" required />
          </div>

          <label className="mt-5 block text-sm font-semibold" htmlFor="admin-password">Password</label>
          <div className={`mt-2 ${fieldClass}`}>
            <Icon name="lock" className="size-5 shrink-0 text-navy/70" />
            <input id="admin-password" autoComplete="current-password" type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={event => setPassword(event.target.value)} className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate/60" required />
            <button type="button" onClick={() => setShowPassword(shown => !shown)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} className="shrink-0 text-navy/70 transition hover:text-navy">
              <Icon name={showPassword ? "eyeOff" : "eye"} className="size-5" />
            </button>
          </div>
          <p className="mt-2 text-right text-xs text-slate">Forgot your password? Ask an administrator to reset it.</p>

          <p role="alert" aria-live="polite" className="mt-3 min-h-5 text-sm text-accent">{error}</p>
          <button disabled={busy} className="mt-2 w-full rounded-xl bg-flame px-4 py-3.5 text-base font-semibold text-white transition hover:bg-flame-deep disabled:cursor-not-allowed disabled:opacity-50">
            {busy ? "Signing in…" : "Log in"}
          </button>

          <div className="my-5 flex items-center gap-4 text-xs text-slate" aria-hidden="true"><span className="h-px flex-1 bg-navy/15" />or<span className="h-px flex-1 bg-navy/15" /></div>
          <Link href="/" className="flex w-full items-center justify-center rounded-xl bg-white px-4 py-3 text-sm font-medium shadow-sm ring-1 ring-black/5 transition hover:bg-white/70">Return to the website</Link>
        </form>
      </div>
    </div>
  </main>;
}
