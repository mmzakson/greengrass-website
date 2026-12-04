import SiteLink from "../../components/SiteLink";

export default function FeaturedMakkah() {
  return (
    <section className="w-full py-16 lg:py-24 bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden shadow-xl aspect-[16/10] lg:aspect-[4/3] bg-surface-container">
              <img
                className="w-full h-full object-cover"
                data-alt="Close-up architectural view of the Kaaba draped in black and gold Kiswah inside Masjid al-Haram, surrounded by peaceful white marble courtyards, soft golden morning sunlight, reverent and dignified pilgrimage photography"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoPknX1oNr1Y96fRCJQAL4yv9RbihLocd7qF79CnlAlCgj0Ra4u8ap7RV0KsFeCGsV7NMsGcxpQfzVXbyF2OlQ0wh2CqGIGgZZdqxrEtxul9gKloKIFgdQMHKSNPWuanuUcJhlXHGRAupFzovDylSKgrMvKYKi9AQrIVYUVaLz7t-b1VXKs67tq_NaLXbixi-yn-Q6EJ5pQoeeDk9lToyQ039bpYWJemrKApIQXSI"
              />
              <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-md px-space-md py-1.5 rounded-lg shadow-sm">
                <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                  Al-Balad Al-Amin
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-space-md">
            <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-secondary">
              02 / Primary Sanctuary
            </span>
            <h2 className="font-headline-xl text-headline-xl text-primary">
              Makkah
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              The birthplace of Prophet Muhammad (peace be upon him) and the
              spiritual focal point toward which Muslims worldwide turn in daily
              prayer.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Makkah holds unparalleled spiritual significance as the site of
              the Kaaba, the House of Allah. Pilgrims gather here in a state of
              Ihram to perform Tawaf, walk between Safa and Marwa, and
              experience profound unity and humility.
            </p>
            <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-sm mt-space-xs">
              <span className="font-label-md text-label-md text-primary">
                Key Sacred Locations
              </span>
              <div className="flex flex-wrap gap-space-sm">
                <span className="bg-surface-container px-space-md py-1.5 rounded-lg font-label-sm text-label-sm text-on-surface">
                  Masjid al-Haram
                </span>
                <span className="bg-surface-container px-space-md py-1.5 rounded-lg font-label-sm text-label-sm text-on-surface">
                  The Holy Kaaba
                </span>
                <span className="bg-surface-container px-space-md py-1.5 rounded-lg font-label-sm text-label-sm text-on-surface">
                  Safa &amp; Marwa
                </span>
                <span className="bg-surface-container px-space-md py-1.5 rounded-lg font-label-sm text-label-sm text-on-surface">
                  Mina
                </span>
                <span className="bg-surface-container px-space-md py-1.5 rounded-lg font-label-sm text-label-sm text-on-surface">
                  Mount Arafat
                </span>
              </div>
            </div>
            <div className="pt-space-sm">
              <SiteLink
                to="hajj-and-umrah-packages"
                className="inline-flex items-center gap-space-sm bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md px-space-lg py-3 rounded-lg transition-all shadow-md"
              >
                <span>Explore Makkah</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </SiteLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
