interface Env {
  TURNSTILE_SECRET_KEY: string;
  RESEND_API_KEY: string;
  CONTACT_FROM_EMAIL: string;
  CONTACT_TO_EMAIL?: string;
  TURNSTILE_ALLOWED_HOSTNAME?: string;
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  token?: unknown;
  website?: unknown;
}
type PagesFunction<E> = (context: { request: Request; env: E }) => Promise<Response>;

const json = (body: Record<string, string>, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
});

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const missingSettings = [
    ["TURNSTILE_SECRET_KEY", env.TURNSTILE_SECRET_KEY],
    ["RESEND_API_KEY", env.RESEND_API_KEY],
    ["CONTACT_FROM_EMAIL", env.CONTACT_FROM_EMAIL],
  ].filter(([, value]) => !value?.trim()).map(([key]) => key);
  if (missingSettings.length) {
    console.error("Contact service missing Cloudflare Pages Function settings:", missingSettings.join(", "));
    return json({ message: `Contact service is not configured. Missing Cloudflare Pages Function settings: ${missingSettings.join(", ")}.` }, 503);
  }
  let payload: ContactPayload;
  try { payload = await request.json() as ContactPayload; }
  catch { return json({ message: "Invalid request." }, 400); }

  // Quietly accept honeypot submissions without sending email.
  if (typeof payload.website === "string" && payload.website.trim()) return json({ message: "Message received." });
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const token = typeof payload.token === "string" ? payload.token : "";
  if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !message || message.length > 5000 || !token) {
    return json({ message: "Check the form fields and try again." }, 400);
  }

  const ip = request.headers.get("CF-Connecting-IP") || "";
  const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
  });
  if (!verification.ok) return json({ message: "Could not verify the spam check. Please try again." }, 502);
  const result = await verification.json() as { success?: boolean; action?: string; hostname?: string };
  const hostnameMatches = !env.TURNSTILE_ALLOWED_HOSTNAME || result.hostname === env.TURNSTILE_ALLOWED_HOSTNAME;
  if (!result.success || result.action !== "contact" || !hostnameMatches) return json({ message: "Verification expired or failed. Please try again." }, 400);

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL || "byterings@gmail.com"],
      reply_to: email,
      subject: `ByteRings contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
  });
  if (!sent.ok) return json({ message: "Your message could not be sent right now. Please try again later." }, 502);
  return json({ message: "Message sent." });
};
