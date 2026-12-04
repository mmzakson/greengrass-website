export default function DestinationsHero() {
  return (
    <section className="relative w-full -mt-[7.25rem] min-h-[540px] lg:min-h-[620px] flex items-end overflow-hidden bg-primary">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        data-alt="Panoramic aerial view of Makkah and Masjid al-Haram at dusk, warm golden lights illuminating the white marble courtyards and the sacred Kaaba at the center, serene twilight sky in soft emerald and warm ivory tones, dignified architectural photography with high clarity and reverent atmosphere"
        style={{
          backgroundImage:
            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBASqH79C0W1Btcdq-j7-QyXcgEmQI7VdafExuV_ce4uUttr0rPt78rZyDT2yCKsW3q6mdxVQsBbhzP6xhr1BgmoJK2VbmwqE2FxKz8Ii2KAMsvop5RzMD3inwZl_rEq6Jv-S54YBKkCFcE_5EJspnUlm0_WIZtJzLwlLSi9QA8rCsT40ESKqHuaMAmRqVR3OZh9hEDYSZYCT1xOpE9rIBCBsKJCAaV0Hv1vJm0GeE")',
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/75 to-primary/35"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent"></div>
      <svg
        className="absolute right-0 top-16 w-96 h-96 text-on-primary opacity-5 pointer-events-none"
        fill="none"
        viewBox="0 0 200 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M100 10L122 55L172 55L132 85L147 135L100 105L53 135L68 85L28 55L78 55L100 10Z"
          stroke="currentColor"
          strokeWidth="1.5"
        ></path>
        <circle
          cx="100"
          cy="100"
          r="88"
          stroke="currentColor"
          strokeDasharray="4 4"
          strokeWidth="1"
        ></circle>
        <rect
          height="110"
          stroke="currentColor"
          strokeWidth="1"
          transform="rotate(45 100 100)"
          width="110"
          x="45"
          y="45"
        ></rect>
      </svg>
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-gutter-mobile lg:px-margin pt-40 pb-16 lg:pb-24">
        <div className="max-w-2xl flex flex-col gap-space-md">
          <div className="inline-flex items-center gap-space-sm self-start bg-surface/15 backdrop-blur-md px-space-md py-1.5 rounded-lg text-secondary-fixed">
            <span className="material-symbols-outlined text-[16px]">
              explore
            </span>
            <span className="font-label-sm text-label-sm uppercase tracking-widest">
              Sacred Geography
            </span>
          </div>
          <h1 className="font-display-lg text-display-lg text-on-primary">
            Explore the Holy Lands
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary/90 leading-relaxed max-w-xl">
            Discover the sacred destinations and places that form part of your
            pilgrimage journey.
          </p>
          <div className="flex flex-wrap items-center gap-space-lg pt-space-sm text-on-primary/80 font-label-sm text-label-sm">
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                mosque
              </span>
              Makkah Al-Mukarramah
            </span>
            <span className="opacity-40">/</span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                location_city
              </span>
              Madinah Al-Munawwarah
            </span>
            <span className="opacity-40">/</span>
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                landscape
              </span>
              Historic Hijaz Sites
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
