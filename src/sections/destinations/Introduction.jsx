export default function Introduction() {
  return (
    <section className="w-full py-16 lg:py-24 bg-surface">
      <div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-secondary">
              01 / The Twin Sanctuaries
            </span>
            <h2 className="font-headline-xl text-headline-xl text-primary">
              A Journey Anchored in Devotion and Heritage
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              For every pilgrim, the lands of Makkah Al-Mukarramah and Madinah
              Al-Munawwarah represent the spiritual heart of Islam. From the
              ancient precincts of Masjid al-Haram to the tranquil courtyards of
              Masjid an-Nabawi, each destination carries centuries of prophetic
              history and living devotion.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Whether you are performing the rites of Hajj or embarking on a
              contemplative Umrah, understanding the geography and significance
              of these sacred places deepens every prayer, step, and moment of
              reflection.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md pt-space-md">
              <div className="bg-surface-container-low p-space-md rounded-xl">
                <span className="font-headline-md text-headline-md text-primary block">
                  2
                </span>{" "}
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Holy Sanctuaries
                </span>
              </div>
              <div className="bg-surface-container-low p-space-md rounded-xl">
                <span className="font-headline-md text-headline-md text-primary block">
                  450 km
                </span>{" "}
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Haramain Rail Link
                </span>
              </div>
              <div className="bg-surface-container-low p-space-md rounded-xl">
                <span className="font-headline-md text-headline-md text-primary block">
                  12+
                </span>{" "}
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Historic Ziyarat Sites
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-xl overflow-hidden shadow-xl aspect-[4/3] bg-surface-container">
              <img
                className="w-full h-full object-cover"
                data-alt="Serene architectural detail of Islamic marble arches and warm lantern light in a quiet sanctuary courtyard at dawn, soft warm ivory and deep emerald shadows, contemplative mood, refined minimalist editorial photography"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuANXonLeShisRaZXPvs7quYnenlNHIkN6XHCOFtnlrwXERMDLpZTPN9x52Ql5DGbXbnr_jQpRIB7pGkzTnAsVFJRt83Xx-FIqXsESzkJHIW41W2hhCJHAgMXeyDyfjDNaMGOZe14OOgdRTuZTkv_9f8eX72-fLWLi_Vn1CgCYa50LI40B7oyPFHvxop6G44qEiv-1VCfVUL5VKGZOvYnCyq8uW9IPRHjd-msyvmTKE"
              />
            </div>
            <div className="hidden sm:flex items-center gap-space-sm bg-surface-container-lowest p-space-md rounded-xl shadow-md -mt-8 ml-6 relative z-10 max-w-xs">
              <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined">auto_awesome</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface">
                Curated Ziyarat itineraries guided by knowledgeable scholars.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
