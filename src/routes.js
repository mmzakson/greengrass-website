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

export const LOGO_URL = "/logo.png";
