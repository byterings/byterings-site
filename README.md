# ByteRings website

The site is a statically exported Next.js app. Its production files are written to `out/` and can be deployed to any static host that serves the contents of that directory.

```sh
npm install
npm run dev
npm run build
```

The root page is generated at `/`; `/landing/` remains as a small static redirect for old links. Theme preference follows the visitor's system setting and is saved when manually changed.
