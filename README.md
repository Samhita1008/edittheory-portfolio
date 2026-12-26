# Edit Theory Portfolio

Source for [edittheory-portfolio.vercel.app](https://edittheory-portfolio.vercel.app/), the case-study site for **Edit Theory**, an AI automation practice for service businesses.

## What's here

A walkthrough of the agents built in [edit-theory-agents](https://github.com/Samhita1008/edit-theory-agents) and the standalone [Concierge](https://github.com/Samhita1008/edit-theory-concierge) product. Each is written up as a case study rather than a project list: what the problem was, what got built, and what broke along the way.

## How the site is organised

- **Demos.** One workflow per business type, each with a status label and a video where one is ready.
- **Projects.** Larger independent builds.
- **Pilot and FAQ.** What a first engagement covers, including ownership, data and failure handling.
- **Respects reduced motion.** Animations switch off for people who ask their system for it.

## Palette

| Name | Hex | Use |
|---|---|---|
| Bordo | `#6C151E` | Headings, buttons |
| Green | `#0F3D3A` | Accents |
| Cream | `#F5DABF` | Page background |

Type: Anton for the wordmark, Archivo and Newsreader for headings, Hanken Grotesk for body text. All fonts are bundled, nothing loads from a CDN.

## Run it locally

```bash
npm install
npm run dev
```

## Related

- [edit-theory-agents](https://github.com/Samhita1008/edit-theory-agents): the automation agents this site documents
- [edit-theory-concierge](https://github.com/Samhita1008/edit-theory-concierge): the flagship full-stack product
- [websites-portfolio](https://github.com/Samhita1008/websites-portfolio): concept sites for local brands
