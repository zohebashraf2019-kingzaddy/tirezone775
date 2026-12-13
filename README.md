# Tire Zone 775 · Website

Bilingual (English / Latin American Spanish) website for **Tire Zone 775**, an independent tire shop at 1900 E. 4th Street, Reno, NV.
Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS and Framer Motion. Supabase powers the staff dashboard; Resend handles email.

Designed & developed by [Nexora Digital LLC](https://www.nexoradigital.live).

## What's included

- Cinematic hero, sticky/transparent nav with EN/ES switch, mobile menu and mobile bottom action bar (Call / Directions / Free Estimate)
- **Tire Finder**: search by vehicle (year/make/model/trim) or by size (width/ratio/rim). Sends an availability inquiry; no fake stock or prices.
- Services grid with detail dialogs and "Request Estimate" (pre-fills the estimate form)
- New vs. Used split screen, scroll-driven story section (static version on mobile and for reduced motion)
- Shop-by-category showcase that lists inventory added from the dashboard (empty categories show an inquiry prompt)
- About, Google reviews (real quotes only), 3-step **Free Estimate** form with photo upload, social reels, FAQ, contact + map, footer
- `/es` Spanish URL with `hreflang`, saved language preference, LocalBusiness/TireShop + FAQ structured data, sitemap, robots, Open Graph
- `/admin` staff dashboard: inquiries (status, notes, customer photos), inventory (add/edit/hide, photo upload, optional prices), announcement bar, promotion card, hours and service text in EN/ES
- `/privacy` and `/terms`

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in keys
npm run dev
```

## Environment variables (Vercel → Settings → Environment Variables)

| Name | Needed for |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, schema (e.g. `https://tirezone775.com`) |
| `RESEND_API_KEY` | Emailing inquiries to the shop |
| `RESEND_FROM` | Sender on a domain verified in Resend |
| `INQUIRY_TO_EMAIL` | Defaults to `tirezone775@gmail.com` |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Saving inquiries, inventory, dashboard login |

Forms work when **either** Resend **or** Supabase is configured (both is best). With neither, they show a friendly "please call us" message.

## Supabase setup

1. Create a project, open **SQL Editor**, run `supabase/schema.sql`.
2. **Authentication → Users → Add user** for the shop owner.
3. Run: `insert into public.admin_users (user_id) select id from auth.users where email = 'OWNER_EMAIL';`
4. Sign in at `/admin`.

## Editing content

- Business info (phone, address, hours, social links, Google rating, hero video): `lib/site.ts`
- All English/Spanish copy: `lib/i18n.ts`
- Photos and videos: `public/media` (save both `.jpg` and `.webp`). To use a hero video, add the MP4 and set `heroVideo` in `lib/site.ts`.

## Confirm before launch

- Official hours (Instagram says 8–7 daily; Google currently lists Sundays differently)
- Payment methods, appointment policy, brake/rotor services offered
- Google rating (shown as 4.1 from 101 reviews, Dec 2026)
- Only add brand names/logos the shop actually carries
