"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: { sitekey: string; action: string; size: "flexible"; callback: (token: string) => void; "expired-callback": () => void; "error-callback": () => void; theme: "light" | "dark" }) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
export function ContactForm() {
  const captchaRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>("");
  const [token, setToken] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!siteKey || !captchaRef.current) return;
    let cancelled = false;
    const render = () => {
      if (cancelled || !window.turnstile || !captchaRef.current || widgetId.current) return;
      widgetId.current = window.turnstile.render(captchaRef.current, {
        sitekey: siteKey,
        action: "contact",
        size: "flexible",
        theme: document.documentElement.dataset.theme === "light" ? "light" : "dark",
        callback: setToken,
        "expired-callback": () => setToken(""),
        "error-callback": () => { setToken(""); setStatus("Verification failed. Please try again."); },
      });
    };
    const existing = document.querySelector<HTMLScriptElement>('script[src*="challenges.cloudflare.com/turnstile"]');
    if (window.turnstile) render();
    else if (existing) existing.addEventListener("load", render, { once: true });
    else {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.addEventListener("load", render, { once: true });
      document.head.appendChild(script);
    }
    return () => { cancelled = true; };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!siteKey || !token) { setStatus("Complete the verification before sending."); return; }
    setSending(true);
    setStatus("");
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.get("name"), email: form.get("email"), message: form.get("message"), token, website: form.get("website") }),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || "Your message could not be sent. Please try again.");
      formElement.reset();
      setToken("");
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
      setStatus("Thanks — your message has been sent.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Your message could not be sent. Please try again.");
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
      setToken("");
    } finally {
      setSending(false);
    }
  }

  return <form className="contact-form" onSubmit={submit}>
    <div className="form-intro"><span className="section-kicker">Send a message</span><p>Your message will go directly to the ByteRings inbox.</p></div>
    <label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" required maxLength={100} />
    <label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
    <label htmlFor="contact-message">What would you like to talk about?</label><textarea id="contact-message" name="message" rows={6} required maxLength={5000} />
    <div className="form-trap" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <div className="turnstile-slot" ref={captchaRef} aria-label="Spam protection verification" />
    {!siteKey && <p className="form-config-note">Contact verification is not configured yet.</p>}
    <button className="button button-primary form-submit" type="submit" disabled={sending || !siteKey || !token}>{sending ? "Sending…" : "Send message"}<span aria-hidden="true">→</span></button>
    <p className="form-status" aria-live="polite">{status}</p>
  </form>;
}
