# Imaginum — website

The studio site for Imaginum: proof of work for clients, plus careers for people who want to build with us.

Built with React 19, TypeScript, Vite, Tailwind CSS, Framer Motion and Lenis.

## Run locally

```bash
npm install
npm run dev
```

## Forms

Contact (call booking + project brief) and Careers forms send to `imaginum.org@gmail.com`.

1. Get a free access key at [web3forms.com](https://web3forms.com) using that email.
2. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY` (on Vercel, add it under Project → Settings → Environment Variables).

Without a key, forms fall back to opening the visitor's email app pre-filled.

## Editing content

Everything lives in `src/data/`, no UI code needed:

| File | What it controls |
| --- | --- |
| `projects.ts` | Work / case studies (order = display order) |
| `services.ts` | Services, engagement models, process |
| `team.ts` | Team cards and bios |
| `roles.ts` | Open roles on /careers (empty = "no openings") |
| `site.ts` | Email, socials, stats, FAQ, optional WhatsApp / calendar link |

## Deploy

Vercel: import the repo, framework preset **Vite**. `vercel.json` handles page routing.
