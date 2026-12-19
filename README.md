# Usama Iqbal | Developer portfolio

A frontend-only React and TypeScript site built with Vite. Fonts, portfolio artwork, and the downloadable CV are served locally. The contact form validates entries in the browser and opens a prefilled email draft. Visitors can send it from their email app or copy the draft. The site has no submission endpoint and stores no messages.

## Local development

```sh
npm ci
npm run dev
```

## Quality checks and preview

```sh
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run preview
```

## Content

- [Profile and technologies](src/profile.ts) supplies contact links, the core stack, and technical skills.
- [Featured projects](src/projects.ts) keeps all seven CV entries. Five are visible. Remove `hidden: true` on Holivo Travel or Deltabook to restore them. Desktop shows up to six cards, smaller screens show four or two, with arrows for additional projects.
- [About](src/components/About.tsx) holds the biography, AI tools, and an illustrative prompt. [Background](src/components/Background.tsx) holds the technical skills, experience, and services.
- [The CV](public/Usama_Iqbal_CV.pdf) and contact details are public when deployed.

## Artwork

The SchoolDesk, KillSwitch, and Startwise cards use captures of their public sites. Flexy, Holivo Travel, Deltabook, and Airbnb Clone use illustrative covers. The built-in image generation tool produced the [laptop background](src/assets/laptop.webp) from the supplied portfolio reference and the [four project covers](src/assets/projects/brands.webp) as a contact sheet. The assets were compressed to WebP.

<details>
<summary>Hero prompt</summary>

```text
Use case: precise-object-edit
Input: the portfolio screenshot. Reconstruct ONLY the background photo behind the top hero section. Produce one very wide 1.94:1 landscape photograph. Remove ALL navigation and website text. Preserve the position and exact appearance of the laptop, pedestal and elegant golden curved light trails in the first section (top 17% of reference). Fill the removed text area with the same dark navy as the background. No website mockup, no borders, no UI.
A beautiful premium studio product shot full bleed. LEFT 45 percent blank very deep nearly-black navy (#091525) background with slight smoky blue light, dark soft fabric texture. Top 20 percent also empty matching dark navy. On the RIGHT ONLY an open thin sleek silver laptop with realistic keyboard seen from a slightly low three-quarter front left angle, screen leaned slightly back. It rests on an imposing rough-hewn dark navy basalt rock rectangular plinth extending down off the bottom of the frame. Laptop lid top edge from (67% x,35% y) to (92% x,31% y), keyboard deck front-left tip at (52% x,78% y), front-right tip at (79% x,84% y), rock from x=51 to 95%, rock cropped by bottom canvas edge. Laptop entirely visible, subtle sharp silver edge highlights. On the glossy dark navy screen is a single perfectly rendered large warm champagne-gold coding glyph "</>" centered, straight thin elegant strokes, just like the reference. Tiny warm point of reflected light on the right of the display.
The background has the SAME tasteful, flowing upward, overlapping dark navy satin wave shapes with two incredibly thin light gold curves skimming their edges, one arcing from bottom middle behind the laptop and one sweeping upward to the right. Beautiful soft warm highlights and atmospheric light glow behind the laptop and a small golden flare on a light trail on the right. Keep the background behind left side very dark midnight navy, calm, even, plain and empty.
NO logo, no navigation, no type, no text except the single code symbol on screen, no people, no foreground distractions. No white margins. Exclude ALL of the rest of the page. Deliver only this wide high resolution landscape background asset.
```

</details>

<details>
<summary>Project artwork prompt</summary>

```text
Use case: logo-brand. A precise graphic design contact sheet with four LANDSCAPE brand cover banners, two above two below, a flush 2 × 2 grid of equal rectangles. Overall image aspect ratio 2:1, double wide horizontal. NO frames, NO margins or whitespace, no rounded outer corners, each panel meets at the exact horizontal and vertical halfway points.
These are visual titles for four sophisticated digital products on a developer portfolio. Organic, very high-end design with careful original typography, tactile textures, graceful soft studio lighting. The brand names are the ONLY text.
TOP LEFT quadrant: "Flexy" exactly. Centered extremely bold italic slightly condensed modern wordmark in deep emerald black on luminous mint green pastel background, three cute small tilted 3D square application badges floating to lower left and upper left and lower right of the wordmark, subtle drop shadows, white rubber square badges with green icon of a delivery truck, parcel and shopping bag. Fun yet polished.
TOP RIGHT quadrant: "Holivo" exactly. Inky navy blue rounded geometric sans wordmark with a small flying airplane mark, on a sky gradient from turquoise to pale aqua. A delicate white flight trail gracefully flowing through the sky, a jewel-blue sea and sunny island peeking through soft white cumulus clouds in the bottom corners. Very airy and chic travel branding.
BOTTOM LEFT quadrant: "Deltabook" exactly in centered warm white modern geometric medium font with a tiny open book symbol just before the word. Stunning deep royal violet background with precise thin wavy magenta contour lines sweeping from the corners across the bottom, very subtle central glow. Very elegant.
BOTTOM RIGHT quadrant: "Airbnb Clone" exactly in centered deep coral type with a small matching simple outline house icon, pale cream background with warm coral contours of little houses or villas and palm trees in low relief around the bottom of the composition.
No other text, no site layout, no additional marks. Large crisp central typography with lots of breathing room. Four individual distinct cover banners perfectly side by side.
```

</details>
