# Medical Practice Website Starter

A clean, responsive single-page medical practice website built with React + Vite. No backend, database, appointment forms, or analytics. The **Schedule Appointment** buttons open an external booking provider in a new tab.

## Requirements

Node.js 20.19+ or 22.12+ (Vite 7) and npm.

## Run locally

```bash
npm install
npm run dev
```

Open the localhost URL displayed in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production-ready static files will be created in `dist/`.

## Customize before launch

1. Open **`src/siteConfig.js`**. Replace `Your Practice Name` and all other placeholder copy with office-approved information.
2. **MOST IMPORTANT:** replace `appointmentUrl: 'https://example.com'` with the actual office-approved scheduling link. All appointment buttons use this single setting.
3. Confirm the *exact services* with the practice. The service card examples are only generic placeholders; do not publish services the office does not offer.
4. Replace address, telephone, and hours. For a clickable phone link, set `phoneHref` to an E.164 phone number (example: `+15205550123`). For a directions link, set `mapsUrl`.
5. Replace `public/clinic-hero.svg` and `public/clinic-interior.svg` with authorized images of the actual practice. Change `heroImage` and `aboutImage` in `siteConfig.js` to their paths (for example, `/office-reception.jpg`). The included SVGs are original illustrations, **not photos of a real practice**.
6. Update `index.html`'s `<title>` and meta description to reflect the verified name, location, and services. Replace the generic `public/favicon.svg` with an approved brand logo if available.
7. Verify all content with the practice. Check desktop/mobile, navigation, appointment link, contact details, and external website behavior before launch.
8. Consider adding accessibility, privacy-policy, and any other legally required content following the practice's legal review.

## Deploy with Cloudflare Pages

1. Push the project to a GitHub repository under an account the practice ultimately controls.
2. In Cloudflare, create a **Pages** project that connects to the repository.
3. Set framework preset to **React (Vite)**, build command to **`npm run build`**, and output directory to **`dist`**.
4. Deploy. A `*.pages.dev` preview URL is provided.
5. Once approved, register/connect the practice's domain through Cloudflare Pages **Custom domains**.
6. Later changes pushed to the production branch are redeployed automatically.

Official build settings: https://developers.cloudflare.com/pages/configuration/build-configuration/

## Patient privacy note

This template intentionally has no patient data collection. Keep scheduling and patient information on the office's existing approved scheduling service. Before production, have the practice review any analytics, third-party embeds, forms, content, or privacy requirements. Do not add unreviewed tracking scripts or patient intake forms.

## Project structure

```
public/
  _headers
  clinic-hero.svg          # original placeholder illustration
  clinic-interior.svg      # original placeholder illustration
  favicon.svg
  robots.txt
src/
  App.jsx                  # sections, menu, appointment links
  main.jsx                 # React entrypoint
  siteConfig.js            # EDIT OFFICE DETAILS HERE
  styles.css               # layout and responsive design
index.html
package.json
vite.config.js
```
