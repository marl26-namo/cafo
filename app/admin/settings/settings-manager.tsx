"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AdminShell, { type NavGroup } from "../admin-shell";
import Icon from "../admin-icon";
import { brandButtonClass, cardClass, inputClass, labelClass, secondaryButtonClass } from "../ui";
import { EMPTY_SOCIAL_LINKS, SOCIAL_PLATFORMS, type SocialLinks } from "@/app/lib/social";

type AdminSmtp = {
  host: string;
  port: number;
  username: string;
  recipient: string;
  hasPassword: boolean;
};

const MAIL_SERVICES = [
  { key: "google", label: "Google / Gmail", host: "smtp.gmail.com", port: 465 },
  { key: "outlook", label: "Outlook / Microsoft 365", host: "smtp.office365.com", port: 587 },
  { key: "yahoo", label: "Yahoo Mail", host: "smtp.mail.yahoo.com", port: 465 },
  { key: "custom", label: "Other mail service", host: "", port: 0 },
] as const;

type MailServiceKey = (typeof MAIL_SERVICES)[number]["key"];

function detectMailService(host: string, port: number): MailServiceKey {
  const match = MAIL_SERVICES.find(service => service.key !== "custom" && service.host === host.trim().toLowerCase() && service.port === port);
  return match?.key ?? "custom";
}

export default function AdminSettings({ email: currentEmail }: { email?: string }) {
  const [smtp, setSmtp] = useState<AdminSmtp>({
    host: "smtp.gmail.com",
    port: 465,
    username: "",
    recipient: "",
    hasPassword: false,
  });
  const [password, setPassword] = useState("");
  const [social, setSocial] = useState<SocialLinks>({ ...EMPTY_SOCIAL_LINKS });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<"smtp" | "social" | null>(null);
  const [status, setStatus] = useState("");
  const [statusTone, setStatusTone] = useState<"info" | "ok" | "error">("info");
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/settings").then(async response => {
      const data = await response.json();
      if (cancelled) return;
      if (response.status === 401 || response.status === 403) {
        router.replace("/admin/login");
        return;
      }
      if (!response.ok) {
        setStatus(data.error || "Unable to load settings.");
        setStatusTone("error");
        setLoading(false);
        return;
      }
      setSmtp(data.smtp);
      setSocial({ ...EMPTY_SOCIAL_LINKS, ...data.social });
      setLoading(false);
    }).catch(error => {
      if (cancelled) return;
      console.error("Unable to load settings:", error);
      setStatus("We couldn't load your settings. Please refresh and try again.");
      setStatusTone("error");
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [router]);

  function updateSmtp(patch: Partial<AdminSmtp>) {
    setSmtp(current => ({ ...current, ...patch }));
    setStatus("");
    setStatusTone("info");
  }

  function updateSocial(key: keyof SocialLinks, value: string) {
    setSocial(current => ({ ...current, [key]: value }));
    setStatus("");
    setStatusTone("info");
  }

  function changeMailService(key: MailServiceKey) {
    const service = MAIL_SERVICES.find(item => item.key === key);
    if (!service) return;
    if (service.key === "custom") {
      updateSmtp({ host: "", port: 587 });
      return;
    }
    updateSmtp({ host: service.host, port: service.port });
  }

  async function save(target: "smtp" | "social") {
    setSaving(target);
    setStatus("");
    setStatusTone("info");
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(target === "smtp" ? {
          smtp: {
            host: smtp.host,
            port: Number(smtp.port),
            username: smtp.username,
            password,
            recipient: smtp.recipient,
          },
        } : { social }),
      });
      const data = await response.json();
      if (!response.ok) {
        setStatus(data.error || "We couldn't save your settings. Please try again.");
        setStatusTone("error");
        return;
      }
      if (data.smtp) {
        setSmtp(data.smtp);
        setPassword("");
      }
      if (data.social) setSocial({ ...EMPTY_SOCIAL_LINKS, ...data.social });
      setStatus(target === "smtp" ? "Email settings saved. Contact messages will use this mail service." : "Footer social links saved. Your website footer is up to date.");
      setStatusTone("ok");
    } catch (error) {
      console.error("Unable to save settings:", error);
      setStatus("We couldn't save your settings. Check your connection and try again.");
      setStatusTone("error");
    } finally {
      setSaving(null);
    }
  }

  const groups: NavGroup[] = [
    { heading: "Website sections", items: [{ key: "dashboard", label: "Content editor", icon: "home", href: "/admin" }] },
    { heading: "Settings", items: [{ key: "settings", label: "Settings", icon: "gear", href: "/admin/settings", active: true }] },
  ];

  const mailService = detectMailService(smtp.host, smtp.port);
  const socialCount = SOCIAL_PLATFORMS.filter(item => social[item.key].trim()).length;
  const mailReady = smtp.hasPassword && smtp.username.trim().length > 0 && smtp.recipient.trim().length > 0;
  const isError = statusTone === "error";

  return <AdminShell email={currentEmail} role="admin" groups={groups} contentKey="settings">
    <div className="space-y-5">
      <section className="overflow-hidden rounded-2xl border border-hairline bg-white">
        <div className="relative h-24 bg-gradient-to-r from-brand-deep via-brand to-brand/85">
          <dl className="absolute bottom-3 right-3 flex divide-x divide-white/25 rounded-xl bg-white/15 px-1 py-2 text-white backdrop-blur-sm sm:right-5">
            <div className="px-4 text-center"><dd className="text-base font-semibold leading-tight">{socialCount}</dd><dt className="text-[11px] leading-tight text-white/80">social links</dt></div>
            <div className="px-4 text-center"><dd className="text-base font-semibold leading-tight">{mailReady ? "Ready" : "Not set"}</dd><dt className="text-[11px] leading-tight text-white/80">contact email</dt></div>
          </dl>
        </div>
        <div className="px-5 pb-6 sm:px-7">
          <p className="mt-5 text-xs font-bold uppercase tracking-[.18em] text-brand">Administration</p>
          <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">Settings</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate">Manage admin accounts, connect the contact email, and update the social media links in your footer.</p>
        </div>
      </section>

      {loading ? <div className={`${cardClass} py-12 text-center text-slate`} role="status">Loading your settings…</div> : <>
        <section className={cardClass}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold">Admin accounts</h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate">Create accounts for the people who edit your website, change roles, reset passwords, or deactivate access.</p>
            </div>
            <Link href="/admin/users" className={secondaryButtonClass}>
              Manage users <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </section>

        <section className={cardClass}>
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"><Icon name="mail" className="size-5" /></span>
            <div>
              <h3 className="text-lg font-semibold">Contact email (SMTP)</h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate">Messages from the contact form are sent through this mail service. Google SMTP is filled in for you: enter your Gmail address, Google app password, and the inbox that should receive messages. To use another mail service, change it below.</p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <label className={labelClass}>
              Mail service
              <select value={mailService} onChange={event => changeMailService(event.target.value as MailServiceKey)} className={inputClass}>
                {MAIL_SERVICES.map(service => <option key={service.key} value={service.key}>{service.label}</option>)}
              </select>
              <span className="mt-1 block text-xs font-normal leading-relaxed text-slate">Choosing a service fills in its server and port. You can still edit them.</span>
            </label>
            <label className={labelClass}>
              Mail server
              <input type="text" value={smtp.host} onChange={event => updateSmtp({ host: event.target.value })} className={inputClass} placeholder={mailService === "custom" ? "mail.yourdomain.com" : "smtp.gmail.com"} required />
            </label>
            <label className={labelClass}>
              Port
              <input type="number" min={1} max={65535} value={smtp.port || ""} onChange={event => updateSmtp({ port: event.target.value === "" ? 0 : Number(event.target.value) })} className={inputClass} placeholder="465" required />
            </label>
            <label className={labelClass}>
              SMTP username (email address)
              <input type="email" autoComplete="off" value={smtp.username} onChange={event => updateSmtp({ username: event.target.value })} className={inputClass} placeholder="your-account@gmail.com" required />
            </label>
            <label className={labelClass}>
              Password / app password
              <input
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={event => setPassword(event.target.value)}
                className={inputClass}
                placeholder={smtp.hasPassword ? "Saved password is kept. Enter a new one to change it." : "Enter your app password"}
                required={!smtp.hasPassword}
              />
              <span className="mt-1 block text-xs font-normal leading-relaxed text-slate">
                {smtp.hasPassword ? "A password is saved and is never shown. Leave this empty to keep it." : "For Gmail, create a Google app password and paste it here."}
              </span>
            </label>
            <label className={labelClass}>
              Send contact messages to
              <input type="email" value={smtp.recipient} onChange={event => updateSmtp({ recipient: event.target.value })} className={inputClass} placeholder="info@yourorganisation.org" required />
              <span className="mt-1 block text-xs font-normal leading-relaxed text-slate">This is the inbox that receives messages from the website contact form.</span>
            </label>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <p className="text-sm text-slate">Save your email settings after you enter the credentials.</p>
            <button type="button" onClick={() => save("smtp")} disabled={saving !== null} className={brandButtonClass}>
              {saving === "smtp" ? "Saving…" : "Save email settings"}
            </button>
          </div>
        </section>

        <section className={cardClass}>
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"><Icon name="share" className="size-5" /></span>
            <div>
              <h3 className="text-lg font-semibold">Footer social media</h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate">Add your social media links or handles. The matching icons appear in the website footer. Leave a field empty to hide that icon.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {SOCIAL_PLATFORMS.map(platform => <label key={platform.key} className={labelClass}>
              {platform.label}
              <input
                type="text"
                value={social[platform.key]}
                onChange={event => updateSocial(platform.key, event.target.value)}
                className={inputClass}
                placeholder={platform.placeholder}
              />
            </label>)}
          </div>
          <p className="mt-3 text-xs text-slate">You can paste a full link or just a handle, such as @cafocharity.</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <p className="text-sm text-slate">Add your handles, then save the footer links.</p>
            <button type="button" onClick={() => save("social")} disabled={saving !== null} className={brandButtonClass}>
              {saving === "social" ? "Saving…" : "Save social links"}
            </button>
          </div>
        </section>
      </>}

      <div className="sticky bottom-0 z-10 flex flex-wrap items-center justify-between gap-4 border-t border-hairline bg-white/95 px-5 py-4 shadow-[0_-8px_24px_rgba(15,74,40,.08)] backdrop-blur sm:px-7">
        <p aria-live="polite" role="status" className={`text-sm ${isError ? "text-accent" : "text-slate"}`}>
          {status || (loading ? "Loading your settings…" : "Use the save button in each section to apply your changes.")}
        </p>
      </div>
    </div>
  </AdminShell>;
}
