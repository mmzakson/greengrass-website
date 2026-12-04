export default function PackagesHero() {
  return (
    <section className="relative w-full overflow-hidden bg-primary-container text-on-primary">
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center opacity-30 mix-blend-luminosity scale-105 transition-transform duration-1000 ease-out"
          data-alt="Pristine wide panoramic photography of the Kaaba in Masjid al-Haram at dusk, crowds of pilgrims in white Ihram walking in reverent Tawaf, warm golden ambient courtyard lighting with deep emerald evening sky, atmospheric fine art architectural realism."
          style={{
            backgroundImage:
              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCjr82Ss_1A3bkU6tl5Z9jeOe6PMUriuVWh24JoX8k0KxpAPDeyg_KrSUImPEMhXtxZ6GqK2YPXRRzt616EtyynBv5ooKyGomv5dmpyNCSDLr1JOd-Dp46-ad5sUfN8_kLR8133Ph6k1lwTL0tLkuBhZrBuQrg_lx-HAehaXLvhxrlDttidrZRUjTVv3RZMWqAwrFZm096fq1wJ_-VqQBdYUifHLqFUgXso3eBdt6U")',
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-container via-primary-container/90 to-primary-container/60"></div>
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fed88b_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-margin py-space-xl lg:py-28 flex flex-col justify-center">
        <div className="max-w-3xl flex flex-col gap-space-md">
          <div className="inline-flex items-center gap-space-xs self-start px-space-md py-1 rounded bg-secondary/20 text-secondary-fixed text-label-sm font-label-sm tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed"></span>
            <span>
              Verified Pilgrimage Packages • 1446H / 2026 Registrations
            </span>
          </div>
          <h1 className="text-display-lg font-display-lg text-on-primary tracking-tight">
            Hajj &amp; Umrah Packages
          </h1>
          <p className="text-body-lg font-body-lg text-primary-fixed-dim max-w-2xl leading-relaxed">
            Explore thoughtfully organised pilgrimage journeys designed to
            assist you in walking the sacred steps of the Prophet ﷺ with
            profound dignity, seamless comfort, and enduring peace of mind.
          </p>
          <div className="pt-space-md flex flex-wrap items-center gap-space-md">
            <a
              className="px-space-xl py-3.5 bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed text-label-md font-label-md rounded shadow-md transition-all flex items-center gap-space-xs"
              href="#packages-section"
            >
              <span>Explore Curated Packages</span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_downward
              </span>
            </a>
            <a
              className="px-space-lg py-3.5 bg-transparent text-on-primary hover:bg-on-primary/10 text-label-md font-label-md rounded transition-colors flex items-center gap-space-xs"
              href="#quick-enquiry"
            >
              <span className="material-symbols-outlined text-[18px]">
                support_agent
              </span>
              <span>Speak to Our Advisory Team</span>
            </a>
          </div>
          <div className="pt-space-lg mt-space-sm grid grid-cols-1 sm:grid-cols-3 gap-space-md">
            <div className="flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-secondary-fixed text-[22px]">
                verified_user
              </span>
              <span className="text-label-sm font-label-sm text-primary-fixed">
                Ministry Licensed Partner
              </span>
            </div>
            <div className="flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-secondary-fixed text-[22px]">
                concierge
              </span>
              <span className="text-label-sm font-label-sm text-primary-fixed">
                Dedicated Ground Concierge
              </span>
            </div>
            <div className="flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-secondary-fixed text-[22px]">
                receipt_long
              </span>
              <span className="text-label-sm font-label-sm text-primary-fixed">
                Guaranteed Transparent Inclusions
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
