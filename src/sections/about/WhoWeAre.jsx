import SiteLink from "../../components/SiteLink";

export default function WhoWeAre() {
  return (
    <section className="w-full py-20 lg:py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-space-md">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              Who We Are
            </span>
            <h2 className="font-headline-xl text-headline-xl text-primary">
              A Travel Partner for Your Sacred Journey
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              GreenGrass Travels &amp; Tours Ltd is a dedicated pilgrimage
              travel agency committed to serving Muslims embarking on the
              spiritual journeys of a lifetime.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Specialising exclusively in Hajj, Umrah, and Islamic heritage
              travel, we combine meticulous logistical planning with
              compassionate, knowledgeable guidance. From visa processing and
              flights to accommodation near the Haramain and on-the-ground
              support, every detail is arranged so you can focus wholeheartedly
              on your worship.
            </p>
            <div className="pt-space-sm">
              <SiteLink
                to="services"
                className="inline-flex items-center gap-space-sm px-space-lg py-3 rounded-lg bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md transition-all shadow-md"
              >
                <span>Explore Our Services</span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </SiteLink>
            </div>
          </div>
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-xl overflow-hidden shadow-xl bg-surface-container-lowest p-space-sm">
              <img
                className="w-full aspect-[3/2] object-cover rounded-lg"
                data-alt="Serene photograph of Muslim pilgrims in Makkah walking together near the grand arches of Masjid al-Haram, soft morning light, warm ivory and deep emerald tones, dignified and peaceful atmosphere, editorial travel photography"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcTrNWY-92erg1xMvnEUaUL9BgBd5-3PPmeoufSliTC_yUvL8_YKCVryBbMMVatWR0NHN9bekzHrqpm2HrmXhLJcl9nDTsklIOCVWnAYlGHoe3_64q8MpkBajq7YhkRRsqXHd8YbyGQx65rqIEOLnsHfycCzHzhX5SY2xH2wMkRk_JAQ5wGGX9aNnil0OiDY7RZSW27OMPgWwSJVdQhOgmlu-592EGF3YoI3pRR1M"
              />
            </div>
            <div className="hidden sm:flex items-center gap-space-md bg-surface-container-lowest p-space-md rounded-xl shadow-lg -mt-10 ml-6 relative z-10 max-w-xs">
              <div className="w-12 h-12 rounded-lg bg-primary-container text-secondary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]">
                  mosque
                </span>
              </div>
              <div>
                <div className="font-headline-sm text-headline-sm text-primary">
                  Dedicated Care
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  Tailored Hajj &amp; Umrah arrangements
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
