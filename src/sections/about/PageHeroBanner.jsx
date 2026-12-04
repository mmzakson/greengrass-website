export default function PageHeroBanner() {
  return (
    <section className="relative w-full h-[22rem] lg:h-[26rem] overflow-hidden flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        data-alt="Wide architectural photograph of Masjid al-Haram in Makkah during golden hour, with pilgrims in white ihram garments walking serenely across the marble courtyard, soft warm sunlight, revered spiritual atmosphere, muted emerald and champagne gold color grading, high resolution editorial photography"
        style={{
          backgroundImage:
            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAb8_c-XlriICpg193Mi5Ygp9cTirolAfj6HR34ru90TgNeyeIbTfcrkSvSZAJnrT6ns4FNvipkVZ-ejryr3Sbch9b6Hw9iBg21_F3_MmFgJH4YOGfPY8ujVhMev0_sIOg2-UKYxuO2pIYPisqb6jND93d1KXel_zbqLN1ZuSeb4ZxFoxuv4iaZW-Q90iviFTNoYaOVkFuca2EbBk0TLJco5IfvXXahxH3UQtCk5gw")',
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-r from-primary-container/95 via-primary-container/85 to-primary-container/70"></div>
      <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-[0.06] pointer-events-none text-secondary-fixed overflow-hidden flex items-center justify-end">
        <svg
          className="w-[32rem] h-[32rem] -mr-24"
          fill="none"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 10L122 55L170 40L155 88L190 100L155 112L170 160L122 145L100 190L78 145L30 160L45 112L10 100L45 88L30 40L78 55L100 10Z"
            stroke="currentColor"
            strokeWidth="1.5"
          ></path>
          <circle
            cx="100"
            cy="100"
            r="36"
            stroke="currentColor"
            strokeWidth="1"
          ></circle>
          <rect
            height="70"
            stroke="currentColor"
            strokeWidth="1"
            transform="rotate(45 100 100)"
            width="70"
            x="65"
            y="65"
          ></rect>
        </svg>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter">
        <div className="max-w-2xl flex flex-col gap-space-sm">
          <div className="flex items-center gap-space-sm">
            <span className="w-8 h-[2px] bg-secondary-fixed"></span>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
              GreenGrass Travels &amp; Tours Ltd
            </span>
          </div>
          <h1 className="font-display-lg text-display-lg text-on-primary">
            About Us
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary/90">
            Dedicated to helping pilgrims journey to the Holy Lands with care,
            guidance and organisation.
          </p>
        </div>
      </div>
    </section>
  );
}
