# AnshulXDev — Premium Website Development Agency

A production-ready, high-converting agency landing page and project enquiry platform built for **AnshulXDev**, designed for Google Ads and YouTube advertising traffic.

## Tech Stack

- **React 19** + **Vite** + **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (with `prefers-reduced-motion` support)
- **Lucide Icons**
- **Serverless Email API** (`/api/enquiry.ts` compatible with Vercel / Node) + static form provider support

---

## Local Installation

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables template
cp .env.example .env

# 3. Start development server
npm run dev
```

### Type-Check & Production Build

```bash
npm run lint
npm run build
npm run preview
```

---

## Email Integration Setup (`anshulxdev@gmail.com`)

Customer enquiries are delivered to **`anshulxdev@gmail.com`**. Never place private API keys in `VITE_*` variables.

### Option A: Serverless Function with Resend (Recommended — Free Tier Available)

This repository includes a production-ready serverless endpoint at [`api/enquiry.ts`](api/enquiry.ts) with server-side validation, honeypot spam checks, and IP rate limiting.

1. Create a free account at [Resend](https://resend.com/) and generate an API key.
2. In your hosting dashboard (e.g. **Vercel → Project Settings → Environment Variables**), add:
   - `RESEND_API_KEY` = `re_xxxxxxxxx` *(server-only, never prefixed with `VITE_`)*
   - `ENQUIRY_TO_EMAIL` = `anshulxdev@gmail.com`
   - `ENQUIRY_FROM_EMAIL` = `AnshulXDev <onboarding@resend.dev>` *(or your verified domain sender)*
3. Leave `VITE_ENQUIRY_ENDPOINT` empty so the frontend automatically posts to `/api/enquiry`.

### Option B: 100% Static Hosting (Formspree or Web3Forms)

If you deploy to static-only hosting (such as GitHub Pages or Cloudflare Pages without serverless functions):

- **Formspree**:
  1. Create a form at [Formspree](https://formspree.io/) configured to deliver to `anshulxdev@gmail.com`.
  2. Set `VITE_ENQUIRY_ENDPOINT=https://formspree.io/f/your_form_id` in `.env`.
- **Web3Forms**:
  1. Generate a public access key for `anshulxdev@gmail.com` at [Web3Forms](https://web3forms.com/).
  2. Set `VITE_ENQUIRY_ENDPOINT=https://api.web3forms.com/submit` and `VITE_WEB3FORMS_ACCESS_KEY=your_access_key`.

> **Note:** The enquiry form never simulates fake success. If no email provider is configured or a network error occurs, it displays an honest error message along with a prefilled direct email fallback button to `anshulxdev@gmail.com`.

---

## Google Ads & Analytics Setup

1. Set the optional environment variables in `.env` or your hosting dashboard:
   - `VITE_GTAG_ID=AW-XXXXXXXXXX` (or your GA4 `G-XXXXXXXXXX` ID)
   - `VITE_GOOGLE_ADS_CONVERSION_SEND_TO=AW-XXXXXXXXXX/YourConversionLabel`
2. **Consent Mode**: Analytics and conversion scripts only load and fire when the visitor accepts the consent banner.
3. **Conversion Firing**: `trackEnquiryConversion()` in `src/utils/tracking.ts` is triggered **only** after a verified HTTP 2xx enquiry submission and redirects to `/thank-you`.
4. **UTM & `gclid` Attribution**: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and `gclid` parameters are automatically captured on landing and attached to every enquiry email.

---

## Deployment

### Vercel (Recommended)

1. Push this repository to GitHub/GitLab.
2. Import the project in Vercel (framework preset: **Vite**).
3. Add `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, and optional `VITE_GTAG_ID` environment variables.
4. Deploy. `vercel.json` handles SPA routing for `/thank-you`, `/privacy-policy`, and `/terms-of-service` while preserving `/api/enquiry`.

### Netlify / Cloudflare Pages / Static Hosts

1. Build command: `npm run build`
2. Output directory: `dist`
3. Configure `VITE_ENQUIRY_ENDPOINT` (Option B above) and add a SPA fallback rule redirecting non-file routes to `/index.html`.
