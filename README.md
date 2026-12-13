# Dzulkifli Portfolio

Personal portfolio for Dzulkifli, built with React and Vite. The visual direction is a dark developer workspace with muted blue and gold accents, focused on the thinking behind each project rather than a gallery of screenshots.

## Run locally

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run lint
npm run build
```

## Update the content

Edit `src/data/portfolio.js` to replace the profile, contact links, skill groups, timeline, and project case studies. Project links currently use `#` intentionally because the real repository and demo URLs have not been supplied. Replace them before publishing.

The LinkedIn URL is already configured. Replace the GitHub URL, email address, and `public/resume/dzulkifli-cv.pdf` with the final details and CV.

## Contact form

The current form provides local validation and a truthful connected-state message. To send messages in production, connect EmailJS (or a server endpoint) and store its public configuration in environment variables rather than committing credentials:

```env
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

## Deploy

Run `npm run build`, then deploy the generated `dist` directory to a static host such as Vercel, Netlify, or GitHub Pages.
