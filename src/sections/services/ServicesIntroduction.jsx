export default function ServicesIntroduction() {
  return (
    <section className="w-full py-16 lg:py-24 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-2 text-secondary mb-3">
              <span className="material-symbols-outlined text-[18px]">
                star_rate
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest font-semibold">
                Devotion, Comfort &amp; Dignity
              </span>
            </div>
            <h2 className="font-headline-xl text-headline-xl text-primary mb-6">
              Supporting Your Journey Every Step of the Way.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mb-6">
              A pilgrimage to Makkah al-Mukarramah and Al-Madinah al-Munawwarah
              is an encounter of a lifetime—a profound spiritual calling
              requiring peace of mind, unhurried contemplation, and absolute
              clarity.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-8">
              GreenGrass Travels &amp; Tours relieves the burden of complex
              transit logistics, governmental authorizations, and high-season
              hotel bookings. By uniting meticulous logistical engineering with
              traditional Muslim hospitality, we safeguard your energy so your
              focus rests solely on worship, repentance, and connection at the
              House of Allah.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-5 rounded bg-surface-container-low shadow-sm flex flex-col justify-center">
                <span className="font-headline-lg text-headline-lg text-primary font-bold">
                  15+
                </span>
                <span className="font-label-md text-label-md text-on-surface mt-1">
                  Years Guiding Pilgrims
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Unbroken institutional trust
                </span>
              </div>
              <div className="p-5 rounded bg-surface-container-low shadow-sm flex flex-col justify-center">
                <span className="font-headline-lg text-headline-lg text-secondary font-bold">
                  45,000+
                </span>
                <span className="font-label-md text-label-md text-on-surface mt-1">
                  Blessed Journeys
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Hajj &amp; Umrah pilgrims served
                </span>
              </div>
              <div className="p-5 rounded bg-surface-container-low shadow-sm flex flex-col justify-center">
                <div className="flex items-center gap-1.5 text-primary">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: '"FILL" 1' }}
                  >
                    hotel_class
                  </span>
                  <span className="font-label-md text-label-md uppercase tracking-wider font-bold">
                    Official
                  </span>
                </div>
                <span className="font-label-md text-label-md text-on-surface mt-1">
                  Nusuk Partner
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Direct Saudi platform integration
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-lg overflow-hidden bg-surface-container-lowest shadow-xl p-3">
              <div className="relative w-full h-[420px] rounded overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  data-alt="Serene composition of an elderly pilgrim and a young pilgrim praying peacefully inside Masjid al-Nabawi in Madinah. The sun streams softly through ornate wooden lattice windows onto plush patterned carpets, emitting tranquil green and champagne tones, evoking serenity and generational worship."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDm92AIRlf6X4PicsA0ejF5foz4a7Jrk1eUICrFxtLkoW4Hyk_UEswM6ES8GO1yd7fEwSQvtpJh5c1WZ6SW_ImxdkYokCKxRHefElJBTECJqFfMinZWtHMo6lO9ngwgPqlHTsvqmZuDYlZa1nMmz_vTKC9YeJC_BrySLORkjK2tyF56bTxEXVMffHFVbcZk7jlt3593h_lmWl4dyOlqdtO6Rekkp5We41VGH7hyGI"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-on-primary">
                  <p className="font-headline-sm text-headline-sm italic text-secondary-fixed mb-1">
                    “And announce to the people the Hajj...”
                  </p>
                  <p className="font-label-sm text-label-sm text-surface-container-lowest/80 tracking-wider uppercase">
                    — Surah Al-Hajj [22:27]
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
