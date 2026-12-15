# Namma Aarogya — Community Health Portal

A responsive, guided community health-record prototype built with Vite, vanilla JavaScript, CSS, and Leaflet.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Guided workflow

1. Welcome / introduction
2. Select one of India's 28 states or 8 Union Territories
3. Select a district, then choose a suggested town / village / locality
4. If the required place is not listed, type it manually
5. Open the selected locality's patient records and add a patient

The workflow and patient-record features are preserved. The interface uses a navy, royal-blue, purple, aqua and white civic-service palette inspired by the supplied reference template. The original Namma Aarogya logo includes a stylised N and a medical plus sign.

## Location suggestions

- District lists are loaded from the Open Admin Data district directory and cached in the browser after a successful load. Karnataka's 31-district list is bundled as a fallback.
- Town / village suggestions are bundled locally for many districts across the states and Union Territories. They appear immediately without waiting for a village API.
- These are curated starter suggestions, not a complete or authoritative village register. Districts without bundled suggestions still allow manual entry. Names, spellings and district boundaries should be verified before operational use.
- For official administrative records, verify against the Government of India's Local Government Directory (LGD): https://lgdirectory.gov.in/ and the Open Government Data LGD catalogue: https://data.gov.in/catalog/local-government-directory-lgd.

## Patient data and privacy

Patient records are stored in browser local storage on the current device. This is a prototype only. Do not use it for real sensitive patient data until secure authentication, role-based access, encryption, consent handling, secure server-side storage, backups, audit logging and applicable legal review are implemented. The app's summaries are not medical diagnoses.

## Main project files

- `index.html` — application shell
- `src/app.js` — location selection, patient records, translations and workflow
- `src/styles.css` — responsive civic-portal styling
- `public/namma-aarogya-logo.svg` — original Namma Aarogya logo
- `public/ram-mandir-ayodhya.webp` — supplied Ayodhya Ram Mandir image
