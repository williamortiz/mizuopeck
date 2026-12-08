# Mizuo Peck — Official Website Project (`mizuopeck.com`)

Standalone client portfolio project for actress **Mizuo Peck** (isolated from `osr2027`).

## Repository & Hosting Architecture
- **GitHub Repo:** `https://github.com/williamortiz/mizuopeck`
- **Live Hosting:** GitHub Pages via `.github/workflows/static.yml` (deploys root `.` of `main` automatically on push).
- **Branches:**
  - `main` — Production GitHub Pages branch. Original legacy site (`index.html`, `reel.html`, `resume.html`, `press.html`, `work.html`, `photos.html`, `photo1–4.html`, `contact.html`, `img/`, `video/`, `Media/`) is **untouched** at `https://mizuopeck.com/`. Contains additive preview files only: `index_2.html`, `.nojekyll`, and `v2/`.
  - `redesign/nextjs-editorial` — Source branch for the modern Next.js 16 (App Router + TypeScript + Tailwind CSS v4) redesign located in `web/`.

## Live URLs
- **Live Original Site:** `https://mizuopeck.com/`
- **Client Redesign Preview:** `https://mizuopeck.com/index_2.html` → `https://mizuopeck.com/v2/` (`noindex, nofollow` until client approval)

## Key Commands (Run inside `/Users/williamortiz/Desktop/mizuopeck/web`)
- `npm run dev` — Local development server on `http://localhost:3030` (streams all 10 MP4s from `../video/` via `/api/video/[filename]`).
- `npm run typecheck && npm run build` — TypeScript check + production build.
- `node scripts/build_gh_preview.mjs` — Exports lightweight (~1.9 MB) static preview to `web/out/` targeting `/v2/` and reusing root `/img/`, `/Media/mp_resume.pdf`, and `/video/*.mp4` without duplicating media.

## Integrations & Client Details
- **Client Email:** `mizuopeck@gmail.com` (proposal & preview email sent Dec 7, 2026 — Gmail ID `1a25323075882f1c`)
- **PayPal Autograph Checkout:** Hosted Button ID `TTTNJB35Q3B9W` (`https://www.paypal.com/ncp/payment/TTTNJB35Q3B9W`) wired in `web/src/components/AutographPayPalCard.tsx`. Supports automatic upgrade to inline Stacked Hosted Buttons when full `NEXT_PUBLIC_PAYPAL_CLIENT_ID` is configured.
- **Contact Form:** Web3Forms (`NEXT_PUBLIC_WEB3FORMS_KEY`) wired in `web/src/app/contact/ContactForm.tsx`.
- **Representation:**
  - Theater / Film / Television: Wolf Talent Group · `(212) 840-6787` · `wolftalentgroup.net`
  - Commercial / Print / Voiceover: CESD Talent Agency · `(212) 477-1666` · `cesdtalent.com`

## Pending Launch Checklist (Upon Client Approval)
1. Apply any copy, credit, headshot, or Resume PDF updates from Mizuo.
2. Add full `NEXT_PUBLIC_PAYPAL_CLIENT_ID` if she prefers inline PayPal Stacked Buttons over the single Hosted Buy Now button.
3. Optional: move the 10 MP4 clips (~646 MB) to a CDN (Vercel Blob / Vimeo) for faster mobile streaming, or promote the Next.js export to root (`basePath: ''`, removing `noindex`) with legacy `.html` redirects.
