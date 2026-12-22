# Rapolu Satheesh — Portfolio & Knowledge Hub

A responsive futuristic dark portfolio built with React, Vite, Framer Motion and Lucide icons.

## Features
- Responsive portfolio with About, Technical Expertise, Experience, Projects/Publications and Contact sections.
- Searchable lecture-note library with subject filters.
- Browser-local admin panel to add and remove learning resources.
- PDF/resource download links for uploaded files.
- Animated hero, glass-style cards, gradient accents and motion effects.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

Build and preview:

```bash
npm run build
npm run preview
```

## Configure before publishing

1. Update the contact email in `src/App.jsx` (`mailto:your.email@example.com`).
2. Update the social links in the footer in `src/App.jsx` with your actual profiles.
3. Add your resume as `public/resume.pdf`. The current project intentionally does not invent a resume or personal career history. Add a Resume button/link in the hero after placing your file, for example:
   ```jsx
   <a className="btn btn-ghost" href="/resume.pdf" download>Download resume</a>
   ```
4. Replace the sample experience/project/publication descriptions with verified details.
5. Add real PDFs to the notes library using the admin interface or edit `src/data/content.js`.

## Admin dashboard limitation — important

The admin dashboard is a **browser-local demo**, not a secure production CMS. Its default password is `change-this-password`. You can set `VITE_ADMIN_PASSWORD` in a local `.env` file or Vercel Environment Variables to change the client-side gate, but any `VITE_` value is bundled into public browser code and is **not secret**. Uploaded resources are stored in that browser's localStorage, are not shared with visitors or other devices, and can be cleared by browser storage cleanup. The 2 MB upload cap is intended to reduce local storage quota issues.

For real public uploads and a secure admin login, connect Supabase (Auth + Storage + database) or another backend, configure server-side access policies, and migrate the note metadata out of localStorage. Do not upload confidential previous-employer documents or materials without explicit permission.

## Deploy to GitHub + Vercel

1. Create a new empty GitHub repository, e.g. `rapolu-satheesh-portfolio`.
2. In this project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/rapolu-satheesh-portfolio.git
   git push -u origin main
   ```
3. Sign in to Vercel with GitHub and choose **Add New → Project**.
4. Import `rapolu-satheesh-portfolio`.
5. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`. Install command: `npm install`.
6. Click **Deploy**. Vercel will provide a `.vercel.app` URL.
7. Later pushes to the connected GitHub branch trigger automatic deployments.

## Project structure

```text
rapolu-portfolio/
├── public/
│   └── notes/
├── src/
│   ├── data/content.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```
