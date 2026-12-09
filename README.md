# Natural Mystic website

Homepage for Natural Mystic, street corn and natural drinks on the Simpson Bay strip, in front of Captain Rib Shack, Sint Maarten.

## Folder layout

```
index.html                 the homepage (markup only, styled with Tailwind classes)
404.html                   "coming soon" page GitHub Pages shows for pages not built yet
assets/
  css/tailwind.css         built from src/styles/tailwind.css (don't edit by hand)
  css/components.css       built from src/styles/*.scss (don't edit by hand)
  js/main.js               nav shrink, banner loop, scroll reveals, hero video speed
  img/                     logo and menu cutouts (WebP with transparent backgrounds)
  video/hero-grill.mp4     hero video (swap this file for the landscape shoot)
  fonts/                   Barlow Condensed 400/600 and Lilita One, self-hosted
src/styles/
  tailwind.css             brand colors, fonts and breakpoints (@theme)
  components.scss          imports the partials below
  _tokens.scss             same brand values for SCSS
  _nav.scss                sticky nav that shrinks on scroll
  _hero.scss               hero height, vignette and color grade
  _banner.scss             scrolling banner
  _menu.scss               "the menu" underline, product cutouts, hover wobble
  _waves.scss              wavy edges of the playlist section
  _footer.scss             footer logo roll-in and spin
```

Most styling is Tailwind classes in the HTML. SCSS is only for things that are clearer in one place: animations, the shrinking nav, and pseudo-elements.

## Editing

You need Node 18 or newer.

```
npm install      # once
npm run dev      # rebuilds the CSS every time you save
npm run build    # one-off build before you commit
```

Always run `npm run build` before pushing, because GitHub Pages serves the built files in `assets/css`.

## Brand rules (agreed)

- Colors: oat `#F3EDDB`, deep green `#315B43`, hibiscus `#963B49`, corn gold `#EFC34A`, charcoal `#292923`.
- Lilita One only for titles and headings. Barlow Condensed for everything else.
- Text must meet 4.5:1 contrast. Never put gold text on hibiscus.

## Before launch

- Delete the `robots` noindex tag in `index.html` and `404.html`.
- Swap in the landscape hero video, then set the playback speed in `assets/js/main.js` to 1.
- Replace the placeholder potato and bread photos after the photo shoot.
- Replace the stand-in player with the Spotify embed (add `&theme=0` to the embed link for the dark look).
- Build `menu.html`, `our-story.html` and `find-us.html` (the links already point to them).
