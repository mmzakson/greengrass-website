export default function RamadanUmrahPackages({ category }) {
  return (
    <section
      className="package-group relative w-full bg-primary-container text-on-primary py-space-xl lg:py-24 overflow-hidden"
      id="ramadan-wrapper"
      style={{
        display:
          category === "all" || category === "ramadan" ? "block" : "none",
      }}
    >
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fed88b_1px,transparent_1px)] [background-size:28px_28px]"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-margin">
        <div className="max-w-2xl mb-space-xl">
          <span className="px-space-sm py-1 rounded bg-secondary/30 text-secondary-fixed text-label-sm font-label-sm uppercase tracking-wider">
            The Blessed Month 1446H
          </span>
          <h2 className="text-display-lg font-display-lg text-on-primary mt-space-sm">
            Experience Ramadan in the Holy Lands
          </h2>
          <p className="text-body-lg font-body-lg text-primary-fixed-dim mt-space-xs leading-relaxed">
            Witnessing the sacred month in the Haramain is an unmatched
            spiritual station. Our bespoke Ramadan itineraries provide tranquil
            Haram-facing suites, curated Suhoor and Iftar, and dedicated worship
            management.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg mb-space-lg">
          <div className="bg-primary/50 backdrop-blur-sm p-space-lg rounded flex flex-col justify-between">
            <div>
              <div className="text-secondary-fixed text-label-md font-label-md uppercase tracking-wider mb-2">
                Complete Spiritual Immersion
              </div>
              <h3 className="text-headline-md font-headline-md text-on-primary mb-space-xs">
                Full Month of Ramadan
              </h3>
              <p className="text-body-sm font-body-sm text-primary-fixed-dim leading-relaxed mb-space-md">
                Complete the Khatm al-Quran in the Grand Mosque of Makkah and
                celebrate Eid al-Fitr in the serenity of Madinah al-Munawwarah.
              </p>
              <div className="space-y-1.5 text-body-sm font-body-sm text-primary-fixed mb-space-md">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                    verified
                  </span>
                  <span>30 Full Days In Country</span>
                </div>
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                    restaurant
                  </span>
                  <span>Daily Daily Suhoor &amp; Iftar Curated</span>
                </div>
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                    hotel
                  </span>
                  <span>Direct Courtyard Hotel Access</span>
                </div>
              </div>
            </div>
            <div>
              <div className="text-headline-sm font-headline-sm text-secondary-fixed mb-space-sm">
                From $4,950 / person
              </div>
              <a
                className="w-full block py-2.5 text-center bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed rounded text-label-md font-label-md transition-colors font-semibold"
                href="#quick-enquiry"
              >
                Enquire for Full Month
              </a>
            </div>
          </div>
          <div className="bg-primary/50 backdrop-blur-sm p-space-lg rounded flex flex-col justify-between">
            <div>
              <div className="text-secondary-fixed text-label-md font-label-md uppercase tracking-wider mb-2">
                Spiritual Balance &amp; Quiet
              </div>
              <h3 className="text-headline-md font-headline-md text-on-primary mb-space-xs">
                First 15 Days of Ramadan
              </h3>
              <p className="text-body-sm font-body-sm text-primary-fixed-dim leading-relaxed mb-space-md">
                Optimal peaceful atmosphere before peak end-of-month crowds.
                Focus on continuous daily Tawaf, reflective Taraweeh, and Rawdah
                prayer slots.
              </p>
              <div className="space-y-1.5 text-body-sm font-body-sm text-primary-fixed mb-space-md">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                    verified
                  </span>
                  <span>15 Days / 14 Nights Duration</span>
                </div>
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                    train
                  </span>
                  <span>Haramain High-Speed Rail Included</span>
                </div>
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                    menu_book
                  </span>
                  <span>Guided Quranic Study Circles</span>
                </div>
              </div>
            </div>
            <div>
              <div className="text-headline-sm font-headline-sm text-secondary-fixed mb-space-sm">
                From $2,850 / person
              </div>
              <a
                className="w-full block py-2.5 text-center bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed rounded text-label-md font-label-md transition-colors font-semibold"
                href="#quick-enquiry"
              >
                Enquire for First 15 Days
              </a>
            </div>
          </div>
          <div className="bg-primary/80 backdrop-blur-sm p-space-lg rounded flex flex-col justify-between shadow-xl">
            <div>
              <div className="text-secondary-fixed text-label-md font-label-md uppercase tracking-wider mb-2">
                The Pinnacle of Worship
              </div>
              <h3 className="text-headline-md font-headline-md text-on-primary mb-space-xs">
                Last 10 Blessed Nights
              </h3>
              <p className="text-body-sm font-body-sm text-primary-fixed-dim leading-relaxed mb-space-md">
                Witness Laylat al-Qadr in the Holy Sanctuary of Makkah with
                seamless Tahajjud worship navigation and premier Haram-facing
                luxury accommodation.
              </p>
              <div className="space-y-1.5 text-body-sm font-body-sm text-primary-fixed mb-space-md">
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                    verified
                  </span>
                  <span>12 Days Total (Includes Eid)</span>
                </div>
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                    near_me
                  </span>
                  <span>Direct Haram View Rooms</span>
                </div>
                <div className="flex items-center gap-space-xs">
                  <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                    volunteer_activism
                  </span>
                  <span>Private Tahajjud Guidance</span>
                </div>
              </div>
            </div>
            <div>
              <div className="text-headline-sm font-headline-sm text-secondary-fixed mb-space-sm">
                From $3,900 / person
              </div>
              <a
                className="w-full block py-2.5 text-center bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed rounded text-label-md font-label-md transition-colors font-semibold"
                href="#quick-enquiry"
              >
                Enquire for Last 10 Nights
              </a>
            </div>
          </div>
        </div>
        <div className="text-center pt-space-md">
          <a
            className="inline-flex items-center gap-space-xs text-secondary-fixed hover:text-on-primary text-label-md font-label-md transition-colors"
            href="#quick-enquiry"
          >
            <span>
              Explore custom corporate &amp; family Ramadan Umrah itineraries
            </span>
            <span className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
