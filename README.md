# SIMS College of Pharmacy

Website for SIMS College of Pharmacy, Guntur. Built with Next.js, React and plain CSS. It is a separate project: nothing here changes the other SIMS college websites.

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. Vercel needs no special settings.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, email, address, menu | `src/data/site.ts` |
| Courses, seats, eligibility, subjects | `src/data/courses.ts` |
| Machines, careers, recruiters, news, approvals | `src/data/college.ts` |
| Photo captions | `src/data/photo-catalog.json` |
| Colours, fonts and text sizes | top of `src/styles/base.css` |
| Tablet press, pills, hexagons | `TabletPress.tsx`, `Medicine.tsx`, `Honeycomb.tsx` in `src/components` |

## Photos

Site photos were copied from the college's own photo folder. The originals are not stored here. To add one, list it in `photo-catalog.json` and run `npm run photos -- /path/to/originals`.

## Enquiry forms

Forms check every field. To deliver them by email, set the values from `.env.example` in Vercel (Settings, Environment Variables). Until then the visitor is told plainly that nothing was sent, and is offered a ready-written email instead.

## Checks

```bash
npm run typecheck
```

```bash
npm run test:site -- http://localhost:3000
```
