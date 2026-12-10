import SiteLink from "./SiteLink";
import { LOGO_URL } from "../routes";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter py-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-xl">
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm">
              <img
                src={LOGO_URL}
                alt="GreenGrass Travels & Tours Ltd"
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Facilitating solemn, dignified, and serene spiritual passages to
              Makkah Al-Mukarramah and Al-Madinah Al-Munawwarah. Authorized
              directly by the Ministry of Hajj &amp; Umrah to provide bespoke
              hospitality and seasoned religious accompaniment.
            </p>
            <div className="flex items-center gap-space-xs font-label-sm text-label-sm text-secondary-fixed-variant">
              <span className="material-symbols-outlined text-[18px] text-secondary">
                verified
              </span>
              <span>Official Licensed Agency</span>
            </div>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-space-md">
            <h3 className="font-headline-sm text-headline-sm text-primary">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
              <li className="hover:text-primary transition-colors">
                <SiteLink to="home">Home</SiteLink>
              </li>
              <li className="hover:text-primary transition-colors">
                <SiteLink to="about-us">About Us</SiteLink>
              </li>
              <li className="hover:text-primary transition-colors">
                <SiteLink to="services">Services</SiteLink>
              </li>
              <li className="hover:text-primary transition-colors">
                <SiteLink to="hajj-and-umrah-packages">Hajj Packages</SiteLink>
              </li>
              <li className="hover:text-primary transition-colors">
                <SiteLink to="hajj-and-umrah-packages">Umrah Packages</SiteLink>
              </li>
              <li className="hover:text-primary transition-colors">
                <SiteLink to="destinations">Destinations</SiteLink>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3 flex flex-col gap-space-md">
            <h3 className="font-headline-sm text-headline-sm text-primary">
              Contact Us
            </h3>
            <ul className="flex flex-col gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
              <li className="flex items-start gap-space-xs">
                <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">
                  call
                </span>
                <span>+234 80 8673 0455 / +234 810 789 0560</span>
              </li>
              <li className="flex items-start gap-space-xs">
                <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">
                  chat
                </span>
                <a
                  className="hover:text-primary transition-colors"
                  href="https://wa.me/2347037883754"
                >
                  WhatsApp Contact: +234 70 3788 3754
                </a>
              </li>
              <li className="flex items-start gap-space-xs">
                <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">
                  mail
                </span>
                <a
                  className="hover:text-primary transition-colors"
                  href="mailto:concierge@sacredhorizons.com"
                >
                  greengrasstravelandtour@gmail.com
                </a>
              </li>
            </ul>
          </div>
          {/* <div className="lg:col-span-3 flex flex-col gap-space-md">
            <h3 className="font-headline-sm text-headline-sm text-primary">
              Guidance &amp; Compliance
            </h3>
            <ul className="flex flex-col gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
              <li className="hover:text-primary transition-colors">
                <SiteLink to="pilgrimage-guide">
                  Pilgrimage Guide &amp; Rituals
                </SiteLink>
              </li>
              <li className="hover:text-primary transition-colors">
                <SiteLink to="faq">Frequently Asked Questions</SiteLink>
              </li>
              <li className="hover:text-primary transition-colors">
                <SiteLink to="license-verification">
                  Ministry License Verification
                </SiteLink>
              </li>
              <li className="hover:text-primary transition-colors">
                <SiteLink to="terms-and-conditions">
                  Terms &amp; Pilgrim Charter
                </SiteLink>
              </li>
              <li className="hover:text-primary transition-colors">
                <SiteLink to="privacy-policy">
                  Privacy &amp; Data Ethics
                </SiteLink>
              </li>
            </ul>
          </div> */}
        </div>
        <div className="mt-margin pt-space-md border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-space-md text-center sm:text-left">
          <div className="font-body-sm text-body-sm text-on-surface-variant">
            © 2025 GreenGrass Travels &amp; Tours Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-space-md font-label-sm text-label-sm text-secondary">
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">
                verified_user
              </span>
              ATOL &amp; IATA Accredited
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
