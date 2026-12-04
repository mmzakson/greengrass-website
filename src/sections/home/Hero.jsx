export default function Hero() {
  return (
    <section className="relative w-full -mt-[7.25rem] pt-[7.25rem] min-h-[92vh] flex items-center justify-center overflow-hidden bg-primary">
      <div
        className="absolute inset-0 bg-cover bg-center mix-blend-luminosity opacity-35 scale-105 transform duration-1000"
        data-alt="Dignified aerial wide perspective of the Holy Kaaba in Makkah surrounded by hundreds of thousands of pilgrims in pristine white Ihram circumambulating at twilight. Warm glowing lanterns, intricate stone marble courtyards, soft golden sky reflection, profound spiritual tranquility, captured with deep cinematic richness in deep emerald, amber gold, and ivory tones."
        style={{
          backgroundImage:
            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCFqioFsFASRvhacE7wjmVnrqQvl8EEKuo654vIEAoW9AdSMYlb0jcRXrvpfRJqGpEhcZ-s5Fll0sQWuCmJVIW-Llo8nSGZIPgyIVozDovKgDrqqXDx1xXjRZJdzzPX2Qq0oZvXuYC98-u_9EXs97IDjW-mVcJ1v5DGCdGLJAC5TvNOCnN_lOVg6P7MEROasbaeUzkk2PUs_zlVB3NdteHqVaFxdLS-_rCa-ZMGFRw")',
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary-container/80"></div>
      <div className="absolute -right-24 -top-24 w-96 h-96 opacity-5 pointer-events-none text-secondary-fixed">
        <svg
          className="w-full h-full"
          fill="currentColor"
          viewBox="0 0 200 200"
        >
          <path d="M100 0 L122 78 L200 100 L122 122 L100 200 L78 122 L0 100 L78 78 Z"></path>
          <path
            d="M100 20 L115 85 L180 100 L115 115 L100 180 L85 115 L20 100 L85 85 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          ></path>
          <circle
            cx="100"
            cy="100"
            fill="none"
            r="45"
            stroke="currentColor"
            strokeWidth="1.5"
          ></circle>
        </svg>
      </div>
      <div className="relative max-w-7xl mx-auto px-gutter py-space-xl w-full z-10">
        <div className="max-w-3xl flex flex-col items-start gap-space-md">
          <div className="inline-flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container-lowest/10 backdrop-blur-md border border-secondary/30">
            <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-ping"></span>
            <span className="font-label-sm text-label-sm text-secondary-fixed tracking-wider uppercase font-semibold">
              Approved Ministry of Hajj &amp; Umrah Licensed Partner • 1446H
              Registrations Open
            </span>
          </div>
          <h1 className="font-display-lg text-display-lg text-on-primary tracking-tight font-medium leading-none">
            Your Journey to the Holy Lands,{" "}
            <span className="italic text-secondary-fixed">
              Guided with Care.
            </span>
          </h1>
          <p className="font-body-lg text-body-lg text-inverse-on-surface/90 max-w-2xl font-light leading-relaxed">
            Experience a well-organised and spiritually meaningful journey to
            Makkah Al-Mukarramah and Al-Madinah Al-Munawwarah with dedicated,
            personalized pilgrimage support from departure to your blessed
            return.
          </p>
          <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
            <a
              className="inline-flex items-center justify-center gap-space-xs px-space-xl py-4 rounded bg-secondary text-on-primary font-label-md text-label-md hover:bg-secondary-fixed-variant transition-all shadow-md group"
              href="#hajj-packages"
            >
              <span>Explore Hajj Packages</span>
              <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                north_east
              </span>
            </a>
            <a
              className="inline-flex items-center justify-center gap-space-xs px-space-xl py-4 rounded bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-on-primary border border-surface-container-lowest/30 font-label-md text-label-md backdrop-blur-sm transition-all"
              href="#umrah-packages"
            >
              <span>Explore Umrah Packages</span>
            </a>
          </div>
          <div className="w-full pt-space-md flex flex-wrap items-center gap-space-sm font-label-sm text-label-sm text-primary-fixed">
            <div className="flex items-center gap-1.5 bg-primary-container/80 px-space-md py-1.5 rounded">
              <span className="material-symbols-outlined text-[16px] text-secondary-fixed">
                hotel
              </span>
              <span>Direct Front-Row Haram Hotels</span>
            </div>
            <div className="flex items-center gap-1.5 bg-primary-container/80 px-space-md py-1.5 rounded">
              <span className="material-symbols-outlined text-[16px] text-secondary-fixed">
                menu_book
              </span>
              <span>Certified Multilingual Scholars</span>
            </div>
            <div className="flex items-center gap-1.5 bg-primary-container/80 px-space-md py-1.5 rounded">
              <span className="material-symbols-outlined text-[16px] text-secondary-fixed">
                support_agent
              </span>
              <span>24/7 Dedicated Ground Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
