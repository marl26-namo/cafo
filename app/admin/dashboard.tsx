"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LogoMark from "@/app/components/logo-mark";

const sections = [
  ["hero", "Home page"],
  ["about", "About us"],
  ["mission", "Our mission"],
  ["programs", "Programs"],
  ["work", "Our work"],
  ["contact", "Contact details"],
  ["news", "News & updates"],
] as const;

type SectionKey = typeof sections[number][0];
type HeroSlide = { id: string; title: string; description: string; image: string; primaryLabel: string; secondaryLabel: string };
type Program = { slug: string; title: string; summary: string; details: string[]; image: string };
type NewsItem = { id: string; title: string; summary: string; image: string; date: string; published: boolean };
type SiteContent = {
  hero: { slides: HeroSlide[] };
  about: { title: string; paragraphs: string[]; image: string };
  mission: { text: string };
  programs: Program[];
  work: { image: string; title: string; description: string; objectives: string[]; districts: string[] };
  contact: { image: string; title: string; description: string; email: string; phone: string; address: string };
  news: NewsItem[];
};

const inputClass = "mt-2 block w-full rounded-lg border border-line bg-white px-4 py-3 text-ink shadow-sm outline-none transition placeholder:text-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/15";
const labelClass = "block text-sm font-medium text-ink";
const cardClass = "rounded-xl border border-line bg-white p-5 shadow-sm sm:p-6";
const primaryButtonClass = "inline-flex items-center justify-center rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-50";
const secondaryButtonClass = "inline-flex items-center justify-center rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-medium text-ink transition hover:border-brand/40 hover:bg-mist disabled:cursor-not-allowed disabled:opacity-50";
const dangerButtonClass = "inline-flex items-center justify-center rounded-lg border border-accent/20 bg-white px-3 py-2 text-sm font-medium text-accent transition hover:bg-accent/5 disabled:opacity-50";

export default function AdminDashboard({ canManageUsers }: { canManageUsers: boolean }) {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [active, setActive] = useState<SectionKey>("hero");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin/content").then(async response => {
      if (response.status === 401) {
        router.replace("/admin/login");
        return null;
      }
      if (!response.ok) throw new Error("Unable to load website content.");
      return response.json() as Promise<SiteContent>;
    }).then(data => {
      if (cancelled || data === null) return;
      setContent(data);
      setLoading(false);
    }).catch(error => {
      if (cancelled) return;
      console.error("Unable to load website content:", error);
      setStatus("We couldn't load the website content. Please refresh and try again.");
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [router]);

  function updateSection<K extends SectionKey>(key: K, update: (section: SiteContent[K]) => SiteContent[K]) {
    setContent(previous => previous ? { ...previous, [key]: update(previous[key]) } : previous);
    setStatus("");
  }

  async function save() {
    if (!content) return;
    setSaving(true);
    setStatus("");
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: active, value: content[active] }),
      });
      const data = await response.json();
      if (!response.ok) {
        setStatus(data.error || "We couldn't save your changes. Please try again.");
        return;
      }
      setStatus("Changes saved. Your website is up to date.");
    } catch (error) {
      console.error("Unable to save website content:", error);
      setStatus("We couldn't save your changes. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  }

  async function uploadImage(file: File): Promise<string | null> {
    setUploading(true);
    setStatus("");
    const formData = new FormData();
    formData.set("file", file);
    try {
      const response = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await response.json();
      if (!response.ok) {
        setStatus(data.error || "The image couldn't be uploaded. Please try another file.");
        return null;
      }
      setStatus("Image uploaded to your website database and added to this section.");
      return data.url as string;
    } catch (error) {
      console.error("Unable to upload website image:", error);
      setStatus("The image couldn't be uploaded. Check your connection and try again.");
      return null;
    } finally {
      setUploading(false);
    }
  }

  async function logout() {
    const response = await fetch("/api/admin/login", { method: "DELETE" });
    if (response.ok) router.replace("/admin/login");
    else setStatus("Unable to sign out. Please try again.");
  }

  const activeLabel = sections.find(([key]) => key === active)?.[1];

  return <main className="min-h-screen bg-mist text-ink">
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <Link href="/admin" className="flex items-center gap-3">
          <LogoMark className="h-14 w-14" />
          <span>
            <span className="block text-sm font-extrabold leading-tight tracking-tight">CHILDREN&apos;S <span className="text-accent">AID</span></span>
            <span className="block text-[10px] font-bold tracking-[.19em] text-brand">FOUNDATION</span>
            <span className="mt-1 block text-sm font-semibold">Website dashboard</span>
          </span>
        </Link>
        <div className="flex flex-wrap gap-2">
          {canManageUsers && <a href="/admin/users" className={secondaryButtonClass}>Manage users</a>}
          <a href="/" target="_blank" rel="noreferrer" className={secondaryButtonClass}>View website ↗</a>
          <button type="button" onClick={logout} className={secondaryButtonClass}>Sign out</button>
        </div>
      </div>
    </header>

    <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:px-8 lg:grid-cols-[245px_minmax(0,1fr)]">
      <aside className="h-fit rounded-xl border border-line bg-white p-3 shadow-sm lg:sticky lg:top-6">
        <p className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-muted">Website sections</p>
        <nav aria-label="Website sections" className="grid grid-cols-2 gap-1 lg:grid-cols-1">
          {sections.map(([key, label]) => <button
            type="button"
            key={key}
            onClick={() => { setActive(key); setStatus(""); }}
            aria-current={active === key ? "page" : undefined}
            className={`rounded-lg px-3 py-3 text-left text-sm font-medium transition ${active === key ? "bg-brand text-white shadow-sm" : "text-ink hover:bg-mist"}`}
          >{label}</button>)}
        </nav>
        <p className="mt-5 rounded-lg bg-mist px-3 py-3 text-xs leading-relaxed text-muted">
          Choose a section, update its fields, then select “Save changes”. No code or special formatting needed.
        </p>
      </aside>

      <section className="min-w-0">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-brand">Content editor</p>
          <h2 className="mt-2 text-3xl font-semibold">{activeLabel}</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">These details appear on your public website. Changes only go live after you save.</p>
        </div>

        {loading ? <div className={`${cardClass} py-12 text-center text-muted`} role="status">Loading your website content…</div> : content && <>
          {active === "hero" && <HeroForm value={content.hero} update={update => updateSection("hero", update)} uploadImage={uploadImage} uploading={uploading} />}
          {active === "about" && <AboutForm value={content.about} update={update => updateSection("about", update)} uploadImage={uploadImage} uploading={uploading} />}
          {active === "mission" && <MissionForm value={content.mission} update={update => updateSection("mission", update)} />}
          {active === "programs" && <ProgramsForm value={content.programs} update={update => updateSection("programs", update)} uploadImage={uploadImage} uploading={uploading} />}
          {active === "work" && <WorkForm value={content.work} update={update => updateSection("work", update)} uploadImage={uploadImage} uploading={uploading} />}
          {active === "contact" && <ContactForm value={content.contact} update={update => updateSection("contact", update)} uploadImage={uploadImage} uploading={uploading} />}
          {active === "news" && <NewsForm value={content.news} update={update => updateSection("news", update)} uploadImage={uploadImage} uploading={uploading} />}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-white p-4 shadow-sm sm:px-6">
            <p aria-live="polite" role="status" className={`text-sm ${status.includes("couldn't") || status.includes("Unable") ? "text-accent" : "text-muted"}`}>
              {status || "Remember to save when you’re finished."}
            </p>
            <button type="button" onClick={save} disabled={saving || uploading} className={primaryButtonClass}>
              {saving ? "Saving…" : "Save changes"}
            </button>
          </div>
        </>}
        {!loading && !content && <p role="alert" className="rounded-xl border border-accent/20 bg-white p-5 text-accent">{status || "Website content is unavailable."}</p>}
      </section>
    </div>
  </main>;
}

function HeroForm({ value, update, uploadImage, uploading }: {
  value: SiteContent["hero"];
  update: (fn: (value: SiteContent["hero"]) => SiteContent["hero"]) => void;
  uploadImage: (file: File) => Promise<string | null>;
  uploading: boolean;
}) {
  function addSlide() {
    update(current => ({
      ...current,
      slides: [...current.slides, {
        id: crypto.randomUUID(),
        title: "",
        description: "",
        image: "",
        primaryLabel: "Our work",
        secondaryLabel: "Support us",
      }],
    }));
  }

  function updateSlide(index: number, patch: Partial<HeroSlide>) {
    update(current => ({ ...current, slides: current.slides.map((slide, slideIndex) => slideIndex === index ? { ...slide, ...patch } : slide) }));
  }

  function moveSlide(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= value.slides.length) return;
    update(current => {
      const slides = [...current.slides];
      [slides[index], slides[target]] = [slides[target], slides[index]];
      return { ...current, slides };
    });
  }

  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="max-w-2xl text-sm text-muted">Add as many welcome slides as you need. Visitors can move between slides with Previous and Next buttons; slides do not change automatically.</p>
      <button type="button" onClick={addSlide} className={secondaryButtonClass}>+ Add a welcome slide</button>
    </div>
    {value.slides.map((slide, index) => <section key={slide.id} className={cardClass}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionHeading title={slide.title || `Welcome slide ${index + 1}`} description={`Slide ${index + 1} of ${value.slides.length}. Visitors see slides in this order.`} />
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-label={`Move slide ${index + 1} up`} disabled={index === 0} onClick={() => moveSlide(index, -1)} className={secondaryButtonClass}>Move up</button>
          <button type="button" aria-label={`Move slide ${index + 1} down`} disabled={index === value.slides.length - 1} onClick={() => moveSlide(index, 1)} className={secondaryButtonClass}>Move down</button>
          <button type="button" disabled={value.slides.length <= 1} onClick={() => update(current => ({ ...current, slides: current.slides.filter((_, slideIndex) => slideIndex !== index) }))} className={dangerButtonClass}>Remove</button>
        </div>
      </div>
      <div className="mt-5 space-y-4">
        <TextField label={`Slide ${index + 1} heading`} value={slide.title} onChange={title => updateSlide(index, { title })} required />
        <TextAreaField label={`Slide ${index + 1} introduction`} help="A few sentences to welcome visitors." value={slide.description} onChange={description => updateSlide(index, { description })} rows={4} required />
        <div className="border-t border-line pt-4">
          <ImageField value={slide.image} onChange={image => updateSlide(index, { image })} uploadImage={uploadImage} uploading={uploading} />
        </div>
        <div className="grid gap-4 rounded-lg bg-mist p-4 md:grid-cols-2">
          <div>
            <TextField label={`Slide ${index + 1} first button text`} value={slide.primaryLabel} onChange={primaryLabel => updateSlide(index, { primaryLabel })} required />
            <p className="mt-1 text-xs text-muted">This button always links to the Our Work page.</p>
          </div>
          <div>
            <TextField label={`Slide ${index + 1} second button text`} value={slide.secondaryLabel} onChange={secondaryLabel => updateSlide(index, { secondaryLabel })} required />
            <p className="mt-1 text-xs text-muted">This button always links to the Contact page.</p>
          </div>
        </div>
      </div>
    </section>)}
  </div>;
}

function AboutForm({ value, update, uploadImage, uploading }: {
  value: SiteContent["about"];
  update: (fn: (value: SiteContent["about"]) => SiteContent["about"]) => void;
  uploadImage: (file: File) => Promise<string | null>;
  uploading: boolean;
}) {
  return <div className="space-y-5">
    <section className={cardClass}>
      <SectionHeading title="About your organization" description="Introduce your organization and the people and communities you support." />
      <div className="mt-5 space-y-4">
        <TextField label="Section heading" value={value.title} onChange={title => update(current => ({ ...current, title }))} required />
        <RepeatableText label="About paragraphs" help="Each item will appear as a separate paragraph." items={value.paragraphs} onChange={paragraphs => update(current => ({ ...current, paragraphs }))} addLabel="Add paragraph" multiline />
      </div>
    </section>
    <section className={cardClass}>
      <SectionHeading title="About page image" description="Choose a photo to accompany your introduction." />
      <div className="mt-5"><ImageField value={value.image} onChange={image => update(current => ({ ...current, image }))} uploadImage={uploadImage} uploading={uploading} /></div>
    </section>
  </div>;
}

function MissionForm({ value, update }: {
  value: SiteContent["mission"];
  update: (fn: (value: SiteContent["mission"]) => SiteContent["mission"]) => void;
}) {
  return <section className={cardClass}>
    <SectionHeading title="Your mission" description="Share the purpose that guides your organization’s work." />
    <div className="mt-5"><TextAreaField label="Mission statement" value={value.text} onChange={text => update(current => ({ ...current, text }))} rows={5} required /></div>
  </section>;
}

function ProgramsForm({ value, update, uploadImage, uploading }: {
  value: Program[];
  update: (fn: (value: Program[]) => Program[]) => void;
  uploadImage: (file: File) => Promise<string | null>;
  uploading: boolean;
}) {
  function addProgram() {
    update(current => [...current, { slug: "", title: "", summary: "", details: [], image: "" }]);
  }
  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-muted">Describe the programs your organization offers. Add as many as you need.</p>
      <button type="button" onClick={addProgram} className={secondaryButtonClass}>+ Add a program</button>
    </div>
    {value.map((program, index) => <section key={`${index}-${program.slug}`} className={cardClass}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionHeading title={program.title || `Program ${index + 1}`} description="Tell visitors what this program does." />
        <button type="button" onClick={() => update(current => current.filter((_, itemIndex) => itemIndex !== index))} className={dangerButtonClass}>Remove</button>
      </div>
      <div className="mt-5 space-y-4">
        <TextField label="Program name" value={program.title} onChange={title => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, title, slug: item.slug || slugify(title) } : item))} required />
        <TextAreaField label="Short description" value={program.summary} onChange={summary => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, summary } : item))} rows={3} required />
        <TextField label="Page address (slug)" help="Short address used in the page URL, such as food-nutrition." value={program.slug} onChange={slug => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, slug: slugify(slug) } : item))} required />
        <RepeatableText label="What this program includes" items={program.details} onChange={details => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, details } : item))} addLabel="Add an item" />
        <div className="border-t border-line pt-4">
          <ImageField value={program.image} onChange={image => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, image } : item))} uploadImage={uploadImage} uploading={uploading} />
        </div>
      </div>
    </section>)}
    {value.length === 0 && <EmptyState title="No programs yet" text="Add a program to show it on your website." action="Add a program" onAction={addProgram} />}
  </div>;
}

function WorkForm({ value, update, uploadImage, uploading }: {
  value: SiteContent["work"];
  update: (fn: (value: SiteContent["work"]) => SiteContent["work"]) => void;
  uploadImage: (file: File) => Promise<string | null>;
  uploading: boolean;
}) {
  return <div className="space-y-5">
    <section className={cardClass}>
      <SectionHeading title="Our work" description="Explain the difference you make and the places where you work." />
      <div className="mt-5 space-y-4">
        <TextField label="Section heading" value={value.title} onChange={title => update(current => ({ ...current, title }))} required />
        <TextAreaField label="Introduction" value={value.description} onChange={description => update(current => ({ ...current, description }))} rows={3} required />
      </div>
    </section>
    <section className={cardClass}>
      <SectionHeading title="Our objectives" description="List the main ways your organization supports children and families." />
      <div className="mt-5"><RepeatableText label="Objectives" items={value.objectives} onChange={objectives => update(current => ({ ...current, objectives }))} addLabel="Add an objective" multiline /></div>
    </section>
    <section className={cardClass}>
      <SectionHeading title="Where we work" description="Add the districts or communities served by your organization." />
      <div className="mt-5"><RepeatableText label="Locations" items={value.districts} onChange={districts => update(current => ({ ...current, districts }))} addLabel="Add a location" /></div>
    </section>
    <section className={cardClass}>
      <SectionHeading title="Our work image" description="Choose a photo that represents your programs." />
      <div className="mt-5"><ImageField value={value.image} onChange={image => update(current => ({ ...current, image }))} uploadImage={uploadImage} uploading={uploading} /></div>
    </section>
  </div>;
}

function ContactForm({ value, update, uploadImage, uploading }: {
  value: SiteContent["contact"];
  update: (fn: (value: SiteContent["contact"]) => SiteContent["contact"]) => void;
  uploadImage: (file: File) => Promise<string | null>;
  uploading: boolean;
}) {
  return <div className="space-y-5">
    <section className={cardClass}>
      <SectionHeading title="Contact page message" description="Invite people to get in touch or support your work." />
      <div className="mt-5 space-y-4">
        <TextField label="Heading" value={value.title} onChange={title => update(current => ({ ...current, title }))} required />
        <TextAreaField label="Introduction" value={value.description} onChange={description => update(current => ({ ...current, description }))} rows={3} required />
      </div>
    </section>
    <section className={cardClass}>
      <SectionHeading title="Your contact details" description="These details help visitors reach your organization." />
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <TextField label="Email address" type="email" value={value.email} onChange={email => update(current => ({ ...current, email }))} required />
        <TextField label="Phone number" type="tel" value={value.phone} onChange={phone => update(current => ({ ...current, phone }))} />
        <div className="md:col-span-2"><TextAreaField label="Address" value={value.address} onChange={address => update(current => ({ ...current, address }))} rows={2} /></div>
      </div>
    </section>
    <section className={cardClass}>
      <SectionHeading title="Contact page image" description="Choose a welcoming photo for your contact page." />
      <div className="mt-5"><ImageField value={value.image} onChange={image => update(current => ({ ...current, image }))} uploadImage={uploadImage} uploading={uploading} /></div>
    </section>
  </div>;
}

function NewsForm({ value, update, uploadImage, uploading }: {
  value: NewsItem[];
  update: (fn: (value: NewsItem[]) => NewsItem[]) => void;
  uploadImage: (file: File) => Promise<string | null>;
  uploading: boolean;
}) {
  function addStory() {
    update(current => [...current, { id: crypto.randomUUID(), title: "", summary: "", image: "", date: new Date().toISOString().slice(0, 10), published: false }]);
  }
  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-muted">Share stories and updates. Drafts stay hidden until published.</p>
      <button type="button" onClick={addStory} className={secondaryButtonClass}>+ Add a story</button>
    </div>
    {value.map((story, index) => <section key={story.id || index} className={cardClass}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionHeading title={story.title || `Story ${index + 1}`} description="Write a short update for your website visitors." />
        <button type="button" onClick={() => update(current => current.filter((_, itemIndex) => itemIndex !== index))} className={dangerButtonClass}>Remove</button>
      </div>
      <div className="mt-5 space-y-4">
        <TextField label="Story title" value={story.title} onChange={title => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, title } : item))} required />
        <TextAreaField label="Short story" value={story.summary} onChange={summary => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, summary } : item))} rows={4} required />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Date" type="date" value={story.date} onChange={date => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, date } : item))} required />
          <label className="flex items-center gap-3 self-end rounded-lg border border-line bg-mist px-4 py-3 text-sm font-medium text-ink">
            <input type="checkbox" checked={story.published} onChange={event => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, published: event.target.checked } : item))} className="size-4 accent-brand" />
            Show this story on the website
          </label>
        </div>
        <div className="border-t border-line pt-4">
          <ImageField value={story.image} onChange={image => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, image } : item))} uploadImage={uploadImage} uploading={uploading} />
        </div>
      </div>
    </section>)}
    {value.length === 0 && <EmptyState title="No stories yet" text="Add a news story when you have an update to share." action="Add a story" onAction={addStory} />}
  </div>;
}

function SectionHeading({ title, description }: { title: string; description: string }) {
  return <div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{description}</p></div>;
}

function TextField({ label, value, onChange, help, type = "text", required = false }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  help?: string;
  type?: string;
  required?: boolean;
}) {
  const id = useId();
  return <label htmlFor={id} className={labelClass}>
    {label}
    {help && <span className="mt-1 block text-xs font-normal leading-relaxed text-muted">{help}</span>}
    <input id={id} type={type} value={value} onChange={event => onChange(event.target.value)} className={inputClass} required={required} />
  </label>;
}

function TextAreaField({ label, value, onChange, help, rows = 3, required = false }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  help?: string;
  rows?: number;
  required?: boolean;
}) {
  const id = useId();
  return <label htmlFor={id} className={labelClass}>
    {label}
    {help && <span className="mt-1 block text-xs font-normal leading-relaxed text-muted">{help}</span>}
    <textarea id={id} rows={rows} value={value} onChange={event => onChange(event.target.value)} className={`${inputClass} resize-y`} required={required} />
  </label>;
}

function RepeatableText({ label, help, items, onChange, addLabel, multiline = false }: {
  label: string;
  help?: string;
  items: string[];
  onChange: (items: string[]) => void;
  addLabel: string;
  multiline?: boolean;
}) {
  return <fieldset>
    <legend className={labelClass}>{label}</legend>
    {help && <p className="mt-1 text-xs text-muted">{help}</p>}
    <div className="mt-3 space-y-3">
      {items.map((item, index) => <div key={index} className="flex items-start gap-2">
        {multiline
          ? <textarea aria-label={`${label} ${index + 1}`} rows={2} value={item} onChange={event => onChange(items.map((entry, itemIndex) => itemIndex === index ? event.target.value : entry))} className={`${inputClass} mt-0 resize-y`} />
          : <input aria-label={`${label} ${index + 1}`} value={item} onChange={event => onChange(items.map((entry, itemIndex) => itemIndex === index ? event.target.value : entry))} className={`${inputClass} mt-0`} />}
        <button type="button" aria-label={`Remove ${label.toLowerCase()} ${index + 1}`} onClick={() => onChange(items.filter((_, itemIndex) => itemIndex !== index))} className={`${dangerButtonClass} mt-0.5`}>Remove</button>
      </div>)}
      <button type="button" onClick={() => onChange([...items, ""])} className={secondaryButtonClass}>+ {addLabel}</button>
    </div>
  </fieldset>;
}

function ImageField({ value, onChange, uploadImage, uploading }: {
  value: string;
  onChange: (value: string) => void;
  uploadImage: (file: File) => Promise<string | null>;
  uploading: boolean;
}) {
  const id = useId();
  return <div>
    <p className={labelClass}>Image</p>
    <div
      role="img"
      aria-label={value ? "Current image preview" : "No image selected"}
      className="mt-2 flex aspect-[16/7] max-w-xl items-center justify-center overflow-hidden rounded-lg border border-line bg-mist bg-cover bg-center text-sm text-muted"
      style={value ? { backgroundImage: `url("${value}")` } : undefined}
    >
      {!value && <span>No image selected yet</span>}
    </div>
    <label htmlFor={id} className={`${secondaryButtonClass} mt-3 cursor-pointer`}>
      {uploading ? "Uploading image…" : value ? "Replace image" : "Choose an image"}
      <input id={id} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" disabled={uploading} onChange={async event => {
        const file = event.target.files?.[0];
        if (!file) return;
        const uploadedUrl = await uploadImage(file);
        if (uploadedUrl) onChange(uploadedUrl);
        event.target.value = "";
      }} />
    </label>
    <p className="mt-2 text-xs text-muted">Choose a JPG, PNG, WEBP or GIF image up to 4 MB. Uploaded images are stored in the website database.</p>
  </div>;
}

function EmptyState({ title, text, action, onAction }: { title: string; text: string; action: string; onAction: () => void }) {
  return <div className={`${cardClass} py-10 text-center`}>
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="mt-2 text-sm text-muted">{text}</p>
    <button type="button" onClick={onAction} className={`${primaryButtonClass} mt-5`}>+ {action}</button>
  </div>;
}

function slugify(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
