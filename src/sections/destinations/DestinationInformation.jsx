export default function DestinationInformation() {
  return (
    <section className="w-full py-16 lg:py-24 bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-margin">
        <div className="flex flex-col gap-space-xs pb-10 max-w-2xl">
          <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-secondary">
            06 / Practical Preparation
          </span>
          <h2 className="font-headline-xl text-headline-xl text-primary">
            Destination Information
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Essential guidance to help you prepare with clarity, comfort, and
            peace of mind.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <div className="bg-surface-container-lowest p-space-lg lg:p-space-xl rounded-xl shadow-sm flex flex-col gap-space-sm">
            <div className="w-11 h-11 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">info</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              General Destination Information
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Both Makkah and Madinah operate on Arabia Standard Time (AST,
              UTC+3). Arabic is the official language, with English widely
              spoken across sanctuary hotels, clinics, and concierge desks.
            </p>
          </div>
          <div className="bg-surface-container-lowest p-space-lg lg:p-space-xl rounded-xl shadow-sm flex flex-col gap-space-sm">
            <div className="w-11 h-11 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-container">
              <span className="material-symbols-outlined">calendar_month</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              Travel Considerations
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Cooler months (November to February) offer mild daytime
              temperatures. Ensure your Nusuk permits for Umrah and Rawdah
              visits are arranged in advance, and observe Ihram boundaries
              before crossing the Miqat.
            </p>
          </div>
          <div className="bg-surface-container-lowest p-space-lg lg:p-space-xl rounded-xl shadow-sm flex flex-col gap-space-sm">
            <div className="w-11 h-11 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">train</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              Accommodation &amp; Transportation
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              We partner with sanctuary-facing 5-star hotels steps from the
              Haram courtyards. Intercity travel between Makkah and Madinah is
              seamlessly connected via the Haramain High-Speed Rail in just over
              two hours.
            </p>
          </div>
          <div className="bg-surface-container-lowest p-space-lg lg:p-space-xl rounded-xl shadow-sm flex flex-col gap-space-sm">
            <div className="w-11 h-11 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-container">
              <span className="material-symbols-outlined">water_drop</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary">
              Visitor Guidance
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
              Maintain modest, breathable attire suitable for warm climates and
              mosque etiquette. Stay well hydrated with Zamzam water available
              throughout both sanctuaries, and wear comfortable footwear for
              courtyard walks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
