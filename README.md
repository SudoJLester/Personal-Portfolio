# JL.dev: Lester Jimeno's personal profile (MOBPROG IT252)

React + Vite rebuild of the LockedIn HTML portfolio. Branch: `_customize_my_website`.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

Routes: `/` profile and skills, `/gallery` picture gallery, `/guestbook` survey form. Unknown paths redirect to `/`. `vercel.json` rewrites deep links to `index.html` so refreshing `/gallery` on Vercel does not 404.

## Personal research features

1. Theme persistence: `useReducer` in `src/context/ThemeContext.jsx` stores the choice in `localStorage`, sets `data-theme` on `<html>`, and syncs other open tabs through the `storage` event. An inline script in `index.html` applies it before React loads to avoid a flash.
2. Accessible Portal modal: `src/components/Modal.jsx` renders into `#modal-root`, closes on Escape or backdrop click, locks body scroll, and returns focus to the button that opened it.

## Checklist map

| # | Item | Where |
|---|------|-------|
| 1-2 | `let`/`const`, arrow functions | all modules |
| 3 | Class component | `components/LegacyBadge.jsx` |
| 4 | `.map()` lists with keys | `pages/Home.jsx`, `pages/Gallery.jsx` |
| 5 | Destructuring | `components/ProjectCard.jsx`, `pages/Guestbook.jsx` |
| 6 | ES modules | all of `src/` |
| 7 | Ternary | `components/Header.jsx`, `components/ProjectCard.jsx` |
| 8 | Spread | `hoc/withLogger.jsx`, `pages/Guestbook.jsx`, `data/portfolioData.js` |
| 9 | JSX expressions and attributes | all components |
| 10 | `if` before JSX return | `SkillList` in `Home.jsx`, `GallerySection` in `Gallery.jsx` |
| 11 | Props and `children` | `context/ThemeContext.jsx`, `components/Modal.jsx` |
| 12 | Events and conditional rendering | filters, theme toggle, mobile menu, modal, form errors |
| 13 | Picture gallery | `pages/Gallery.jsx` |
| 14 | Form (text, textarea, select, radio, checkbox) | `pages/Guestbook.jsx` |
| 15 | Portal | `components/Modal.jsx` |
| 16 | `lazy` + `Suspense` | `App.jsx` |
| 17 | React Router | `App.jsx`, `components/Header.jsx` |
| 18 | `useTransition` | `pages/Home.jsx`, `pages/Gallery.jsx` |
| 19 | `forwardRef` | `FormInput` in `pages/Guestbook.jsx` |
| 20 | HOC | `hoc/withLogger.jsx` wraps every page |
| 21 | CSS and media queries | `styles/global.css`, `components/Header.module.css` |
| 22 | Sass | `styles/variables.scss` |
| 23 | CSS Modules | `components/Header.module.css` |
| 24 | CSS-in-JS | `components/ProjectCard.jsx` |
| 25-31 | `useState`, `useEffect`, `useContext`, `useRef`, `useReducer`, `useCallback`, `useMemo` | `Guestbook.jsx`, `App.jsx`, `Header.jsx`, `Modal.jsx`, `ThemeContext.jsx`, `Home.jsx`, `Gallery.jsx` |

## Credits

Fonts: Montserrat and Nunito from Google Fonts. Album covers load from Genius, Wikipedia, and Spotify's CDN, with a local fallback image if a link breaks. All other images are local SVG placeholders in `public/images/`.
