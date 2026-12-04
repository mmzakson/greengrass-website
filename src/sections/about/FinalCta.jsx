import SiteLink from "../../components/SiteLink";

export default function FinalCta() {
  return (
    <section className="w-full py-20 lg:py-24 bg-primary-container text-on-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none text-secondary-fixed flex items-center justify-center">
        <svg
          className="w-[40rem] h-[40rem]"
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
        </svg>
      </div>
      <div className="max-w-4xl mx-auto px-gutter text-center relative z-10 flex flex-col items-center gap-space-md">
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed">
          Begin Your Journey
        </span>
        <h2 className="font-headline-xl text-headline-xl text-on-primary">
          Planning Your Journey to the Holy Lands?
        </h2>
        <p className="font-body-lg text-body-lg text-on-primary/90 max-w-2xl">
          Explore our pilgrimage packages or speak to our team to learn how we
          can assist you.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-space-md pt-space-sm">
          <SiteLink
            to="hajj-and-umrah-packages"
            className="inline-flex items-center justify-center px-space-lg py-3 rounded-lg bg-secondary-fixed hover:bg-secondary-fixed-dim text-on-secondary-fixed font-label-md text-label-md transition-all shadow-md"
          >
            Explore Packages
          </SiteLink>
          <SiteLink
            to="contact-us"
            className="inline-flex items-center justify-center px-space-lg py-3 rounded-lg bg-surface-container-lowest hover:bg-surface-container-low text-primary font-label-md text-label-md transition-all shadow-md"
          >
            Contact Our Team
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
