// Maps the `to` keys used by <SiteLink> (the old data-path values) to router paths.
// Keys that are not listed (faq, privacy-policy, ...) have no page yet and render as "#" placeholders.
export const ROUTES = {
  home: "/",
  "about-us": "/about",
  services: "/services",
  "hajj-and-umrah-packages": "/packages",
  destinations: "/destinations",
  "plan-your-pilgrimage": "/packages#quick-enquiry",
  "contact-us": "/packages#quick-enquiry",
};

export const NAV_ITEMS = [
  { key: "about-us", label: "About Us" },
  { key: "services", label: "Services" },
  { key: "hajj-and-umrah-packages", label: "Hajj & Umrah Packages" },
  { key: "destinations", label: "Destinations" },
  { key: "contact-us", label: "Contact Us" },
];

export const LOGO_URL =
  "https://lh3.googleusercontent.com/aida/ALJJyrDTc0j1wD5tAMJFc8gaHbu8w03sWso1Ae2ihdK6wKz8wgdvkheUf0Nn7ltrexcIy6N_yDMkcFuWH-m9v6jKPII28ffx4E0yHI0LJdUipRFbox45Bqyh00XgezErh6O5AkiyQoluve2ZLrnckgpri0E4d_-GSl_ClQ552oIM5zsRhnbh3nvvFDXcNDjpjKtnREseM75w_Tm7XaV1pGmSV5IGJdyF3xSCFXhTSyEJ-Tc";
