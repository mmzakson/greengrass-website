import { Link, useLocation } from "react-router-dom";
import SiteLink from "./SiteLink";
import { LOGO_URL, NAV_ITEMS, ROUTES } from "../routes";

const ACTIVE = "text-primary font-semibold border-b-2 border-primary";

export default function Header() {
  const { pathname } = useLocation();

  return (
    <header className="fixed top-0 w-full z-50">
      <div className="w-full bg-primary-container text-on-primary border-b border-secondary/30">
        <div className="max-w-7xl mx-auto px-gutter flex items-center justify-between h-9 font-label-sm text-label-sm tracking-wider">
          <div className="flex items-center gap-space-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed animate-pulse"></span>
            <span>Hajj &amp; Umrah Enquiries Now Open for 1446H / 2025</span>
          </div>
          <a
            className="flex items-center gap-space-xs text-secondary-fixed hover:text-on-primary transition-colors"
            href="https://wa.me/966501234567"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-[16px]">chat</span>
            <span>WhatsApp Support: +966 50 123 4567</span>
          </a>
        </div>
      </div>
      <div className="w-full bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-20 max-w-7xl mx-auto px-gutter flex items-center justify-between">
          <Link to="/" className="flex items-center gap-space-sm group">
            <img
              src={LOGO_URL}
              alt="GreenGrass Travels & Tours Ltd"
              className="h-12 w-auto object-contain"
              style={{
                background: "transparent",
                mixBlendMode: "multiply",
                height: "112px",
                maxHeight: "112px",
                width: "112px",
                objectFit: "contain",
              }}
            />
          </Link>
          <nav className="hidden xl:flex items-center gap-space-lg h-full">
            {NAV_ITEMS.map(({ key, label }) => {
              const active = ROUTES[key] === pathname;
              return (
                <SiteLink
                  key={key}
                  to={key}
                  aria-current={active ? "page" : undefined}
                  className={`h-full flex items-center font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors ${
                    active ? ACTIVE : ""
                  }`}
                >
                  {label}
                </SiteLink>
              );
            })}
          </nav>
          <div className="flex items-center gap-space-md">
            <SiteLink
              to="plan-your-pilgrimage"
              className="hidden sm:inline-flex items-center justify-center px-space-lg py-space-sm rounded-lg bg-primary-container hover:bg-primary text-on-primary hover:text-on-primary font-label-md text-label-md transition-all shadow-[0_4px_16px_rgba(6,78,59,0.15)]"
            >
              Plan Your Pilgrimage
            </SiteLink>
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary text-[18px]">
                person
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
