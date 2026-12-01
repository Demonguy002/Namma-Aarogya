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
- India state list, Karnataka district list, starter Shivamogga locality list
- Patient records, optional profile photo, vital signs and simple rule-based health notes
- Browser localStorage persistence

## Important
This is a frontend prototype. Records are stored only in the same browser profile on the same device; there is no account, cloud sync, encryption or backup. Do not use real patient data until suitable consent, authentication, access control, encryption, backup and privacy/legal review are implemented. Health notes are not diagnosis or treatment advice. Locality names/coordinates are starter data and should be verified before operational use.
