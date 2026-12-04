import { useState } from "react";

export default function FaqPreview() {
  const [openFaq, setOpenFaq] = useState({});
  const toggleFaq = (i) => setOpenFaq((o) => ({ ...o, [i]: !o[i] }));
  return (
    <section className="w-full max-w-7xl mx-auto px-margin pb-space-xl">
      <div className="text-center max-w-3xl mx-auto mb-space-xl">
        <span className="text-label-md font-label-md uppercase tracking-widest text-secondary block mb-space-xs">
          Guidance &amp; Answers
        </span>
        <h2 className="text-headline-xl font-headline-xl text-primary">
          Frequently Asked Questions
        </h2>
        <p className="text-body-md font-body-md text-on-surface-variant mt-space-xs">
          Common inquiries from pilgrims preparing to embark on their sacred
          journeys.
        </p>
      </div>
      <div
        className="max-w-4xl mx-auto flex flex-col gap-space-sm"
        id="faq-accordion"
      >
        <div className="bg-surface-container-lowest rounded shadow-sm overflow-hidden">
          <button
            className="w-full py-space-md px-space-lg flex items-center justify-between text-left font-headline-sm text-headline-sm text-primary hover:bg-surface-container-low transition-colors"
            onClick={() => toggleFaq(0)}
            aria-expanded={!!openFaq[0]}
          >
            <span>What is included in a GreenGrass pilgrimage package?</span>
            <span
              className="material-symbols-outlined text-secondary transition-transform duration-200"
              style={{
                transform: openFaq[0] ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              expand_more
            </span>
          </button>
          <div
            className={`faq-content px-space-lg pb-space-md text-body-md font-body-md text-on-surface-variant leading-relaxed ${openFaq[0] ? "" : "hidden"}`}
          >
            Standard packages typically include vetted hotel accommodations in
            Makkah and Madinah, air-conditioned inter-city transportation
            (coaches or Haramain High-Speed Train), official e-visa processing,
            accredited scholar guidance, airport meet-and-assist, and guided
            historical Ziyarat tours. Specific tier options detail meal plans
            and room proximity.
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded shadow-sm overflow-hidden">
          <button
            className="w-full py-space-md px-space-lg flex items-center justify-between text-left font-headline-sm text-headline-sm text-primary hover:bg-surface-container-low transition-colors"
            onClick={() => toggleFaq(1)}
            aria-expanded={!!openFaq[1]}
          >
            <span>
              Are international flights included in the listed prices?
            </span>
            <span
              className="material-symbols-outlined text-secondary transition-transform duration-200"
              style={{
                transform: openFaq[1] ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              expand_more
            </span>
          </button>
          <div
            className={`faq-content px-space-lg pb-space-md text-body-md font-body-md text-on-surface-variant leading-relaxed ${openFaq[1] ? "" : "hidden"}`}
          >
            Our base guideline packages outline land arrangements to allow
            pilgrims maximum flexibility with regional departures and loyalty
            air miles. However, we provide complete flight-inclusive packages
            upon request through our IATA-accredited ticketing team from the UK,
            USA, Canada, and global departure hubs.
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded shadow-sm overflow-hidden">
          <button
            className="w-full py-space-md px-space-lg flex items-center justify-between text-left font-headline-sm text-headline-sm text-primary hover:bg-surface-container-low transition-colors"
            onClick={() => toggleFaq(2)}
            aria-expanded={!!openFaq[2]}
          >
            <span>
              How do I register for Hajj or Umrah with GreenGrass Travels?
            </span>
            <span
              className="material-symbols-outlined text-secondary transition-transform duration-200"
              style={{
                transform: openFaq[2] ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              expand_more
            </span>
          </button>
          <div
            className={`faq-content px-space-lg pb-space-md text-body-md font-body-md text-on-surface-variant leading-relaxed ${openFaq[2] ? "" : "hidden"}`}
          >
            Simply submit an inquiry via our online form or contact our
            concierge via WhatsApp. An advisor will review your preferred dates,
            group size, and tier requirements. For Hajj, we assist you
            step-by-step with the mandatory Nusuk Hajj platform profile setup
            and package reservation.
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded shadow-sm overflow-hidden">
          <button
            className="w-full py-space-md px-space-lg flex items-center justify-between text-left font-headline-sm text-headline-sm text-primary hover:bg-surface-container-low transition-colors"
            onClick={() => toggleFaq(3)}
            aria-expanded={!!openFaq[3]}
          >
            <span>Can I travel with elderly parents or young children?</span>
            <span
              className="material-symbols-outlined text-secondary transition-transform duration-200"
              style={{
                transform: openFaq[3] ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              expand_more
            </span>
          </button>
          <div
            className={`faq-content px-space-lg pb-space-md text-body-md font-body-md text-on-surface-variant leading-relaxed ${openFaq[3] ? "" : "hidden"}`}
          >
            Yes, absolutely. We curate family-specific packages with adjoining
            suites, private transport, and dedicated wheelchair assistance for
            Tawaf and Sa'i. Our ground concierges are trained to accommodate
            special dietary and medical requirements.
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded shadow-sm overflow-hidden">
          <button
            className="w-full py-space-md px-space-lg flex items-center justify-between text-left font-headline-sm text-headline-sm text-primary hover:bg-surface-container-low transition-colors"
            onClick={() => toggleFaq(4)}
            aria-expanded={!!openFaq[4]}
          >
            <span>Are flexible payment plans available?</span>
            <span
              className="material-symbols-outlined text-secondary transition-transform duration-200"
              style={{
                transform: openFaq[4] ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              expand_more
            </span>
          </button>
          <div
            className={`faq-content px-space-lg pb-space-md text-body-md font-body-md text-on-surface-variant leading-relaxed ${openFaq[4] ? "" : "hidden"}`}
          >
            Yes. For early registrations—particularly Hajj and Ramadan Umrah—we
            provide structured milestone payment schedules without interest,
            allowing pilgrims to budget with complete ease before final travel
            documents are issued.
          </div>
        </div>
      </div>
      <div className="text-center mt-space-lg">
        <a
          className="inline-flex items-center gap-space-xs text-primary font-label-md text-label-md hover:text-secondary transition-colors"
          href="#quick-enquiry"
        >
          <span>Have another question? Speak to our advisors directly</span>
          <span className="material-symbols-outlined text-[18px]">
            arrow_forward
          </span>
        </a>
      </div>
    </section>
  );
}
