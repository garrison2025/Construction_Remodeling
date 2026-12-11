# BUILD / STUDIO — Construction & Remodeling

A browser-first construction material planning website being implemented against the V1.8 handoff. **Development preview, not production approved.**

## Run

Node.js 22+, no runtime packages.

    npm run check
    npm run build
    python -m http.server 8000 --directory dist

47 candidate routes plus a 404. Build output: dist. No API, backend, analytics or ads. All preview pages use noindex, and the Cloudflare Pages headers enforce a restrictive CSP. See [implementation status](docs/BUILD-STATUS.md) for unresolved functionality and release conditions.
