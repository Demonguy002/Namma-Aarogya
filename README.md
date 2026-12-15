# Namma Aarogya — ನಮ್ಮ ಆರೋಗ್ಯ (Vite)

## Run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
Import this GitHub repository into Vercel. Vercel detects Vite automatically:
- Build command: `npm run build`
- Output directory: `dist`

## Included
- Animated glassmorphism UI with Bright, Dark and Ocean themes
- English / Kannada + English language selector
- Interactive Leaflet / OpenStreetMap map
- State / Union Territory dropdown covering all 28 states and 8 Union Territories, alongside clickable state cards
- District dropdown populated for every state/UT from the Open Admin Data India administrative divisions API (CC BY 4.0), with a 30-day local cache
- Shivamogga locality dropdown; for other districts, enter a village, town, ward or locality manually
- Patient records, optional profile photo, vital signs and simple rule-based health notes
- Browser localStorage persistence

## Important
This is a frontend prototype. Records are stored only in the same browser profile on the same device; there is no account, cloud sync, encryption or backup. Do not use real patient data until suitable consent, authentication, access control, encryption, backup and privacy/legal review are implemented. Health notes are not diagnosis or treatment advice. District directory is fetched from Open Admin Data and requires an internet connection on first load; the last successful directory is cached in the browser. Shivamogga locality names/coordinates are starter data and should be verified before operational use.
