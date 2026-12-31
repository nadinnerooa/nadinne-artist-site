# Nadinne Roo’a — Artist Portfolio

A dark-romantic, editorial portfolio built with Next.js 14, React, Tailwind CSS, Framer Motion, and Lucide icons.

## Run locally

1. Install Node.js 18.17+.
2. In this folder, run `npm install`.
3. Run `npm run dev` and open `http://localhost:3000`.
4. Run `npm run build` to verify the production build.

## Personalise before publishing

- Edit `lib/content.ts` to update biography, artist statement, artwork metadata, poems, experience, skills, email, and social links.
- Replace the sample image URLs in `lib/content.ts` with your own image paths under `public/images/`.
- Replace the portrait background in `app/globals.css` (`.about-image`) and the hero background (`.hero-image`) with your own photographs.
- Add your final CV PDF at `public/files/nadinne-cv.pdf`.
- Update the site metadata in `app/layout.tsx` and connect your domain/hosting provider.

## Notes

The artwork and portrait visuals currently use editorial placeholder photography. The sample poem texts and some project descriptions are editable placeholders and should be replaced or confirmed before public launch. The contact email and social links are placeholders. The contact action uses a mailto link; no third-party form backend is configured.
