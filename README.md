# Pro Kickboxing Home Training PWA

A production-ready progressive web application for professional kickboxing home training built with React 18, Vite, Tailwind CSS, Zustand, React Router, Framer Motion, and Recharts.

## Why this is not a plain HTML app

This project is built with TypeScript, React, and Vite. It cannot be opened directly from `index.html` using `file://` because the browser cannot execute `.tsx` source files directly.

## Local development

1. Install dependencies:

```bash
npm install
```

2. Start the Vite development server:

```bash
npm run dev
```

3. Open the local URL shown in the terminal, for example:

```bash
http://localhost:4173
```

## Build for production

```bash
npm run build
```

## Preview the production build locally

```bash
npm run preview
```

## Recommended deployment targets

- GitHub Pages
- Vercel
- Netlify
- Any static hosting provider

## Notes

- Do not open `index.html` directly from the filesystem.
- Use the Vite dev server or the built `dist/` output.
- The app includes full PWA support, offline caching, install prompt, and manifest metadata.

## Basic commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Troubleshooting

- If the screen is white and the browser console reports a MIME type error for `main.tsx`, you are likely opening the file directly in the browser instead of using Vite.
- Make sure to run the project through Vite or serve the `dist/` folder after building.
