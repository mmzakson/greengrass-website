# GreenGrass Travels & Tours — React site

React 18 + Vite + React Router + Tailwind CSS 3, converted from the five static HTML pages
(`index`, `about`, `services`, `hajj-and-umrah-packages` → `/packages`, `destinations`).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview
```

## Structure

```
src/
  App.jsx                 routes: / /about /services /packages /destinations
  routes.js               nav items, route map for <SiteLink>, logo URL
  components/
    Layout.jsx            Header + <main> + Footer (shared by every page)
    Header.jsx            top bar + nav, active link via useLocation
    Footer.jsx
    SiteLink.jsx          <SiteLink to="about-us"> -> router <Link>; unmapped keys render "#"
    ScrollManager.jsx     scroll to top on navigation / to #hash (e.g. /packages#quick-enquiry)
  hooks/usePageTitle.js
  pages/                  one file per page, composed of sections
  sections/<page>/*.jsx   one component per page section (Hero, FaqPreview, ...)
tailwind.config.js        same design tokens as the original inline Tailwind config
```

## Interactive behaviour (previously inline scripts)

- FAQ accordions (Home, Packages): `openFaq` state inside `FaqPreview`
- Package category filter (Packages): `category` state lives in `pages/Packages.jsx`,
  passed to `PackageCatalog` and `RamadanUmrahPackages`
- Enquiry form (Packages → `QuickEnquiry`): shows the success banner on submit.
  It does **not** send the data anywhere yet — wire `handleSubmit` to your backend/email service.
