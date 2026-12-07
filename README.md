# LOYTH

Coming-soon website for **LOYTH**, a London label making premium tracksuit sets and hoodies.

Built with Next.js. Deploys to Vercel with no extra settings.

## Brand files

All in `public/brand/`:

| File | Use |
|---|---|
| `loyth-wordmark-ink.svg` / `-light.svg` | Main logo, for light / dark backgrounds |
| `loyth-mark-ink.svg` / `-light.svg` | LT monogram (chest embroidery, social profile picture) |
| `loyth-lockup-ink.svg` | Logo with "LONDON" underneath |

Colours: Stone `#E9E6DF`, Ink `#1B1B1B`, Cobalt `#3B4CCA`.
Fonts: Space Grotesk (headings), Inter (text).

## Email sign-up

The sign-up form sends emails to [Formspree](https://formspree.io) (free plan available).

1. Create a free Formspree account and a new form.
2. Copy the form ID (the part after `formspree.io/f/`).
3. In Vercel: Project → Settings → Environment Variables, add
   `NEXT_PUBLIC_FORMSPREE_ID` = your form ID, then redeploy.

Until that is set, the form shows "Sign-ups open very soon".

## Run locally

```bash
npm install
npm run dev
```
