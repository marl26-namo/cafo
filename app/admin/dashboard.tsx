"use client";

import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import AdminShell, { type NavGroup } from "./admin-shell";
import Icon, { type IconName } from "./admin-icon";
import { brandButtonClass, cardClass, dangerButtonClass, inputClass, labelClass, secondaryButtonClass } from "./ui";

const sections = [
  ["hero", "Home page", "home"],
  ["about", "About us", "info"],
  ["mission", "Our mission", "target"],
  ["programs", "Programs", "layers"],
  ["work", "Our work", "heart"],
  ["contact", "Contact details", "mail"],
  ["news", "News & updates", "news"],
] as const satisfies readonly (readonly [string, string, IconName])[];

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

/** Small numbers shown on the section banner, computed from the content being edited. */
function sectionStats(content: SiteContent, key: SectionKey): [number, string, IconName?][] {
  switch (key) {
    case "hero": return [[content.hero.slides.length, "slides", "slides"], [content.hero.slides.filter(slide => slide.image).length, "with photo", "image"]];
    case "about": return [[content.about.paragraphs.length, "paragraphs"], [content.about.image ? 1 : 0, "photo"]];
    case "mission": return [[content.mission.text.trim() ? content.mission.text.trim().split(/\s+/).length : 0, "words"]];
    case "programs": return [[content.programs.length, "programs"], [content.programs.reduce((total, program) => total + program.details.length, 0), "items"]];
    case "work": return [[content.work.objectives.length, "objectives"], [content.work.districts.length, "locations"]];
    case "contact": return [[[content.contact.email, content.contact.phone, content.contact.address].filter(Boolean).length, "of 3 details"]];
    case "news": return [[content.news.length, "stories"], [content.news.filter(story => story.published).length, "live"]];
  }
}

export default function AdminDashboard({ canManageUsers, email }: { canManageUsers: boolean; email?: string }) {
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
    if ((active === "programs" || active === "work")
      && content.work.image
      && content.programs.some(program => program.image === content.work.image)) {
      setStatus("Choose an Our work image that is different from every program image before saving.");
      return;
    }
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

  const activeSection = sections.find(([key]) => key === active) ?? sections[0];
  const activeLabel = activeSection[1];
  const stats = content ? sectionStats(content, active) : [];
  const isError = status.includes("couldn't") || status.includes("Unable");

  const groups: NavGroup[] = [
    {
      heading: "Website sections",
      items: sections.map(([key, label, icon]) => ({
        key,
        label,
        icon,
        active: active === key,
        badge: key === "news" && content ? content.news.filter(story => !story.published).length : undefined,
        onSelect: () => { setActive(key); setStatus(""); },
      })),
    },
    {
      heading: "Settings",
      items: canManageUsers ? [{ key: "settings", label: "Settings", icon: "gear", href: "/admin/settings" }] : [],
    },
  ];

  return <AdminShell email={email} role={canManageUsers ? "admin" : "editor"} groups={groups} contentKey={active}>
    <section className="overflow-hidden rounded-2xl border border-hairline bg-white">
      <div className="relative h-28 bg-gradient-to-r from-brand-deep via-brand to-brand/85 sm:h-32">
        {stats.length > 0 && <dl className="absolute bottom-3 right-3 flex divide-x divide-white/25 rounded-xl bg-white/15 px-1 py-2 text-white backdrop-blur-sm sm:right-5">
          {stats.map(([value, label, icon]) => <div key={label} className="px-3 text-center sm:px-4">
            <dd className="flex items-center justify-center gap-1.5 text-base font-semibold leading-tight">
              {icon && <Icon name={icon} className="size-4 shrink-0" />}
              {value}
            </dd>
            <dt className="whitespace-nowrap text-[11px] leading-tight text-white/80">{label}</dt>
          </div>)}
        </dl>}
      </div>
      <div className="px-5 pb-6 sm:px-7">
        <span className="relative z-10 -mt-10 flex size-20 items-center justify-center rounded-full border-4 border-white bg-fog text-navy shadow-sm"><Icon name={activeSection[2]} className="size-8" /></span>
        <p className="mt-4 text-xs font-bold uppercase tracking-[.18em] text-brand">Content editor</p>
        <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">{activeLabel}</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate">These details appear on your public website. Changes only go live after you save.</p>
      </div>
    </section>

    <div className="mt-5">
      {loading ? <div className={`${cardClass} py-12 text-center text-slate`} role="status">Loading your website content…</div> : content && <>
        {active === "hero" && <HeroForm value={content.hero} update={update => updateSection("hero", update)} uploadImage={uploadImage} uploading={uploading} />}
        {active === "about" && <AboutForm value={content.about} update={update => updateSection("about", update)} uploadImage={uploadImage} uploading={uploading} />}
        {active === "mission" && <MissionForm value={content.mission} update={update => updateSection("mission", update)} />}
        {active === "programs" && <ProgramsForm value={content.programs} update={update => updateSection("programs", update)} uploadImage={uploadImage} uploading={uploading} />}
        {active === "work" && <WorkForm value={content.work} update={update => updateSection("work", update)} uploadImage={uploadImage} uploading={uploading} />}
        {active === "contact" && <ContactForm value={content.contact} update={update => updateSection("contact", update)} uploadImage={uploadImage} uploading={uploading} />}
        {active === "news" && <NewsForm value={content.news} update={update => updateSection("news", update)} uploadImage={uploadImage} uploading={uploading} />}
      </>}
      {!loading && !content && <p role="alert" className="rounded-2xl border border-accent/25 bg-white p-5 text-accent">{status || "Website content is unavailable."}</p>}
    </div>

    {content && <div className="sticky bottom-0 z-10 mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-hairline bg-white/95 px-5 py-4 shadow-[0_-8px_24px_rgba(15,74,40,.08)] backdrop-blur sm:px-7">
      <div>
        <p aria-live="polite" role="status" className={`text-sm ${isError ? "text-accent" : "text-slate"}`}>
          {status || `Changes to ${activeLabel} are not live until you save.`}
        </p>
      </div>
      <button type="button" onClick={save} disabled={saving || uploading} className={brandButtonClass}>
        {saving ? "Saving…" : "Save changes"}
      </button>
    </div>}
  </AdminShell>;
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
      <p className="max-w-2xl text-sm text-slate">Add as many welcome slides as you need. Slides change automatically, and visitors can use Previous and Next to navigate or pause the slideshow.</p>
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
        <div className="border-t border-hairline pt-4">
          <ImageField value={slide.image} onChange={image => updateSlide(index, { image })} uploadImage={uploadImage} uploading={uploading} />
        </div>
        <div className="grid gap-4 rounded-xl bg-fog p-4 md:grid-cols-2">
          <div>
            <TextField label={`Slide ${index + 1} first button text`} value={slide.primaryLabel} onChange={primaryLabel => updateSlide(index, { primaryLabel })} required />
            <p className="mt-1 text-xs text-slate">This button always links to the Our Work page.</p>
          </div>
          <div>
            <TextField label={`Slide ${index + 1} second button text`} value={slide.secondaryLabel} onChange={secondaryLabel => updateSlide(index, { secondaryLabel })} required />
            <p className="mt-1 text-xs text-slate">This button always links to the Contact page.</p>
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
      <p className="text-sm text-slate">Describe the programs your organization offers. Give each program its own image; the Our work image must be different.</p>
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
        <div className="border-t border-hairline pt-4">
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
      <SectionHeading title="Our work image" description="Choose a photo for the Our work page that is different from every program image." />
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
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");
  function addStory() {
    setFilter("all");
    update(current => [...current, { id: crypto.randomUUID(), title: "", summary: "", image: "", date: new Date().toISOString().slice(0, 10), published: false }]);
  }
  const publishedCount = value.filter(story => story.published).length;
  const filters = [["all", "All", value.length], ["published", "Published", publishedCount], ["draft", "Drafts", value.length - publishedCount]] as const;
  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div role="tablist" aria-label="Filter stories" className="flex flex-wrap gap-2">
        {filters.map(([key, label, count]) => <button
          key={key}
          type="button"
          role="tab"
          aria-selected={filter === key}
          onClick={() => setFilter(key)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${filter === key ? "border-navy bg-navy text-white" : "border-hairline bg-white text-navy hover:bg-fog"}`}
        >{label}<span className="rounded-full bg-flame px-2 text-[11px] font-semibold text-white">{count}</span></button>)}
      </div>
      <button type="button" onClick={addStory} className={brandButtonClass}>+ Add a story</button>
    </div>
    {value.map((story, index) => (filter === "all" || (filter === "published") === story.published) && <section key={story.id || index} className={cardClass}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionHeading title={story.title || `Story ${index + 1}`} description="Write a short update for your website visitors." />
        <button type="button" onClick={() => update(current => current.filter((_, itemIndex) => itemIndex !== index))} className={dangerButtonClass}>Remove</button>
      </div>
      <div className="mt-5 space-y-4">
        <TextField label="Story title" value={story.title} onChange={title => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, title } : item))} required />
        <TextAreaField label="Short story" value={story.summary} onChange={summary => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, summary } : item))} rows={4} required />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Date" type="date" value={story.date} onChange={date => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, date } : item))} required />
          <label className="flex items-center gap-3 self-end rounded-xl border border-hairline bg-fog px-4 py-3 text-sm font-medium text-navy">
            <input type="checkbox" checked={story.published} onChange={event => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, published: event.target.checked } : item))} className="size-4 accent-flame" />
            Show this story on the website
          </label>
        </div>
        <div className="border-t border-hairline pt-4">
          <ImageField value={story.image} onChange={image => update(current => current.map((item, itemIndex) => itemIndex === index ? { ...item, image } : item))} uploadImage={uploadImage} uploading={uploading} />
        </div>
      </div>
    </section>)}
    {value.length === 0 && <EmptyState title="No stories yet" text="Add a news story when you have an update to share." action="Add a story" onAction={addStory} />}
  </div>;
}

function SectionHeading({ title, description }: { title: string; description: string }) {
  return <div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-slate">{description}</p></div>;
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
    {help && <span className="mt-1 block text-xs font-normal leading-relaxed text-slate">{help}</span>}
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
    {help && <span className="mt-1 block text-xs font-normal leading-relaxed text-slate">{help}</span>}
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
    {help && <p className="mt-1 text-xs text-slate">{help}</p>}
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
  const [failedPreviewUrl, setFailedPreviewUrl] = useState("");
  const previewFailed = value !== "" && failedPreviewUrl === value;

  return <div>
    <p className={labelClass}>Image</p>
    <div
      className="relative mt-2 flex aspect-[16/7] max-w-xl items-center justify-center overflow-hidden rounded-xl border border-hairline bg-fog text-sm text-slate"
    >
      {value && !previewFailed
        ? <Image
          src={value}
          alt="Current image preview"
          fill
          unoptimized
          className="object-cover"
          onError={() => setFailedPreviewUrl(value)}
        />
        : <span className="px-4 text-center">
          {previewFailed ? "Image preview unavailable. Check your connection or choose another image." : "No image selected yet"}
        </span>}
    </div>
    <label htmlFor={id} className={`${secondaryButtonClass} relative mt-3 cursor-pointer overflow-hidden focus-within:ring-4 focus-within:ring-brand/20`}>
      {uploading ? "Uploading image…" : value ? "Replace image" : "Choose an image"}
      <input id={id} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed" disabled={uploading} onChange={async event => {
        const file = event.target.files?.[0];
        if (!file) return;
        const uploadedUrl = await uploadImage(file);
        if (uploadedUrl) onChange(uploadedUrl);
        event.target.value = "";
      }} />
    </label>
    <p className="mt-2 text-xs text-slate">Choose a JPG, PNG, WEBP or GIF image up to 4 MB. Uploaded images are stored in the website database.</p>
  </div>;
}

function EmptyState({ title, text, action, onAction }: { title: string; text: string; action: string; onAction: () => void }) {
  return <div className={`${cardClass} py-10 text-center`}>
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="mt-2 text-sm text-slate">{text}</p>
    <button type="button" onClick={onAction} className={`${brandButtonClass} mt-5`}>+ {action}</button>
  </div>;
}

function slugify(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
