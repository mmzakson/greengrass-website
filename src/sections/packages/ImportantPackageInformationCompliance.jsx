export default function ImportantPackageInformationCompliance() {
  return (
    <section className="w-full max-w-7xl mx-auto px-margin py-space-xl">
      <div className="bg-surface-container p-space-lg lg:p-space-xl rounded">
        <div className="flex flex-col md:flex-row items-start gap-space-lg">
          <div className="p-space-md bg-surface-container-lowest rounded text-secondary flex-shrink-0">
            <span className="material-symbols-outlined text-[32px]">info</span>
          </div>
          <div className="flex flex-col gap-space-sm">
            <h3 className="text-headline-md font-headline-md text-primary">
              Essential Travel Notes &amp; Regulatory Compliance
            </h3>
            <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
              All pilgrimage itineraries comply strictly with regulations set
              forth by the Saudi Ministry of Hajj &amp; Umrah and the General
              Authority of Civil Aviation (GACA). Early registration ensures
              preferred proximity allocations in Makkah and Madinah.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md mt-space-sm">
              <div className="bg-surface-container-lowest p-space-md rounded">
                <span className="text-label-md font-label-md text-primary block mb-1">
                  Flight Arrangements
                </span>
                <p className="text-body-sm font-body-sm text-on-surface-variant">
                  Direct and single-stop flights available from major global
                  gateways with scheduled airport transfers included.
                </p>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded">
                <span className="text-label-md font-label-md text-primary block mb-1">
                  Passport &amp; Health
                </span>
                <p className="text-body-sm font-body-sm text-on-surface-variant">
                  Passports must possess at least 6 months validity from
                  departure. Required ACWY Meningitis vaccines coordinated
                  easily.
                </p>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded">
                <span className="text-label-md font-label-md text-primary block mb-1">
                  Nusuk Platform Synchronization
                </span>
                <p className="text-body-sm font-body-sm text-on-surface-variant">
                  Our operations team ensures smooth registration and
                  appointment synchronization directly through official Nusuk
                  channels.
                </p>
              </div>
            </div>
            <div className="pt-space-xs text-body-sm font-body-sm text-on-surface-variant italic">
              Disclaimer: Package pricing is subject to foreign exchange
              fluctuations, seasonal flight rates, and official Nusuk platform
              availability until formal booking verification.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
