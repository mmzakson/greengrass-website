export default function FinalCallToAction() {
  return (
    <section className="w-full py-space-xl bg-primary-container relative overflow-hidden text-on-primary">
      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-around">
        <svg
          className="w-96 h-96 text-secondary-fixed"
          fill="currentColor"
          viewBox="0 0 100 100"
        >
          <polygon points="50,0 63,38 100,50 63,62 50,100 37,62 0,50 37,38"></polygon>
        </svg>
        <svg
          className="w-96 h-96 text-secondary-fixed hidden lg:block"
          fill="currentColor"
          viewBox="0 0 100 100"
        >
          <polygon points="50,0 63,38 100,50 63,62 50,100 37,62 0,50 37,38"></polygon>
        </svg>
      </div>
      <div className="relative max-w-4xl mx-auto px-gutter text-center flex flex-col items-center gap-space-md z-10">
        <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed font-semibold">
          Begin Your Spiritual Passage
        </span>
        <h2 className="font-headline-xl text-headline-xl text-on-primary font-medium tracking-tight">
          Let Us Help You Prepare for Your Sacred Journey.
        </h2>
        <p className="font-body-lg text-body-lg text-inverse-on-surface/90 max-w-2xl font-light leading-relaxed">
          Speak with our dedicated pilgrimage advisory team to explore available
          Hajj and Umrah packages and begin planning your pilgrimage with peace
          of mind.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-space-md pt-space-xs">
          <a
            className="inline-flex items-center justify-center px-space-xl py-3.5 rounded bg-secondary-fixed text-primary font-label-md text-label-md font-bold hover:bg-secondary-fixed-dim transition-all shadow-md"
            href="#hajj-packages"
          >
            <span>Enquire About Hajj</span>
          </a>
          <a
            className="inline-flex items-center justify-center px-space-xl py-3.5 rounded bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-on-primary border border-surface-container-lowest/40 font-label-md text-label-md backdrop-blur-sm transition-all"
            href="#umrah-packages"
          >
            <span>Enquire About Umrah</span>
          </a>
        </div>
        <div className="pt-space-sm font-label-sm text-label-sm text-primary-fixed flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-secondary-fixed">
              check
            </span>
            No obligation enquiry
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-secondary-fixed">
              check
            </span>
            Official licensed guidance
          </span>
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px] text-secondary-fixed">
              check
            </span>
            Personalized family quotes
          </span>
        </div>
      </div>
    </section>
  );
}
