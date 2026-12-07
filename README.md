# Digital Cadastre · Cameroon

A 14-slide classroom pitch for ECE École d’Ingénieurs, Digital Transformation and Business Models, Option B. It proposes a public land-record verification pilot in Soa for existing titled parcels.

## Run and present
Use Node.js 24 or later.

```sh
npm ci
npm run dev
```

Navigate with the arrows, Space, Page Up, Page Down, Home, End, or a swipe. Use the fullscreen button for projection. The second slide includes a replay of the original map flyover on larger screens. Press **O** or **G** for the overview, **P** for a synchronized presenter window, and **N** for rehearsal notes. Append `?presenter` to open presenter mode directly. The allocated slide times total 14:35.

Ctrl+P prints the 14 slides in landscape. Open `?print=notes` and print for a notes page after each slide. The Downloads menu serves both PDFs and the PowerPoint, with full-slide images and embedded notes.

## Regenerate exports

```sh
npx playwright install chromium
npm run export
npm run build
```

Use `npm run export:pdf` or `npm run export:pptx` to regenerate one format. Vite builds the static site to `dist/`. Production is served by Vercel.

## Data and references

Slide timing, sources, survey figures, pilot scenarios, and the Group 5 roster are in [src/data.ts](src/data.ts). The presentation shows the sources for each claim and includes full references in the notes. The street base is simplified from [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the ODbL, via the OpenFreeMap/OpenMapTiles data used by the earlier deck. The parcel outlines are fictional. Country silhouettes use [Natural Earth](https://www.naturalearthdata.com/).

- Tanzania. USAID, [*Case Study: The Evolution of MAST*](https://www.land-links.org/wp-content/uploads/2022/07/Case-Study-Evolution-of-MAST-July-2022.pdf#page=9), July 2022, p. 7. The cost comparison is for production of a customary occupancy certificate.
- Rwanda. Ministry of Environment, [Land Tenure Regularisation Programme closure remarks](https://www.environment.gov.rw/news-detail/remarks-by-minister-biruta-at-land-tenure-regularisation-programme-closure-workshop-1).
- India. Government of Karnataka, [Bhoomi project summary](https://bagalkot.nic.in/en/bhoomi/).

The team still needs to confirm the roster transcription and speaker assignments, the lecturer’s acceptance of the web format, the proposed technology choices, the procurement and pricing assumptions, and the cost inputs for pilot evaluation.
