"use client";
import { useState, type FormEvent } from "react";
import { EMAIL } from "../lib/site";

export function ContactForm() {
  const [status, setStatus] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`ByteRings message from ${String(data.get("name"))}`);
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with your message ready to send.");
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-intro"><span className="section-kicker">Send a message</span><p>Fill this in and your email app will open with the message ready to send.</p></div>
    <label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" required maxLength={100} />
    <label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} />
    <label htmlFor="contact-message">What would you like to talk about?</label><textarea id="contact-message" name="message" rows={6} required maxLength={5000} />
    <button className="button button-primary form-submit" type="submit">Prepare email <span aria-hidden="true">→</span></button>
    <p className="form-status" aria-live="polite">{status}</p>
  </form>;
}
