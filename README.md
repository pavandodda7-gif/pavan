# Our Little World ❤️

A responsive, static family keepsake website built with HTML, CSS, and vanilla JavaScript. It is designed for GitHub Pages and requires no build step, paid APIs, or third-party runtime libraries.

## Project structure

```text
.
├── index.html
├── assets/
│   ├── css/styles.css
│   └── js/
│       ├── app.js
│       └── data.js
├── [existing family photos at repository root]
└── birthday_song.html.mp3
```

The site reuses the photographs and audio already in the repository so the original files do not need to be duplicated. The photo cards, member profiles, gallery, letters, and timeline are rendered from `assets/js/data.js`.

## Personalize it

1. Open `assets/js/data.js` and replace the sample relationship labels (`Mom`, `Dad`, `Sister`) with your family members' real names and relationships.
2. Edit the messages and letters in each `members` entry.
3. Add real dates and captions to the `photos` list and replace the example timeline entries with your own moments.
4. Add or replace local images in the repository and update the matching `image` paths in `data.js`. Keep file names URL-safe where possible.
5. The occasion button currently opens an email draft to `YOUR_EMAIL@example.com`; replace that placeholder with your email, or link it to a custom celebration page.
6. Background music is opt-in. The existing `birthday_song.html.mp3` is loaded only after the visitor presses **Play music**.

## Run and publish

Open `index.html` locally, or enable GitHub Pages for the repository from **Settings → Pages** and publish from the `main` branch, root folder. The site uses relative asset paths and works in a project subpath.

## Accessibility and performance

- Semantic landmarks, skip link, visible focus states, and accessible names for interactive controls.
- Native dialogs for photo, profile, and letter reading experiences; keyboard Escape is supported by the browser.
- Photos below the hero use lazy loading; audio uses `preload="none"`; music never starts without user action.
- Reduced-motion preferences are respected, and the menu, gallery filters, and surprise control work without a framework.
- Photo dates and timeline labels are intentionally gentle placeholders—replace them with real dates rather than publishing dates you do not know.
