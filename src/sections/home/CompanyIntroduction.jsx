export default function CompanyIntroduction() {
  return (
    <section className="w-full py-margin bg-surface">
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-xl overflow-hidden shadow-xl aspect-[4/3] bg-surface-container-high">
              <img
                className="w-full h-full object-cover"
                data-alt="Dignified Muslim pilgrim in immaculate white Ihram robe walking peacefully in the open white marble courtyard of the Grand Mosque in Makkah with the Kaaba visible softly in the warm dawn mist. Cinematic photography, respectful spiritual atmosphere, muted green and champagne gold tones."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ2N0rlqlu4YU_pDgEz_nSY6M0HLNQd1eKX75gDYp0lqGsITrHYZrGasx-IvIVJ_PYaHo_Ha3ypIlT2jAp8sGChdltXVoFddFedKaBiZY2ibZucj-LPn760h_Nhq0qpn0GH-0Ftqwqt8wUeOYp7V11fW2yvxPqxG7ICho32dLqegXU265MnVT0R5crD-N6vqTNj1o_1Ad0nI-ckqgUgMOztm2wYrSvtt182ZXnWns"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 sm:bottom-6 sm:right-6 bg-primary-container text-on-primary p-space-md sm:p-space-lg rounded-lg shadow-xl border-l-4 border-secondary max-w-[240px]">
              <div className="font-headline-lg text-headline-lg text-secondary-fixed leading-none font-bold">
                15+
              </div>
              <div className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed-dim mt-1">
                Years of Devotion
              </div>
              <p className="font-body-sm text-body-sm text-inverse-on-surface mt-1 font-medium">
                Guiding Duyuf Al-Rahman with honor and meticulous precision.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-space-md">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold">
              Welcome to Sacred Pilgrimage Journeys
            </span>
            <h2 className="font-headline-xl text-headline-xl text-primary font-medium tracking-tight">
              Helping You Journey to the House of Allah
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              As an agency dedicated strictly to Hajj and Umrah travel, our
              calling goes far beyond standard flight bookings. We view every
              pilgrim as an honored guest of Allah (Duyuf Al-Rahman), demanding
              an unmatched level of religious sincerity, institutional
              transparency, and dignified hospitality.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Whether securing official Nusuk authorizations, scheduling
              seamless private transit from King Abdulaziz International
              Airport, or deploying seasoned resident scholars to clarify every
              ritual step, we remove logistical uncertainty so you can preserve
              total spiritual presence.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm pt-space-xs">
              <div className="p-space-md rounded bg-surface-container-lowest shadow-sm border-t-2 border-secondary/40">
                <span className="material-symbols-outlined text-secondary text-[24px] mb-1">
                  verified
                </span>
                <h4 className="font-headline-sm text-headline-sm text-primary text-[1rem]">
                  Official Ministry Licensed
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Fully registered under Saudi Ministry portal.
                </p>
              </div>
              <div className="p-space-md rounded bg-surface-container-lowest shadow-sm border-t-2 border-secondary/40">
                <span className="material-symbols-outlined text-secondary text-[24px] mb-1">
                  menu_book
                </span>
                <h4 className="font-headline-sm text-headline-sm text-primary text-[1rem]">
                  Resident Scholars
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Authentic step-by-step Manasik guidance.
                </p>
              </div>
              <div className="p-space-md rounded bg-surface-container-lowest shadow-sm border-t-2 border-secondary/40">
                <span className="material-symbols-outlined text-secondary text-[24px] mb-1">
                  accessible
                </span>
                <h4 className="font-headline-sm text-headline-sm text-primary text-[1rem]">
                  Elder Care Concierge
                </h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Wheelchairs and dedicated assistants.
                </p>
              </div>
            </div>
            <div className="pt-space-xs">
              <a
                className="inline-flex items-center gap-space-xs font-label-md text-label-md text-primary font-semibold hover:text-secondary transition-colors group"
                href="#"
              >
                <span>Learn More About Us</span>
                <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
