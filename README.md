# Treact — React Landing Page

A responsive landing page for a React template marketplace, rebuilt in **React** with **Vite**. It started as a plain HTML, CSS and JavaScript page in my [portfolio](https://jcarrzc1987-collab.github.io/jose-e-portfolio/), and I rebuilt it as reusable React components.

**Live site:** https://jcarrzc1987-collab.github.io/treact-react/

![Treact landing page](screenshot.png)

## Features

- **Pricing toggle:** switch between monthly and yearly billing; prices and yearly savings are calculated from one data file
- **Sign-up form** with email validation and accessible status messages
- **Mobile menu** that opens and closes with state, and closes when a link is tapped or Escape is pressed
- **Unit tests** for the pricing math with Vitest, run automatically before every deploy
- **Responsive layout** for phones, tablets and desktops
- **Hand-drawn SVG illustrations** defined once and reused across the page

## React concepts used

| Concept | Where |
| --- | --- |
| Components and props | `Heading`, `PlanCard`, `Icon`, `Logo` |
| `useState` | `Header` (menu), `SignupForm` (email and status), `Pricing` (billing period) |
| `useEffect` with cleanup | `Header` listens for the Escape key only while the menu is open |
| Controlled inputs | `SignupForm` |
| Rendering lists with `map` and `key` | features, steps, values, plans and nav links from `data.js` |
| Conditional rendering and classes | open menu, form messages, yearly savings |
| Separating data and logic from UI | content in `src/data.js`, pricing math in `src/pricing.js` |

## Project structure

```
src/
  main.jsx            entry point
  App.jsx             page layout
  data.js             page content: features, steps, values, plans
  pricing.js          pricing math (tested)
  index.css           styles
  components/
    Header.jsx        logo, nav and mobile menu
    SignupForm.jsx    email form with validation
    Sections.jsx      Hero, Features, Quality, Steps, Values
    Pricing.jsx       plans and the billing toggle
    Footer.jsx
    Icon.jsx          line icons
    Logo.jsx
    SvgDefs.jsx       shared SVG illustrations
tests/
  pricing.test.js     Vitest tests for the pricing math
```

## Run it locally

```bash
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

`npm test` runs the tests. `npm run build` creates a production build in `dist/`.

Every push to `main` runs the tests, builds the site and deploys it to GitHub Pages with GitHub Actions.

## Built with

React 19 · Vite · Vitest · CSS · GitHub Actions · GitHub Pages

## Author

Jose Carrasco · [Portfolio](https://jcarrzc1987-collab.github.io/jose-e-portfolio/) · [GitHub](https://github.com/jcarrzc1987-collab)
