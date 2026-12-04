import { useState } from "react";

export default function FaqPreview() {
  const [openFaq, setOpenFaq] = useState({});
  const toggleFaq = (i) => setOpenFaq((o) => ({ ...o, [i]: !o[i] }));
  return (
    <section className="w-full py-margin bg-surface">
      <div className="max-w-4xl mx-auto px-gutter">
        <div className="flex flex-col items-center text-center mb-space-xl">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary font-semibold mb-space-xs">
            Clarity &amp; Assurance
          </span>
          <h2 className="font-headline-xl text-headline-xl text-primary font-medium tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
            Clear answers to the most common queries about pilgrimage planning
            and requirements.
          </p>
        </div>
        <div className="flex flex-col gap-space-sm" id="faq-accordion">
          <div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden">
            <button
              className="w-full p-space-md text-left flex items-center justify-between gap-space-sm faq-toggle group"
              type="button"
              onClick={() => toggleFaq(0)}
              aria-expanded={!!openFaq[0]}
            >
              <span className="font-headline-sm text-headline-sm text-primary text-[1.125rem]">
                How do I register for Hajj?
              </span>
              <span
                className="material-symbols-outlined text-secondary transition-transform duration-300 faq-icon"
                style={{
                  transform: openFaq[0] ? "rotate(180deg)" : "rotate(0deg)",
                }}
              >
                expand_more
              </span>
            </button>
            <div
              className={`faq-content px-space-md pb-space-md text-on-surface-variant font-body-sm text-body-sm leading-relaxed border-t border-surface-container pt-space-sm ${openFaq[0] ? "" : "hidden"}`}
            >
              Hajj registration for international pilgrims is processed
              officially via the Ministry of Hajj &amp; Umrah’s Nusuk platform.
              Our team provides step-by-step guidance to set up your profile,
              verify documentation, select your desired package tier, and
              complete all biometric verifications seamlessly.
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden">
            <button
              className="w-full p-space-md text-left flex items-center justify-between gap-space-sm faq-toggle group"
              type="button"
              onClick={() => toggleFaq(1)}
              aria-expanded={!!openFaq[1]}
            >
              <span className="font-headline-sm text-headline-sm text-primary text-[1.125rem]">
                How do I register for Umrah?
              </span>
              <span
                className="material-symbols-outlined text-secondary transition-transform duration-300 faq-icon"
                style={{
                  transform: openFaq[1] ? "rotate(180deg)" : "rotate(0deg)",
                }}
              >
                expand_more
              </span>
            </button>
            <div
              className={`faq-content px-space-md pb-space-md text-on-surface-variant font-body-sm text-body-sm leading-relaxed border-t border-surface-container pt-space-sm ${openFaq[1] ? "" : "hidden"}`}
            >
              Umrah visas are open year-round for international pilgrims. You
              can select any of our packages or request a custom itinerary. We
              issue electronic visas swiftly upon receipt of your passport
              details and confirm your Rawdah prayer appointments through the
              official Nusuk portal.
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden">
            <button
              className="w-full p-space-md text-left flex items-center justify-between gap-space-sm faq-toggle group"
              type="button"
              onClick={() => toggleFaq(2)}
              aria-expanded={!!openFaq[2]}
            >
              <span className="font-headline-sm text-headline-sm text-primary text-[1.125rem]">
                What is included in your packages?
              </span>
              <span
                className="material-symbols-outlined text-secondary transition-transform duration-300 faq-icon"
                style={{
                  transform: openFaq[2] ? "rotate(180deg)" : "rotate(0deg)",
                }}
              >
                expand_more
              </span>
            </button>
            <div
              className={`faq-content px-space-md pb-space-md text-on-surface-variant font-body-sm text-body-sm leading-relaxed border-t border-surface-container pt-space-sm ${openFaq[2] ? "" : "hidden"}`}
            >
              Our comprehensive packages typically include: hotel accommodation
              in close walking distance to the Haram courtyards, ground
              transportation in air-conditioned coaches or private GMCs, visa
              processing, daily breakfast/full-board dining as specified,
              verified scholar accompaniment, and guided historical Ziyarat
              tours.
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden">
            <button
              className="w-full p-space-md text-left flex items-center justify-between gap-space-sm faq-toggle group"
              type="button"
              onClick={() => toggleFaq(3)}
              aria-expanded={!!openFaq[3]}
            >
              <span className="font-headline-sm text-headline-sm text-primary text-[1.125rem]">
                What documents are required?
              </span>
              <span
                className="material-symbols-outlined text-secondary transition-transform duration-300 faq-icon"
                style={{
                  transform: openFaq[3] ? "rotate(180deg)" : "rotate(0deg)",
                }}
              >
                expand_more
              </span>
            </button>
            <div
              className={`faq-content px-space-md pb-space-md text-on-surface-variant font-body-sm text-body-sm leading-relaxed border-t border-surface-container pt-space-sm ${openFaq[3] ? "" : "hidden"}`}
            >
              You will need an original passport with at least 6 months validity
              remaining, standard passport-sized digital photos, proof of
              required vaccinations (such as Meningitis ACWY), and standard
              residency documents depending on your country of departure.
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden">
            <button
              className="w-full p-space-md text-left flex items-center justify-between gap-space-sm faq-toggle group"
              type="button"
              onClick={() => toggleFaq(4)}
              aria-expanded={!!openFaq[4]}
            >
              <span className="font-headline-sm text-headline-sm text-primary text-[1.125rem]">
                How do I enquire about a package?
              </span>
              <span
                className="material-symbols-outlined text-secondary transition-transform duration-300 faq-icon"
                style={{
                  transform: openFaq[4] ? "rotate(180deg)" : "rotate(0deg)",
                }}
              >
                expand_more
              </span>
            </button>
            <div
              className={`faq-content px-space-md pb-space-md text-on-surface-variant font-body-sm text-body-sm leading-relaxed border-t border-surface-container pt-space-sm ${openFaq[4] ? "" : "hidden"}`}
            >
              You can enquire directly via our online form, reach out to our
              WhatsApp Concierge, or phone our London and Makkah advisory desks.
              One of our dedicated pilgrimage advisors will provide a tailored
              quote and answer all your family's travel questions without
              obligation.
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden">
            <button
              className="w-full p-space-md text-left flex items-center justify-between gap-space-sm faq-toggle group"
              type="button"
              onClick={() => toggleFaq(5)}
              aria-expanded={!!openFaq[5]}
            >
              <span className="font-headline-sm text-headline-sm text-primary text-[1.125rem]">
                Can I travel with my family and elderly parents?
              </span>
              <span
                className="material-symbols-outlined text-secondary transition-transform duration-300 faq-icon"
                style={{
                  transform: openFaq[5] ? "rotate(180deg)" : "rotate(0deg)",
                }}
              >
                expand_more
              </span>
            </button>
            <div
              className={`faq-content px-space-md pb-space-md text-on-surface-variant font-body-sm text-body-sm leading-relaxed border-t border-surface-container pt-space-sm ${openFaq[5] ? "" : "hidden"}`}
            >
              Yes, family pilgrimages are our highest specialty. We arrange
              interconnecting rooms, courtyard-adjacent properties requiring
              minimal walking, private dedicated wheelchair attendants for Tawaf
              and Sa’i, and private transfers to ensure elderly parents and
              small children remain comfortable throughout.
            </div>
          </div>
        </div>
        <div className="mt-space-lg text-center">
          <a
            className="inline-flex items-center gap-space-xs font-label-md text-label-md text-primary font-semibold hover:text-secondary transition-colors"
            href="#"
          >
            <span>View All Frequently Asked Questions</span>
            <span className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
