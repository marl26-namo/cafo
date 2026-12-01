"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "../lib/site";

const field =
  "mt-2 w-full rounded-md border border-ink/40 bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand focus:outline-2 focus:outline-offset-2 focus:outline-brand";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      `Message from ${name}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="font-medium">
          Your name
        </label>
        <input id="name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="font-medium">
          Your email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="message" className="font-medium">
          How would you like to help?
        </label>
        <textarea id="message" name="message" required rows={5} className={field} />
      </div>
      <button
        type="submit"
        className="rounded-full bg-brand px-7 py-3.5 text-[15px] font-semibold leading-none text-white transition-colors hover:bg-brand-deep"
      >
        Send message
      </button>
      {sent && (
        <p role="status" className="text-sm text-muted">
          Your email app should now open with your message. Send it from there.
        </p>
      )}
    </form>
  );
}
