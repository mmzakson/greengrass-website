export default function PageHeroBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-primary-container text-on-primary">
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center opacity-30 transform scale-105 transition-transform duration-1000"
          data-alt="Panoramic dignified wide shot of the Holy Kaaba in Makkah al-Mukarramah during evening twilight. Warm atmospheric lighting, soft golden lamps reflecting on white marble courtyards, thousands of reverent pilgrims in white Ihram engaged in Tawaf with architectural minarets in deep emerald tones, luxurious and sacred atmosphere."
          style={{
            backgroundImage:
              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBDRbckEsrARh2-57kdWN1jS73Om-Nfz7jfmrilydQh0yxY462olPWyuWuHFJED71yp31RREDyAjZlHQiY1kyhjsd3R2yAv5dauJlOUVZppUgHtCWWtlpQEbHTYYnVIbqBDYcvht9RZhPow20scz5iSJVrwBGGCP4m6mCEUXxwNWDUxuaO84bv2nPhK26Ev5-F1RqLWQ73xD4VZ9FU152icg3qJD8vkl6QCE6WmFWM")',
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-container via-primary-container/90 to-primary-container/70"></div>
        <svg
          className="absolute inset-0 w-full h-full opacity-5 pointer-events-none"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <pattern
            height="20"
            id="girih-hero"
            patternUnits="userSpaceOnUse"
            width="20"
          >
            <path
              d="M10 0 L20 10 L10 20 L0 10 Z M10 2.5 L17.5 10 L10 17.5 L2.5 10 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.3"
            ></path>
            <circle cx="10" cy="10" fill="currentColor" r="1.5"></circle>
          </pattern>
          <rect fill="url(#girih-hero)" height="100%" width="100%"></rect>
        </svg>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-margin py-16 lg:py-24 flex flex-col justify-center">
        <nav className="flex items-center gap-2 font-label-sm text-label-sm text-secondary-fixed mb-6 tracking-wider">
          <a className="hover:text-on-primary transition-colors" href="#">
            Home
          </a>
          <span className="material-symbols-outlined text-[14px] text-outline-variant">
            chevron_right
          </span>
          <span className="text-on-primary">Services</span>
        </nav>
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-lowest/10 backdrop-blur-md rounded border border-secondary-fixed/30 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed animate-pulse"></span>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
              Comprehensive Pilgrim Management
            </span>
          </div>
          <h1 className="font-display-lg text-display-lg font-headline-xl text-on-primary mb-6 tracking-tight">
            Our Services
          </h1>
          <p className="font-body-lg text-body-lg text-primary-fixed leading-relaxed mb-10 max-w-2xl">
            Thoughtfully organised travel and pilgrimage services to support
            your journey to the Holy Lands with spiritual reverence, operational
            excellence, and unmatched dignity.
          </p>
          <div className="flex flex-wrap items-center gap-y-4 gap-x-8 pt-8 border-t border-primary-fixed-dim/20 text-on-primary">
            <div className="flex items-center gap-2.5">
              <span
                className="material-symbols-outlined text-secondary-fixed text-[20px]"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >
                verified
              </span>
              <span className="font-label-md text-label-md">
                Approved Ministry Licensed Partner
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <span
                className="material-symbols-outlined text-secondary-fixed text-[20px]"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >
                support_agent
              </span>
              <span className="font-label-md text-label-md">
                100% Dedicated Ground Assistance
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <span
                className="material-symbols-outlined text-secondary-fixed text-[20px]"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >
                menu_book
              </span>
              <span className="font-label-md text-label-md">
                Accredited Scholar Guidance
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
