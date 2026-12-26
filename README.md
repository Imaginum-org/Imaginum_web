# Imaginum — website

The studio site for Imaginum: proof of work for clients, plus careers for people who want to build with us.

Built with React 19, TypeScript, Vite, Tailwind CSS, Framer Motion and Lenis.

## Run locally

```bash
npm install
npm run dev
```

## Forms

Contact (call booking + project brief) and Careers forms are saved to the studio database and show up at admin.imaginum.in (code in `../Imaginum_admin`). Booking times that are taken or blocked there can't be picked on the site.

To also get an email for each one at `imaginum.org@gmail.com`:

1. Get a free access key at [web3forms.com](https://web3forms.com) using that email.
2. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY` (on Vercel, add it under Project → Settings → Environment Variables).

If the database and the email copy both fail, the form shows a "One last step" panel instead: the message is already written and the visitor sends it with Gmail, their email app or copy-paste.

## Client portal

Logins, projects and updates at `/portal` come from the same database. Manage them at admin.imaginum.in, no redeploy needed.

To let visitors call or WhatsApp you, set `phone` and `whatsapp` in `src/data/site.ts`. "Call us" and WhatsApp buttons then appear on Contact and in that panel.

## Editing content

Everything lives in `src/data/`, no UI code needed:

| File | What it controls |
| --- | --- |
| `projects.ts` | Work / case studies (order = display order) |
| `services.ts` | Services, engagement models, process |
| `team.ts` | Team cards and bios |
| `roles.ts` | Open roles on /careers (empty = "no openings") |
| `site.ts` | Email, socials, stats, FAQ, optional WhatsApp / calendar link |

## Visitors and search

- **Visits:** Google Analytics 4 (`G-1NRDVMKDDE`, in `index.html`). Only imaginum.in is counted, never localhost or previews.
- **Heatmaps and recordings:** Microsoft Clarity, project "Imaginum" at clarity.microsoft.com. Its ID is `clarityId` in `src/data/site.ts`. Client pages are masked.
- **Google Search Console:** verified by the `google-site-verification` tag in `index.html`. Keep the tag, or the site loses its verification.
- **Canonical address:** `url` in `src/data/site.ts` must match the domain Vercel serves (www), not the one that redirects.
- **After a deploy with new or changed pages:** `npm run indexnow` tells Bing and other IndexNow engines.

## Deploy

Vercel: import the repo, framework preset **Vite**. `vercel.json` handles page routing.
