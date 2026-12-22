# Gowtham Raj — Personal Portfolio Website

A modern, dark-themed personal portfolio built with **React**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons** presenting Gowtham Raj as a **Digital Marketer | Website Developer | AI Enthusiast**.

## Features

- **Responsive split-screen Hero** featuring Gowtham's uploaded transparent portrait, ambient purple/blue studio lighting, floating discipline badges, and smooth scroll indicator.
- **Editorial About section** with close-up portrait framed in a sculpted arch glass card and core highlight pillars.
- **Skills & Digital Toolkit** covering Website Development, Digital Marketing, AI & Technology, and Tools (no invented proficiency percentages or certifications).
- **Interactive Projects Showcase** with category filter tabs, cohesive dark-mode visual thumbnails, honest status badges (`Academic AI Project`, `Development Practice`, `Academic Concept`, `Academic Prototype`), and an overview modal dialog.
- **Services & Value Approach** with interactive `Discuss` actions that smoothly scroll to the contact form and pre-select the matching project type.
- **Working Contact Section** featuring Gowtham's pointing-up portrait, one-click copy buttons for email/phone, Google Maps location link, social links, validated form, and configurable direct form delivery.
- **SEO & Accessibility** with descriptive metadata, Open Graph tags, semantic landmarks, skip-to-content link, focus states, keyboard-accessible modal (`Esc`), and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Editing Content & Project Links

All copy, contact details, social URLs, skills, services, and project links live in one place:

- [`src/data/portfolio.ts`](./src/data/portfolio.ts)

To add a GitHub repository or live preview link to any project, fill in `repoUrl` or `liveUrl` on that project entry inside `PROJECTS`.

## Contact Form Setup

By default (with no environment variables), submitting the form validates the inputs and opens a pre-filled email draft addressed to `gowthamraj77d@gmail.com`.

To enable **direct in-page submission** without opening the user's email app:

1. Copy `.env.example` to `.env`.
2. Add **either**:
   - `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id` (from [formspree.io](https://formspree.io)), **or**
   - `VITE_WEB3FORMS_ACCESS_KEY=your_access_key` (from [web3forms.com](https://web3forms.com)).
3. Restart `npm run dev` or redeploy (add the same variable in Vercel Project Settings → Environment Variables).

## Deployment (Vercel)

1. Push this project to a GitHub repository.
2. Import the repository into [Vercel](https://vercel.com).
3. Vercel automatically detects Vite (`npm run build`, output directory `dist`).
4. Optional: add `VITE_FORMSPREE_ENDPOINT` or `VITE_WEB3FORMS_ACCESS_KEY` under Environment Variables, then deploy.
