export default function OurMissionOurVision() {
  return (
    <section className="w-full py-20 lg:py-24 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none text-primary flex items-center justify-center">
        <svg
          className="w-[44rem] h-[44rem]"
          fill="none"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 5L125 55L180 35L160 90L195 100L160 110L180 165L125 145L100 195L75 145L20 165L40 110L5 100L40 90L20 35L75 55L100 5Z"
            stroke="currentColor"
            strokeWidth="1"
          ></path>
          <circle
            cx="100"
            cy="100"
            r="50"
            stroke="currentColor"
            strokeWidth="0.75"
          ></circle>
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-gutter relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-xl">
          <div className="bg-surface-container-lowest rounded-xl p-space-xl shadow-md flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
                Our Mission
              </span>
              <span className="material-symbols-outlined text-secondary text-[28px]">
                explore
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-primary">
              Guiding Every Step with Organisation &amp; Care
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface">
              "To provide seamless, transparent, and spiritually supportive
              pilgrimage travel that empowers every guest to fulfil their sacred
              rites with peace of mind."
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We are committed to supporting pilgrims from their very first
              enquiry through to their safe return home—combining clear
              communication, reliable arrangements, and attentive personal
              assistance.
            </p>
          </div>
          <div className="bg-primary-container text-on-primary rounded-xl p-space-xl shadow-md flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
                Our Vision
              </span>
              <span className="material-symbols-outlined text-secondary-fixed text-[28px]">
                visibility
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-primary">
              Setting the Standard in Pilgrimage Hospitality
            </h2>
            <p className="font-body-lg text-body-lg text-on-primary/95">
              "To be the most trusted and respected pilgrimage travel partner,
              renowned for integrity, warmth, and excellence in serving the
              guests of the Holy Lands."
            </p>
            <p className="font-body-md text-body-md text-on-primary/80">
              We aspire to continually elevate the pilgrimage experience,
              ensuring that every family and individual we serve feels valued,
              prepared, and spiritually uplifted.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
