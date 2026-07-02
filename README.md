# Aayush Adhikari — Portfolio

A hand-crafted Next.js portfolio site with a warm, watercolor / editorial aesthetic. Built with the App Router (Next 14), Tailwind CSS, and inline SVG illustrations of Aayush drawn from scratch — no external image files.

## Design direction

- **Palette** — warm cream paper, deep espresso ink, terracotta rust accent, occasional moss and clay.
- **Typography** — Fraunces (display serif with italics), Inter (body), Caveat (handwritten notes).
- **Texture** — a subtle paper grain overlay, watercolor filters on portraits, and hand-drawn accents (feathers, coffee cups, stars).
- **Layout** — inspired by editorial cafe / bakery sites (Poppy & Rye / Moki mood), applied to a research-heavy CV.

## Sections

1. **Hero** — big serif intro with the sunglasses portrait and headline stats.
2. **Ticker** — marquee of small facts under the hero.
3. **Research** — the star section, laid out like a three-column menu (Peer-Reviewed / Under Review / Individual Works), each entry with a preview slot for future public links.
4. **Experience** — dark torn-edge band, three roles.
5. **Projects** — grid of three built-end-to-end projects.
6. **Skills** — five-column editorial ledger of tools and craft.
7. **Education** — graduation portrait + degrees + full achievements / certificates list.
8. **Contact** — arms-open portrait + menu of channels + resume slot.
9. **Footer** — quiet sign-off.

## Preview slots

Every entry that will eventually get a public link (papers, projects, resume) has a small dashed-frame placeholder card. Replace the `href="#"` on those `<a>` tags with the real link when it goes live.

## Running locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Build for production

```bash
npm run build
npm start
```

## File map

```
app/
  layout.js         Root layout, imports Google fonts
  page.js           Composes all sections
  globals.css       Paper grain, wavy underlines, torn edges, marquee
components/
  Nav.js            Sticky top nav with mobile drawer
  Ticker.js         Marquee strip
  Hero.js
  Research.js       ← start-here section
  Experience.js     Dark band
  Projects.js
  Skills.js
  Education.js      Includes graduation portrait
  Contact.js        Includes arms-open portrait
  Footer.js
  portraits/
    PortraitSuit.js  Watercolor SVG — hero
    PortraitGrad.js  Watercolor SVG — education
    PortraitArms.js  Watercolor SVG — contact
  decorations/
    Doodles.js       Small hand-drawn accents
```

## Editing the content

All CV data (papers, roles, projects, skills, certs) lives inline in the section components as small JS arrays at the top of each file. Edit those arrays to change copy.

## Notes on the portraits

The three SVG portraits are drawn with layered filled paths + SVG turbulence filters for a watercolor wobble and paper grain. They're intentionally stylized (not photoreal) so they read as illustration rather than uncanny render. Feel free to swap the halo colours in the `<radialGradient>` blocks to shift the mood.
