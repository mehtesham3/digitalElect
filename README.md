# Digital Enterprises (डिजिटल इंटरप्राइजेज) — Singrauli, MP

Static-exportable Next.js 15+ (App Router) website for **Digital Enterprises**, Singrauli, Madhya Pradesh. Built with TypeScript, Tailwind CSS, shadcn/ui primitives, Zustand (`persist`), Lucide icons, and Framer Motion.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To build the static export (`out/` directory):

```bash
npm run build
```

## Configuration & Business Facts

All business facts live in [`config/business.ts`](config/business.ts). Components never hardcode store details.

Update [`config/business.ts`](config/business.ts) to complete:
- `address` (replace `[PLACEHOLDER: FULL ADDRESS]`)
- `phones` & `whatsappNumber` (replace `xxx` digits)
- `email` (replace `[PLACEHOLDER: EMAIL]`)
- `directionsNote` (replace `[PLACEHOLDER: HOW TO FIND US — LANDMARKS & FLOOR]`)
- `geo.latitude` & `geo.longitude` (for JSON-LD `LocalBusiness`)
- `hours.close` (`22:00` vs `21:00` — confirm closing time)

## Updating `data/seed.json` from Admin Export

1. Open `/admin` in your browser and unlock with your PIN.
2. Add or edit products and services in `/admin/products` and `/admin/services`.
3. On `/admin`, click **Export JSON**.
4. Copy the `products` and `services` arrays from the downloaded JSON into [`data/seed.json`](data/seed.json), then rebuild and redeploy.

## Environment Variables

Copy `.env.example` to `.env.local`:

```env
# Public site URL for sitemap.xml, robots.txt, and Open Graph metadata
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Admin PIN for /admin routes (client-side convenience lock)
NEXT_PUBLIC_ADMIN_PIN=1234

# Optional Web3Forms access key for /contact enquiry form
NEXT_PUBLIC_WEB3FORMS_KEY=
```

## Free Static Deployment (Vercel / Netlify)

Because `next.config.ts` uses `output: 'export'`, no backend server or database is required:

- **Vercel**: Connect the repository; Vercel automatically detects Next.js and deploys `out/` on the free Hobby tier. Set `NEXT_PUBLIC_ADMIN_PIN` and `NEXT_PUBLIC_SITE_URL` in Project Settings -> Environment Variables.
- **Netlify**: Set build command to `npm run build` and publish directory to `out`. Add your `NEXT_PUBLIC_*` environment variables in Site Settings.

## Swapping in a Real Database (Supabase / Firebase)

UI components never touch `localStorage` directly—they only call `useProducts()` and `useServices()` from [`store/hooks.ts`](store/hooks.ts), which conform to the [`Repository<T>`](lib/repository.ts) interface (`list`, `add`, `remove`, `replaceAll`).

To move to Supabase or Firebase later:
1. Implement `list`, `add`, `remove`, and `replaceAll` against your Supabase table or Firestore collection.
2. Update `useProducts()` and `useServices()` in [`store/hooks.ts`](store/hooks.ts) to call that implementation.
3. No page or UI component files need to change.
