import SiteLink from "../../components/SiteLink";

export default function PackagesByDestination() {
  return (
    <section className="w-full py-16 lg:py-24 bg-surface">
      <div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-10">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-secondary">
              07 / Curated Itineraries
            </span>
            <h2 className="font-headline-xl text-headline-xl text-primary">
              Explore Packages by Destination
            </h2>
          </div>
          <SiteLink
            to="hajj-and-umrah-packages"
            className="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary hover:text-secondary transition-colors"
          >
            <span>View All Packages</span>
            <span className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
          </SiteLink>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
            <div className="aspect-[16/10] bg-surface-container overflow-hidden">
              <img
                className="w-full h-full object-cover"
                data-alt="Luxury sanctuary-facing hotel suite overlooking Masjid al-Haram in Makkah with warm ivory linens and subtle gold accents, serene morning light"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHwkh02ACXHkVa4qUOLOi2Ua8HL8chUphe-eoM7HUO3ufdpTsdOpOgYBRe92K-vlpoAlzjOJ6-EfqmvDOHkcr7Cq-jRJHqcbs8EQEqet3UM8h-ZnN1LvpG1_3BSuV4jSNoNzDeTycfA76HiDhVcgPdCJjyhUhzUGlXG28Olr5UJ-7IKsUpvUK9LdgyqhVJf5GMFtq4Gc7tryOZ8oa_WhbTNbw92AeOF7yHXfBS28g"
              />
            </div>
            <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <div className="flex items-center justify-between text-secondary font-label-sm text-label-sm">
                  <span>14 Days • Makkah &amp; Madinah</span>
                  <span>From £2,850</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary">
                  14-Day Dual-Sanctuary Umrah
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Balanced stay across both holy cities with Haramain High-Speed
                  Rail transfers and guided Ziyarat tours.
                </p>
              </div>
              <SiteLink
                to="hajj-and-umrah-packages"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md px-space-lg py-2.5 rounded-lg transition-all"
              >
                View Package
              </SiteLink>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
            <div className="aspect-[16/10] bg-surface-container overflow-hidden">
              <img
                className="w-full h-full object-cover"
                data-alt="Peaceful courtyard of Masjid an-Nabawi in Madinah at dawn, warm golden light on white marble, tranquil atmosphere"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_Wg9TEUVv6sGarHMvImiQGe4nQAma6Yr_4KyUzrtGhlHbJIGhYIN63HafnoVGy2tLiVGnLWr1E0TQehHlX1rLNccgUxuladPilCNVI4zkiqkgCWgzaYMcUxa_X_thqD6NDKpRZWA22rXVsmBmZjdZ8ys1dr3oUfQj7IWnpTHrDd5xtUkSgYt0q1POf7tF_XbeF_P_94ugG3SV1CDQSUaOky3gp_MOVlkCkupSt1E"
              />
            </div>
            <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <div className="flex items-center justify-between text-secondary font-label-sm text-label-sm">
                  <span>10 Days • Makkah &amp; Madinah</span>
                  <span>From £2,150</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary">
                  10-Day Essential Umrah
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Ideal for families and working professionals seeking a
                  focused, spiritually enriching dual-city journey.
                </p>
              </div>
              <SiteLink
                to="hajj-and-umrah-packages"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md px-space-lg py-2.5 rounded-lg transition-all"
              >
                View Package
              </SiteLink>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col">
            <div className="aspect-[16/10] bg-surface-container overflow-hidden">
              <img
                className="w-full h-full object-cover"
                data-alt="Panoramic view of Mina tent city and Mount Arafat during Hajj season, dignified aerial perspective in warm neutral tones"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3z09FRQQGTcc8RWaQkyOF8LhHFVI78_d6QYbeP59gRoQNgjgPNkoj2AQ6F0og-oy2EAWeNHMzty_HPgL92la-JZN8JZ0LcKkIxJaUyZUd5s4vSshPKSvcPP-wJ1MFDHEx057OaSl2N9Uh8k3azF5wJSBcTdUjYf9aT7TfbehAT-jzCavIG5lAGX79UxOl6bf_B9wOnYd79EIKX03STPygG7Spj-_VeuefbE_8_Ro"
              />
            </div>
            <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
              <div className="flex flex-col gap-space-xs">
                <div className="flex items-center justify-between text-secondary font-label-sm text-label-sm">
                  <span>18 Days • Makkah, Mina &amp; Madinah</span>
                  <span>From £7,450</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary">
                  18-Day Standard Hajj
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Complete Hajj management with scholarly guidance, Mina &amp;
                  Arafat logistics, and sanctuary-facing stays.
                </p>
              </div>
              <SiteLink
                to="hajj-and-umrah-packages"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md px-space-lg py-2.5 rounded-lg transition-all"
              >
                View Package
              </SiteLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
