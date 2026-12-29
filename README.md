# Code Clover website

Next.js, Tailwind CSS and GSAP.

    npm install
    npm run dev

Then open http://localhost:3000.

**Text, links and photos**
- `src/content.ts`: home page, menu and footer. The three reviews are placeholders; replace them with real ones.
- `src/work-content.ts`: projects on the Work page. Screenshots are in `src/assets/work/`.
- `src/pages-content.ts`: Services, About (partners), Contact and project pages. Partner photos are in `src/assets/team/`.
- `src/blog-content.ts`: blog posts. Copy a block to add a new one.

**Logo**
- `public/logo/`: SVG and PNG files, for light and dark backgrounds, one colour, and app icon.

**Code**
- `src/app/(home)/`: every page, the layout and the styles.
- `src/components/landing/`: sections, drawings and GSAP animations.
- `src/app/(site)/`, `src/views/` and the other folders in `src/`: the older dark design. No page uses it now; `/portfolio` redirects to `/work`.

Font: Albert Sans (SIL Open Font License, see `src/fonts/LICENSE`).

## SEO

`src/seo.ts` holds the site address, titles, social previews and business details. When you move to your own domain, change `site` there. The sitemap and robots file follow it.

## Analytics

Google Tag Manager is loaded by `src/components/landing/Analytics.tsx`. It runs only on the live site.
