export default function FinalCta() {
  return (
    <section className="w-full py-20 lg:py-28 bg-primary-container text-on-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg
          className="w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <pattern
            height="16"
            id="girih-cta"
            patternUnits="userSpaceOnUse"
            width="16"
          >
            <path
              d="M8 0 L16 8 L8 16 L0 8 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.3"
            ></path>
            <circle cx="8" cy="8" fill="currentColor" r="1.2"></circle>
          </pattern>
          <rect fill="url(#girih-cta)" height="100%" width="100%"></rect>
        </svg>
      </div>
      <div className="max-w-4xl mx-auto px-margin text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-lowest/10 backdrop-blur-md rounded border border-secondary-fixed/30 mb-6">
          <span className="material-symbols-outlined text-[16px] text-secondary-fixed">
            handshake
          </span>
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed font-semibold">
            Your Sacred Partner
          </span>
        </div>
        <h2 className="font-headline-xl text-headline-xl text-on-primary mb-6">
          Let Us Help You Plan Your Pilgrimage.
        </h2>
        <p className="font-body-lg text-body-lg text-primary-fixed leading-relaxed mb-10 max-w-2xl mx-auto">
          Speak with our dedicated pilgrimage advisory team to learn more about
          our services, customized group itineraries, and available packages for
          Hajj and Umrah.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            className="w-full sm:w-auto px-8 py-4 bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md rounded hover:bg-secondary-fixed-dim transition-all shadow-lg flex items-center justify-center gap-2"
            href="#"
          >
            <span>Contact Our Team</span>
            <span className="material-symbols-outlined text-[18px]">mail</span>
          </a>
          <a
            className="w-full sm:w-auto px-8 py-4 bg-surface-container-lowest/10 backdrop-blur-md text-on-primary font-label-md text-label-md rounded hover:bg-surface-container-lowest/20 transition-all border border-on-primary/20 flex items-center justify-center gap-2"
            href="#"
          >
            <span>Explore Packages</span>
            <span className="material-symbols-outlined text-[18px]">
              explore
            </span>
          </a>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-primary-fixed">
          <a
            className="flex items-center gap-2 hover:text-on-primary transition-colors font-body-sm text-body-sm"
            href="#"
          >
            <span className="material-symbols-outlined text-[20px] text-secondary-fixed">
              chat
            </span>
            <span>WhatsApp Concierge: +966 50 123 4567</span>
          </a>
          <span className="hidden sm:inline text-primary-fixed-dim/40">•</span>
          <a
            className="flex items-center gap-2 hover:text-on-primary transition-colors font-body-sm text-body-sm"
            href="#"
          >
            <span className="material-symbols-outlined text-[20px] text-secondary-fixed">
              call
            </span>
            <span>Ground Assistance: +966 12 555 8899</span>
          </a>
        </div>
      </div>
    </section>
  );
}
