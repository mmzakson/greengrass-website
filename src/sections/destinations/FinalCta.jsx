import SiteLink from "../../components/SiteLink";

export default function FinalCta() {
  return (
    <section className="w-full py-16 lg:py-24 bg-primary text-on-primary relative overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full text-on-primary opacity-5 pointer-events-none"
        fill="none"
        viewBox="0 0 400 200"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="50"
          cy="100"
          r="80"
          stroke="currentColor"
          strokeWidth="1"
        ></circle>
        <circle
          cx="350"
          cy="100"
          r="80"
          stroke="currentColor"
          strokeWidth="1"
        ></circle>
        <path
          d="M200 20L220 80L280 80L230 115L250 175L200 140L150 175L170 115L120 80L180 80L200 20Z"
          stroke="currentColor"
          strokeWidth="1"
        ></path>
      </svg>
      <div className="relative z-10 max-w-[1280px] mx-auto px-gutter-mobile lg:px-margin text-center flex flex-col items-center gap-space-md">
        <span className="font-label-sm text-label-sm uppercase tracking-[0.2em] text-secondary-fixed">
          Begin Your Sacred Journey
        </span>
        <h2 className="font-headline-xl text-headline-xl text-on-primary max-w-2xl">
          Planning Your Journey to the Holy Lands?
        </h2>
        <p className="font-body-lg text-body-lg text-on-primary/85 max-w-xl">
          Explore our Hajj and Umrah packages or contact our team for
          assistance.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-space-md pt-space-sm">
          <SiteLink
            to="hajj-and-umrah-packages"
            className="inline-flex items-center justify-center bg-secondary-fixed hover:bg-secondary-container text-on-secondary-fixed font-label-md text-label-md px-space-xl py-3.5 rounded-lg transition-all shadow-md"
          >
            Explore Packages
          </SiteLink>
          <SiteLink
            to="contact-us"
            className="inline-flex items-center justify-center bg-surface/10 hover:bg-surface/20 text-on-primary font-label-md text-label-md px-space-xl py-3.5 rounded-lg transition-all backdrop-blur-sm"
          >
            Contact Our Team
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
