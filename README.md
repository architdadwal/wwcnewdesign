# Wild Water Creek — Adventa-inspired redesign

A responsive React + Vite website for Wild Water Creek, using the client's supplied website content and existing Wild Water Creek photography. The visual direction follows the supplied Adventa screen recording, with a custom Wild Water Creek colour system and the client-provided logo: deep teal navigation, oversized photographic hero, handwritten-style section labels, bold typography, pale neutral sections, large image cards, split feature layouts, map-inspired destination section, enquiry form and dark photographic footer.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Pages

- `/` — Home / overview
- `/about` — About Wild Water Creek
- `/camps` — Both camp locations
- `/camps/bhikiyasain` — Bhikiyasain camp detail
- `/camps/pancheshwar` — Pancheshwar camp detail
- `/activities` — Golden Mahseer angling, Goonch expeditions, trekking and birding
- `/journal` — Journal landing page linking to the existing Blogger archive
- `/faq` — Source-wording FAQs and booking notes, retaining the supplied questions and answers verbatim
- `/contact` — Camp map links, contact information and WhatsApp enquiry form

## Contact and enquiry

The enquiry form opens WhatsApp with the submitted details. It does not collect payments or create a confirmed booking. Contact details and WhatsApp number are based on the supplied client document:

- WhatsApp / phone: +91 97115 30411
- Email: wild@wildwatercreek.com

## Content notes

- FAQ questions and answers and the booking notes are transcribed from the supplied `website content.docx` without paraphrasing. The editorial instructions in parentheses (such as “embed links to contact page”) are implemented as links rather than displayed as guest-facing copy.
- Camp locations and map links, accommodation details, meal information, seasons and activity descriptions are based on the supplied `website content.docx`.
- The supplied Wild Water Creek logo is used in the header and footer. The homepage includes a manually controlled hero slider, location cards and the experiences page has working category filters.
- No rates, offers, awards, staff names, review scores or availability claims have been invented.
- Existing blog posts are not migrated into this build; the Journal page links to https://campwildwatercreekstories.blogspot.com/ as requested in the content document.
- The Videos / social link points to https://instagram.com/wildwatercreek/links as supplied.
- The video panel is a visual link to the client's video/social page; it is not a locally embedded video player.
- A few general nature photographs for trekking / birding use remote Unsplash image URLs; Wild Water Creek's camp and fishing photos are bundled locally under `public/images`.
- External fonts and a small number of remote images require an internet connection.

## Before launch

1. Confirm the client-approved wording and current contact details.
2. Confirm the map pins and directions for both camps.
3. Confirm whether the existing Blogger articles should be migrated and whether the client can provide an export or source content.
4. Confirm activity availability, permits, fishing regulations, seasonal conditions and current pricing directly with the operator.
5. Run `npm install` and `npm run build` in an environment with package-registry access. Dependency installation timed out in the generation environment, so a production build could not be verified here.
