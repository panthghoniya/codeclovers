# Code Clover website

Next.js, Tailwind CSS and GSAP.

    npm install
    npm run dev

Then open http://localhost:3000.

**Home and Work pages**
- `src/content.ts`: wording and links. The three reviews are placeholders; replace them before going live.
- `src/work-content.ts`: projects, links and text on the Work page. Screenshots are in `src/assets/work/`.
- `src/app/(home)/`: both pages, layout and styles.
- `src/components/landing/`: sections, drawings and `Animations.tsx` (home page scroll animations).

**About, Services, Contact, Project pages, and the older 3D Portfolio page (`/portfolio`, not in the menu)**
- `src/app/(site)/`: routes and styles.
- `src/views/`: the page contents.
- `src/layout/SiteShell.jsx`: shared menu, footer and cursor.

The two groups have separate styles, so moving between them loads a full page.

Home page font: Albert Sans (SIL Open Font License, see `src/fonts/LICENSE`).
