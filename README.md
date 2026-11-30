# ByteRings website

The site is a statically exported Next.js app. Its production files are written to `out/`. The contact form uses a Cloudflare Pages Function at `/api/contact`, so deploy the `out/` directory through Cloudflare Pages with the repository's `functions/` directory enabled.

```sh
npm install
npm run dev
npm run build
```

The root page is generated at `/`; `/landing/` remains as a small static redirect for old links. Theme preference follows the visitor's system setting and is saved when manually changed.

## Contact form deployment

1. Copy `.env.example` to `.env.local` for local builds, then set `NEXT_PUBLIC_TURNSTILE_SITE_KEY`. `NEXT_PUBLIC_OWNER_NAME`, `NEXT_PUBLIC_OWNER_PHONE`, `NEXT_PUBLIC_OWNER_LOCATION`, and `NEXT_PUBLIC_CONTACT_EMAIL` are public values embedded at build time.
2. In Cloudflare Turnstile, create a widget for `byterings.com` (and any preview hostname used for testing). Set its site key in the Pages build environment as `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
3. In Cloudflare Pages, configure these Function environment variables: `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, and `CONTACT_FROM_EMAIL`. Set `CONTACT_TO_EMAIL` to `byterings@gmail.com` (that is the default) and `TURNSTILE_ALLOWED_HOSTNAME` to `byterings.com`.
4. Verify the sender domain/address used by `CONTACT_FROM_EMAIL` in Resend. Keep `RESEND_API_KEY` and `TURNSTILE_SECRET_KEY` as secrets; never use a `NEXT_PUBLIC_` prefix for them.

The form sends plain text to the configured inbox, sets the visitor's address as reply-to, checks Turnstile server-side, and includes a honeypot field. It does not use `mailto:` as the send mechanism.
