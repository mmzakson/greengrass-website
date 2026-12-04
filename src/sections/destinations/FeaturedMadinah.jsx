import SiteLink from "../../components/SiteLink";

export default function FeaturedMadinah() {
  return (
    <section className="w-full py-16 lg:py-24 bg-surface">
      <div className="max-w-[1280px] mx-auto px-gutter-mobile lg:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-space-md">
            <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-secondary">
              03 / City of the Prophet
            </span>
            <h2 className="font-headline-xl text-headline-xl text-primary">
              Madinah
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              The radiant city that welcomed the Prophet Muhammad (peace be upon
              him) and became the cradle of the early Islamic community.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              Known for its palpable serenity and gentle hospitality, Madinah
              offers pilgrims a deeply reflective sanctuary. Praying in Masjid
              an-Nabawi and visiting the Rawdah ash-Sharifah are among the most
              cherished moments of any pilgrimage.
            </p>
            <div className="bg-surface-container-low p-space-lg rounded-xl shadow-sm flex flex-col gap-space-sm mt-space-xs">
              <span className="font-label-md text-label-md text-primary">
                Key Sacred Locations
              </span>
              <div className="flex flex-wrap gap-space-sm">
                <span className="bg-surface-container-lowest px-space-md py-1.5 rounded-lg font-label-sm text-label-sm text-on-surface">
                  Masjid an-Nabawi
                </span>
                <span className="bg-surface-container-lowest px-space-md py-1.5 rounded-lg font-label-sm text-label-sm text-on-surface">
                  Rawdah ash-Sharifah
                </span>
                <span className="bg-surface-container-lowest px-space-md py-1.5 rounded-lg font-label-sm text-label-sm text-on-surface">
                  Quba Mosque
                </span>
                <span className="bg-surface-container-lowest px-space-md py-1.5 rounded-lg font-label-sm text-label-sm text-on-surface">
                  Jannat al-Baqi
                </span>
              </div>
            </div>
            <div className="pt-space-sm">
              <SiteLink
                to="hajj-and-umrah-packages"
                className="inline-flex items-center gap-space-sm bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md px-space-lg py-3 rounded-lg transition-all shadow-md"
              >
                <span>Explore Madinah</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </SiteLink>
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative rounded-xl overflow-hidden shadow-xl aspect-[16/10] lg:aspect-[4/3] bg-surface-container">
              <img
                className="w-full h-full object-cover"
                data-alt="Masjid an-Nabawi in Madinah featuring the iconic Green Dome and open shading umbrellas in the courtyard at golden hour, warm ivory marble and deep emerald tones, serene spiritual atmosphere, high-resolution architectural photography"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1pYWj94UsHEC8wrqiCnf_NRms7VXR2xxvdRG05XVsl7qzMzTNEf3_DEfmIMVsJ1NnQeFqF2fM7FDljVq9nYpXJ5GMxEw_y0U0CN5WBYLSeoLvcnojrn-Po4lzRTjseI9tjld-Sc1hIOlXxsnQlBGdC0dK5aw0GvQ7cnXYZpuIBeYd33LblWnnY2uxNgb9h4dabV-iydzvkabZaLg9Qe9fOPe6C6gkcD6oVK5dDKQ"
              />
              <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-md px-space-md py-1.5 rounded-lg shadow-sm">
                <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
                  Al-Munawwarah
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
