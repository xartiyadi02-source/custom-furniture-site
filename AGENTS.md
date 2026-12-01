# T&K Furniture — custom furniture landing page

## Architecture

Single marketing page in Czech (default), English and Russian using React 19, TypeScript and TanStack Start. `src/routes/index.tsx` renders the landing page, gallery and lightbox, telephone CTA component and consent UI. `src/routes/__root.tsx` applies the default document language and metadata. `src/styles.css` defines the responsive cream / walnut visual system. `src/data/content.ts` is the source of visitor-facing copy, contacts, pricing and image metadata. `src/lib/analytics.ts` handles opt-in Google measurement. `public/images/hero/kitchen-visualization.png` is a generated editorial illustration and is explicitly labeled as such; never present it as actual work.

## Conventions

Keep copy in sync across all three languages, prices in Czech crowns, and all telephone links set to `tel:+420705912899`. Use the shared Call component or call trackPhoneClick with a descriptive placement for any new telephone CTA. Browser APIs belong in effects or event handlers. Keep accessible labels, focus indicators, reduced-motion handling and mobile sticky calling support. Use local photo assets served through Netlify Image CDN. Replace the placeholder paths and localized alt text in the content file when the owner supplies photos.

Only 9 900 Kč per wardrobe section is confirmed. Do not invent project prices or starting prices for kitchens, tables or other furniture. Do not add unsupported testimonials, guarantees, locations or delivery commitments.

## Analytics

Google Ads and GA4 public identifiers are deliberately empty until the owner provides them. Consent is stored in localStorage as a visitor preference, not business data. Google tags load only after acceptance; declining disables storage and event dispatch. Phone clicks measure intent, not completed calls. Do not claim Google Ads reporting is active until identifiers are supplied and verified. See README.md for configuration and avoiding duplicate conversions.

## Deployment

Netlify builds using Vite and publishes dist/client. Keep the existing adapter in vite.config.ts. No forms, database, authentication, payment or backend endpoint is needed for this phone-based site. Do not manually modify the generated route tree. The deployment pipeline performs build validation.
