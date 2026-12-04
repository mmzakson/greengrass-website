import SiteLink from "./SiteLink";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter py-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-xl">
          <div className="lg:col-span-4 flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrDTc0j1wD5tAMJFc8gaHbu8w03sWso1Ae2ihdK6wKz8wgdvkheUf0Nn7ltrexcIy6N_yDMkcFuWH-m9v6jKPII28ffx4E0yHI0LJdUipRFbox45Bqyh00XgezErh6O5AkiyQoluve2ZLrnckgpri0E4d_-GSl_ClQ552oIM5zsRhnbh3nvvFDXcNDjpjKtnREseM75w_Tm7XaV1pGmSV5IGJdyF3xSCFXhTSyEJ-Tc"
                alt={"GreenGrass Travels & Tours Ltd"}
                className="h-12 w-auto object-contain"
                style={{
                  background: "transparent",
                  mixBlendMode: "multiply",
                  height: "74px",
                  maxHeight: "74px",
                  width: "auto",
                }}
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
              <span>Official Licensed Agency • Nusuk Registered Partner</span>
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
              Ground Assistance
            </h3>
            <ul className="flex flex-col gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
              <li className="flex items-start gap-space-xs">
                <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">
                  call
                </span>
                <span>+966 12 555 8899 / +44 20 7946 0912</span>
              </li>
              <li className="flex items-start gap-space-xs">
                <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">
                  chat
                </span>
                <a
                  className="hover:text-primary transition-colors"
                  href="https://wa.me/966501234567"
                >
                  WhatsApp Concierge: +966 50 123 4567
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
                  concierge@sacredhorizons.com
                </a>
              </li>
              <li className="flex items-start gap-space-xs">
                <span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">
                  location_on
                </span>
                <span>
                  Abraj Al-Bait, Clock Tower, Makkah • Berkeley Square, Mayfair,
                  London
                </span>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-3 flex flex-col gap-space-md">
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
          </div>
        </div>
        <div className="mt-margin pt-space-md border-t border-outline-variant/30 flex flex-col sm:flex-row items-center justify-between gap-space-md text-center sm:text-left">
          <div className="font-body-sm text-body-sm text-on-surface-variant">
            © 2025 GreenGrass Travels &amp; Tours Ltd. All rights reserved.
            Registered with Ministry of Hajj &amp; Umrah (Lic. #HU-883492).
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
