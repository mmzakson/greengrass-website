import { useState } from "react";

export default function QuickEnquiry() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitted(true);
    setTimeout(() => form.reset(), 1000);
  };
  return (
    <section
      className="w-full bg-primary-container text-on-primary py-space-xl lg:py-24 relative overflow-hidden"
      id="quick-enquiry"
    >
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fed88b_1px,transparent_1px)] [background-size:24px_24px]"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          {/* <div className="lg:col-span-6 flex flex-col gap-space-md">
            <div className="inline-flex items-center gap-space-xs self-start px-space-md py-1 rounded bg-secondary/30 text-secondary-fixed text-label-sm font-label-sm uppercase tracking-wider">
              Personalised Concierge
            </div>
            <h2 className="text-display-lg font-display-lg text-on-primary">
              Ready to Begin Your Sacred Journey?
            </h2>
            <p className="text-body-lg font-body-lg text-primary-fixed-dim leading-relaxed">
              Speak directly with our dedicated pilgrimage advisory team. We
              will guide you through custom dates, hotel allocations, and
              verified packages tailored to your intention.
            </p>
            <div className="flex flex-col gap-space-md mt-space-sm">
              <div className="flex items-center gap-space-md">
                <div className="w-12 h-12 rounded bg-surface-container/10 flex items-center justify-center text-secondary-fixed">
                  <span className="material-symbols-outlined text-[24px]">
                    call
                  </span>
                </div>
                <div>
                  <span className="text-label-sm font-label-sm text-primary-fixed block">
                    Direct Advisory Line
                  </span>{" "}
                  <span className="text-title-md font-title-md text-on-primary">
                    +966 12 555 8899 / +44 20 7946 0912
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-space-md">
                <div className="w-12 h-12 rounded bg-surface-container/10 flex items-center justify-center text-secondary-fixed">
                  <span className="material-symbols-outlined text-[24px]">
                    chat
                  </span>
                </div>
                <div>
                  <span className="text-label-sm font-label-sm text-primary-fixed block">
                    WhatsApp Concierge Desk
                  </span>{" "}
                  <span className="text-title-md font-title-md text-on-primary">
                    +966 50 123 4567 (24/7 Available)
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-space-md">
                <div className="w-12 h-12 rounded bg-surface-container/10 flex items-center justify-center text-secondary-fixed">
                  <span className="material-symbols-outlined text-[24px]">
                    location_on
                  </span>
                </div>
                <div>
                  <span className="text-label-sm font-label-sm text-primary-fixed block">
                    Offices
                  </span>{" "}
                  <span className="text-title-md font-title-md text-on-primary">
                    Makkah Clock Tower • London Central
                  </span>
                </div>
              </div>
            </div>
          </div> */}
          <div className="lg:col-span-6">
            <div className="bg-surface-container-lowest text-on-surface p-space-lg lg:p-space-xl rounded shadow-xl">
              <div className="mb-space-md">
                <h3 className="text-headline-md font-headline-md text-primary">
                  Enquire About a Package
                </h3>
                <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                  Complete your details below and a senior pilgrimage consultant
                  will contact you within 24 hours.
                </p>
              </div>
              <form
                className="flex flex-col gap-space-md"
                id="pilgrimage-enquiry-form"
                onSubmit={handleSubmit}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  <div>
                    <label
                      className="block text-label-md font-label-md text-on-surface mb-1"
                      htmlFor="enq-name"
                    >
                      Full Name *
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded bg-surface-container-low text-body-md font-body-md focus:bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary/20"
                      id="enq-name"
                      placeholder="e.g. Ibrahim Al-Mansoor"
                      required
                      type="text"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-label-md font-label-md text-on-surface mb-1"
                      htmlFor="enq-email"
                    >
                      Email Address *
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded bg-surface-container-low text-body-md font-body-md focus:bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary/20"
                      id="enq-email"
                      placeholder="ibrahim@example.com"
                      required
                      type="email"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  <div>
                    <label
                      className="block text-label-md font-label-md text-on-surface mb-1"
                      htmlFor="enq-phone"
                    >
                      Contact Number / WhatsApp *
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded bg-surface-container-low text-body-md font-body-md focus:bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary/20"
                      id="enq-phone"
                      placeholder="+44 7123 456789"
                      required
                      type="tel"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-label-md font-label-md text-on-surface mb-1"
                      htmlFor="enq-package"
                    >
                      Package of Interest *
                    </label>
                    <select
                      className="w-full px-space-md py-2.5 rounded bg-surface-container-low text-body-md font-body-md focus:bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary/20 text-on-surface"
                      id="enq-package"
                      required
                    >
                      <option value="Hajj 1446H Standard">
                        Hajj 1446H Standard Package
                      </option>
                      <option value="Hajj 1446H Premium VIP">
                        Hajj 1446H Premium VIP Package
                      </option>
                      <option value="Hajj 1446H Economy">
                        Hajj 1446H Economy Package
                      </option>
                      <option value="Ramadan Last 10 Nights">
                        Ramadan Last 10 Blessed Nights
                      </option>
                      <option value="Ramadan Full Month">
                        Ramadan Full Month Umrah
                      </option>
                      <option value="Standard Year-Round Umrah">
                        Standard Year-Round Umrah
                      </option>
                      <option value="Family Umrah Custom">
                        Family &amp; Elder Umrah
                      </option>
                      <option value="Group / Mosque Delegation">
                        Group / Community Delegation
                      </option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  <div>
                    <label
                      className="block text-label-md font-label-md text-on-surface mb-1"
                      htmlFor="enq-pax"
                    >
                      Number of Pilgrims
                    </label>
                    <select
                      className="w-full px-space-md py-2.5 rounded bg-surface-container-low text-body-md font-body-md focus:bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary/20 text-on-surface"
                      id="enq-pax"
                      defaultValue="2"
                    >
                      <option value="1">1 Pilgrim (Solo)</option>
                      <option value="2">2 Pilgrims (Couple)</option>
                      <option value="3-4">3 - 4 Pilgrims (Family)</option>
                      <option value="5-10">
                        5 - 10 Pilgrims (Extended Group)
                      </option>
                      <option value="10+">10+ Delegations / Community</option>
                    </select>
                  </div>
                  <div>
                    <label
                      className="block text-label-md font-label-md text-on-surface mb-1"
                      htmlFor="enq-date"
                    >
                      Intended Travel Period
                    </label>
                    <input
                      className="w-full px-space-md py-2.5 rounded bg-surface-container-low text-body-md font-body-md focus:bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary/20"
                      id="enq-date"
                      placeholder="e.g. Zul Hijjah 1446H / Ramadan"
                      type="text"
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="block text-label-md font-label-md text-on-surface mb-1"
                    htmlFor="enq-notes"
                  >
                    Special Requests / Dietary / Elder Support
                  </label>
                  <textarea
                    className="w-full px-space-md py-2 rounded bg-surface-container-low text-body-md font-body-md focus:bg-surface-container-lowest outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                    id="enq-notes"
                    placeholder="Tell us if you require wheelchair support, adjoining rooms, or specific scholar guidance..."
                    rows={2}
                  />
                </div>
                <div
                  id="enquiry-success"
                  role="status"
                  className={`p-space-sm bg-surface-container text-primary text-body-sm font-body-sm rounded text-center ${submitted ? "" : "hidden"}`}
                >
                  ✓ Thank you. Your pilgrimage enquiry has been recorded. Our
                  concierge team will reach out shortly.
                </div>
                <button
                  className="w-full py-3 bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed rounded text-label-md font-label-md transition-colors shadow-md mt-1 font-bold"
                  type="submit"
                >
                  Submit Formal Enquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
