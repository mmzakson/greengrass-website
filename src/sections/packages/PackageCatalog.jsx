export default function PackageCatalog({ category, setCategory }) {
  return (
    <section
      className="w-full max-w-7xl mx-auto px-margin py-space-xl"
      id="packages-section"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg mb-space-lg">
        <div className="max-w-2xl">
          <span className="text-label-md font-label-md uppercase tracking-widest text-secondary block mb-space-xs">
            Tailored Spiritual Itineraries
          </span>
          <h2 className="text-headline-xl font-headline-xl text-primary">
            Find the Journey That Is Right for You
          </h2>
          <p className="text-body-md font-body-md text-on-surface-variant mt-space-sm leading-relaxed">
            Pilgrimage packages differ purposefully across proximity to the
            Grand Mosques, seasonal atmospheres, transit modalities, and
            resident scholar accompaniment. Select an intention below to review
            available dates and allocations.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-space-xs bg-surface-container p-1.5 rounded">
          <button
            onClick={() => setCategory("all")}
            className={`filter-btn px-space-md py-2 rounded text-label-sm font-label-sm transition-all ${category === "all" ? "bg-primary-container text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`}
            type="button"
          >
            All Packages
          </button>
          <button
            onClick={() => setCategory("hajj")}
            className={`filter-btn px-space-md py-2 rounded text-label-sm font-label-sm transition-all ${category === "hajj" ? "bg-primary-container text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`}
            type="button"
          >
            Hajj Packages
          </button>
          <button
            onClick={() => setCategory("umrah")}
            className={`filter-btn px-space-md py-2 rounded text-label-sm font-label-sm transition-all ${category === "umrah" ? "bg-primary-container text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`}
            type="button"
          >
            Umrah Packages
          </button>
          <button
            onClick={() => setCategory("ramadan")}
            className={`filter-btn px-space-md py-2 rounded text-label-sm font-label-sm transition-all ${category === "ramadan" ? "bg-primary-container text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`}
            type="button"
          >
            Ramadan Umrah
          </button>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-space-md py-space-sm px-space-md bg-surface-container-low rounded text-body-sm font-body-sm text-on-surface-variant mb-space-xl">
        <div className="flex items-center gap-space-sm">
          <span className="material-symbols-outlined text-[18px] text-secondary">
            tune
          </span>
          <span>
            Showing all verified allocations for <strong>1446H – 1447H</strong>
          </span>
        </div>
        <div className="flex items-center gap-space-md">
          <span className="text-label-sm font-label-sm text-on-surface">
            Transit: Air-Conditioned Coach &amp; Haramain Rail
          </span>
          <span className="hidden md:inline text-outline-variant">•</span>
          <span className="text-label-sm font-label-sm text-on-surface">
            Direct Ground Desk in Makkah &amp; Madinah
          </span>
        </div>
      </div>
      <div
        className="package-group mb-space-xl"
        id="hajj-wrapper"
        style={{
          display: category === "all" || category === "hajj" ? "block" : "none",
        }}
      >
        <div className="flex items-baseline justify-between mb-space-lg">
          <div>
            <h3 className="text-headline-lg font-headline-lg text-primary">
              Hajj Packages
            </h3>
            <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
              Licensed, strictly compliant, and spiritually guided packages for
              1446H / 2026.
            </p>
          </div>
          <span className="text-label-sm font-label-sm uppercase tracking-wider text-secondary px-space-sm py-1 bg-surface-container rounded hidden sm:inline-block">
            Official Nusuk System Quotas
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          <div className="flex flex-col bg-surface-container-lowest rounded shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
            <div className="relative w-full h-52 overflow-hidden bg-surface-container">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                data-alt="Dignified aerial view of pilgrims in white Ihram walking in harmony at the Mina valley tent encampments during morning golden light, atmospheric, respectful documentary photography."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB96Vzbb2qMzAOVBXNpkKDTWOfxshQE729LkXDVCJzj0FPgQwf9tlq8yUlxInfjtqsB65FrXSJpIVzUJYC1zLAO79s23IoJVKACrt5IbXH4icDdzBbBhT_s-gOdYyipxfND2TFORQqu1qi6Vuc-sLaJOhiENChbcdrafPinHBUM5SU5sEVMtwunQeer9_EqpcbNLPk_qngJEmHVDOUtr9vp9Aq9XVXQRA2oyNC36BM"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-surface/95 backdrop-blur-sm text-label-sm font-label-sm text-on-surface">
                Essential • Zone A Shifting
              </div>
            </div>
            <div className="p-space-lg flex flex-col flex-grow justify-between gap-space-md">
              <div>
                <div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant mb-1">
                  <span>16 Days / 15 Nights</span>
                  <span>Zul Hijjah 1446H</span>
                </div>
                <h4 className="text-headline-sm font-headline-sm text-primary mb-space-xs">
                  Economy Hajj Package
                </h4>
                <p className="text-body-sm font-body-sm text-on-surface-variant leading-relaxed line-clamp-3 mb-space-md">
                  Thoughtful shifting package with air-conditioned Mina
                  accommodation, dedicated scholar support, and scheduled
                  private coach transit.
                </p>
                <ul className="flex flex-col gap-1.5 text-body-sm font-body-sm text-on-surface mb-space-md">
                  <li className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>Air-conditioned Mina encampment</span>
                  </li>
                  <li className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>Daily curated Halal buffet meals</span>
                  </li>
                  <li className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>Resident Imam guidance &amp; halaqas</span>
                  </li>
                  <li className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>Dedicated shuttle to Haramain</span>
                  </li>
                </ul>
              </div>
              <div>
                <div className="mb-space-md pt-space-sm">
                  <span className="text-label-sm font-label-sm text-on-surface-variant block">
                    Estimated Guidance Rate
                  </span>{" "}
                  <span className="text-headline-md font-headline-md text-primary">
                    From $7,850
                  </span>{" "}
                  <span className="text-body-sm font-body-sm text-on-surface-variant">
                    / person
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-space-xs">
                  <a
                    className="py-2.5 px-space-sm text-center rounded text-label-md font-label-md bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors"
                    href="#quick-enquiry"
                  >
                    View Details
                  </a>
                  <a
                    className="py-2.5 px-space-sm text-center rounded text-label-md font-label-md bg-primary-container text-on-primary hover:bg-primary transition-colors"
                    href="#quick-enquiry"
                  >
                    Enquire Now
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="relative flex flex-col bg-surface-container-lowest rounded shadow-md hover:shadow-xl transition-shadow overflow-hidden group">
            <div className="w-full bg-secondary-container text-on-secondary-container py-1.5 text-center text-label-sm font-label-sm tracking-wider uppercase">
              Most Popular Choice • Non-Shifting Walkable
            </div>
            <div className="relative w-full h-52 overflow-hidden bg-surface-container">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                data-alt="Makkah Royal Clock Tower architecture overlooking the Grand Mosque Haram courtyards at sunset with warm amber illumination, serene devotional perspective."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5G_rr431lPCHFwPvheqlD4yNgAFFDHyTZvdElvwb2tIhJ6-HWNfPU0oldfNRg65ABAqru4JXyNR-_983Oy4BMB0-yMo959GnsNANhQFTwIapSn8BgKlb5m4UJ6WMELMmujGbZC64PE-bPOt8xDyFEwQOspZzCOooOK-SO7km5bSdDaiYPMuTYzsgYWZQpSG5SaBt0nRziCSYAtTssZbdZDgivsPzvJwpcrXj9zZk"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-primary-container text-label-sm font-label-sm text-on-primary">
                Non-Shifting
              </div>
            </div>
            <div className="p-space-lg flex flex-col flex-grow justify-between gap-space-md">
              <div>
                <div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant mb-1">
                  <span>18 Days / 17 Nights</span>
                  <span>Zul Hijjah 1446H</span>
                </div>
                <h4 className="text-headline-sm font-headline-sm text-primary mb-space-xs">
                  Standard Hajj Package
                </h4>
                <p className="text-body-sm font-body-sm text-on-surface-variant leading-relaxed line-clamp-3 mb-space-md">
                  Close-walking distance 4-star hotels to Haram courtyards,
                  upgraded Mina VIP air-conditioned camp, high-speed Haramain
                  rail, and bilingual scholar facilitation.
                </p>
                <ul className="flex flex-col gap-1.5 text-body-sm font-body-sm text-on-surface mb-space-md">
                  <li className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>4-Star Haram walkable hotels (300m)</span>
                  </li>
                  <li className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>Upgraded VIP Mina air-conditioned camp</span>
                  </li>
                  <li className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>Haramain High-Speed Train transfers</span>
                  </li>
                  <li className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>Daily structured halaqas &amp; guidance</span>
                  </li>
                </ul>
              </div>
              <div>
                <div className="mb-space-md pt-space-sm">
                  <span className="text-label-sm font-label-sm text-on-surface-variant block">
                    Estimated Guidance Rate
                  </span>{" "}
                  <span className="text-headline-md font-headline-md text-primary">
                    From $10,400
                  </span>{" "}
                  <span className="text-body-sm font-body-sm text-on-surface-variant">
                    / person
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-space-xs">
                  <a
                    className="py-2.5 px-space-sm text-center rounded text-label-md font-label-md bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors"
                    href="#quick-enquiry"
                  >
                    View Details
                  </a>
                  <a
                    className="py-2.5 px-space-sm text-center rounded text-label-md font-label-md bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-colors font-bold"
                    href="#quick-enquiry"
                  >
                    Enquire Now
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col bg-surface-container-lowest rounded shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
            <div className="relative w-full h-52 overflow-hidden bg-surface-container">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                data-alt="Ultra luxury suite interior looking directly out floor to ceiling arched windows onto the Kaaba and Grand Mosque, plush Islamic furnishings, subtle warm lighting, refined calm atmosphere."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaDmgeiJiiXVeAxmKiyMju7XL5YJ0j1MsmBVfIc-wlTscADNfTSS533Y5otjOue9woDqPGEiD3NWAl1GdfyB2s_hRJI2IvKcrC0IVcAsSE0xdPh8h2k4gqgrmjzF2--vgmdGxCNvwzQU-9-K9NLrIkaj6otNJElxfy9B7TI0XJZVjd_aoJix1sxMeUyLgSSGEdfSgkmr65MDNRsEXVQFMZoGRrf8JJcZMLMdPWK-U"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-secondary text-label-sm font-label-sm text-on-secondary">
                Executive Luxury • Direct Front
              </div>
            </div>
            <div className="p-space-lg flex flex-col flex-grow justify-between gap-space-md">
              <div>
                <div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant mb-1">
                  <span>21 Days / 20 Nights</span>
                  <span>Zul Hijjah 1446H</span>
                </div>
                <h4 className="text-headline-sm font-headline-sm text-primary mb-space-xs">
                  Premium VIP Hajj Package
                </h4>
                <p className="text-body-sm font-body-sm text-on-surface-variant leading-relaxed line-clamp-3 mb-space-md">
                  Unrivalled proximity in 5-star premier hotels (Fairmont /
                  Raffles), private air-conditioned VIP tents, dedicated GMC
                  Yukon chauffeur transit, and 1-on-1 concierge.
                </p>
                <ul className="flex flex-col gap-1.5 text-body-sm font-body-sm text-on-surface mb-space-md">
                  <li className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>5-Star front courtyard Kaaba suites</span>
                  </li>
                  <li className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>Zone A Mina private suites</span>
                  </li>
                  <li className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>Private GMC Yukon transfers throughout</span>
                  </li>
                  <li className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>24/7 dedicated physician &amp; concierge</span>
                  </li>
                </ul>
              </div>
              <div>
                <div className="mb-space-md pt-space-sm">
                  <span className="text-label-sm font-label-sm text-on-surface-variant block">
                    Estimated Guidance Rate
                  </span>{" "}
                  <span className="text-headline-md font-headline-md text-primary">
                    From $14,900
                  </span>{" "}
                  <span className="text-body-sm font-body-sm text-on-surface-variant">
                    / person
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-space-xs">
                  <a
                    className="py-2.5 px-space-sm text-center rounded text-label-md font-label-md bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors"
                    href="#quick-enquiry"
                  >
                    View Details
                  </a>
                  <a
                    className="py-2.5 px-space-sm text-center rounded text-label-md font-label-md bg-primary-container text-on-primary hover:bg-primary transition-colors"
                    href="#quick-enquiry"
                  >
                    Enquire Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="package-group mb-space-xl"
        id="umrah-wrapper"
        style={{
          display:
            category === "all" || category === "umrah" ? "block" : "none",
        }}
      >
        <div className="flex items-baseline justify-between mb-space-lg">
          <div>
            <h3 className="text-headline-lg font-headline-lg text-primary">
              Umrah Packages
            </h3>
            <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
              Year-round sacred journeys tailored for spiritual calm, families,
              and community delegations.
            </p>
          </div>
          <span className="text-label-sm font-label-sm uppercase tracking-wider text-secondary px-space-sm py-1 bg-surface-container rounded hidden sm:inline-block">
            Instant Visa Issuance
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
          <div className="flex flex-col bg-surface-container-lowest rounded shadow-sm hover:shadow-md transition-shadow overflow-hidden">
            <div className="h-44 bg-surface-container overflow-hidden">
              <img
                className="w-full h-full object-cover"
                data-alt="The Green Dome of the Prophet's Mosque Al-Masjid an-Nabawi in Madinah bathed in morning light with surrounding marble courtyards and open umbrellas."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxrhf_3Gtm5TR3PVcWgDK0KiTBWz--SjnOYX2J0uzXltXVOhChg0nZCPR4BcfL6xf8RxZJEpXdZRfibHIAkpEp1l219zPMIOtTGPHxZ2r6dPD-VqEhnO2qThHLn8TTJFRH8wzkNVYajj9FaIaQlDPsmk-3OXtFg4hRWP9iUSD2DBPHB1jaMymIVAkmEY40SuJ09Wd3AZL5v8eJCzdu0KAL30-uPyQ5jsLZGSwMRG0"
              />
            </div>
            <div className="p-space-md flex flex-col flex-grow justify-between gap-space-sm">
              <div>
                <span className="text-label-sm font-label-sm text-secondary">
                  Year-Round Availability
                </span>
                <h4 className="text-headline-sm font-headline-sm text-primary mt-1">
                  Standard Umrah
                </h4>
                <p className="text-body-sm font-body-sm text-on-surface-variant mt-1 leading-snug">
                  Ideal short spiritual retreat featuring comfortable 4-star
                  hotels in Makkah &amp; Madinah, fast-track visa processing,
                  and guided Ziyarat.
                </p>
                <div className="mt-space-sm text-body-sm font-body-sm text-on-surface-variant">
                  <div>
                    Duration: <strong>10 Days / 9 Nights</strong>
                  </div>
                  <div>
                    Transit: <strong>AC Coaches &amp; Train</strong>
                  </div>
                </div>
              </div>
              <div className="pt-space-sm">
                <div className="mb-space-sm">
                  <span className="text-label-sm font-label-sm text-on-surface-variant block">
                    From
                  </span>{" "}
                  <span className="text-headline-sm font-headline-sm text-primary">
                    $1,450
                  </span>{" "}
                  <span className="text-body-sm font-body-sm text-on-surface-variant">
                    / person
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <a
                    className="py-2 text-center rounded text-label-sm font-label-sm bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors"
                    href="#quick-enquiry"
                  >
                    Details
                  </a>
                  <a
                    className="py-2 text-center rounded text-label-sm font-label-sm bg-primary-container text-on-primary hover:bg-primary transition-colors"
                    href="#quick-enquiry"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col bg-surface-container-lowest rounded shadow-sm hover:shadow-md transition-shadow overflow-hidden">
            <div className="h-44 bg-surface-container overflow-hidden">
              <img
                className="w-full h-full object-cover"
                data-alt="Serene Madinah courtyard umbrellas expanded in gentle pleasant winter weather, pilgrims walking slowly in contemplation, warm soft daytime lighting."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5E4GnynfgHa-2dGC7WVEaKXlQFjn0P0pALHUTNnhhmzC-nSTrD1Y0TJSirxdKbi_W7H7fO9L5lor8G5w3D4PPd0TheWP7qA4ADtapHCHi5_ECR5VL-zL1EMoh6hkBVGSoYHhqhoiX971Wb0ouUZ-bo9cvwMusyCxtayFdVdfkDyUyka-bvKNdlWaz4n6JdEIYWLnMyhZJYrFj_ozsXqOC9WnhGzR_7J4mXfLd1ZI"
              />
            </div>
            <div className="p-space-md flex flex-col flex-grow justify-between gap-space-sm">
              <div>
                <span className="text-label-sm font-label-sm text-secondary">
                  Winter School Holidays
                </span>
                <h4 className="text-headline-sm font-headline-sm text-primary mt-1">
                  December Winter Umrah
                </h4>
                <p className="text-body-sm font-body-sm text-on-surface-variant mt-1 leading-snug">
                  Mild weather pilgrimage ideal for families with school-age
                  children, featuring interactive workshops and guided
                  historical excursions.
                </p>
                <div className="mt-space-sm text-body-sm font-body-sm text-on-surface-variant">
                  <div>
                    Duration: <strong>12 Days / 11 Nights</strong>
                  </div>
                  <div>
                    Excursions: <strong>Mount Uhud &amp; Badr</strong>
                  </div>
                </div>
              </div>
              <div className="pt-space-sm">
                <div className="mb-space-sm">
                  <span className="text-label-sm font-label-sm text-on-surface-variant block">
                    From
                  </span>{" "}
                  <span className="text-headline-sm font-headline-sm text-primary">
                    $2,100
                  </span>{" "}
                  <span className="text-body-sm font-body-sm text-on-surface-variant">
                    / person
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <a
                    className="py-2 text-center rounded text-label-sm font-label-sm bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors"
                    href="#quick-enquiry"
                  >
                    Details
                  </a>
                  <a
                    className="py-2 text-center rounded text-label-sm font-label-sm bg-primary-container text-on-primary hover:bg-primary transition-colors"
                    href="#quick-enquiry"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col bg-surface-container-lowest rounded shadow-sm hover:shadow-md transition-shadow overflow-hidden">
            <div className="h-44 bg-surface-container overflow-hidden">
              <img
                className="w-full h-full object-cover"
                data-alt="Multi-generational Muslim family smiling gently in front of the marble plaza of Masjid al-Haram, dressed in modest pilgrimage garments, soft warm morning lighting."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGP7hBVXUYLPEoI32RuJuLriehLYzUrjsAfmQFnIEP9kyG13lWiM83nkmEgOwbAy5Xv9bYA3znmB-NMaaKz0UIHD-20tsyI4Y3NsTN929Fq9XmY0253HBkQmTHVCg0Qz41IGloNd9mkXlNu6Uaunk6dSxpTGhbcpR3IaRHvZcDAl_KM-WMk-5Hjad-mnCpnq_jxKyawhZYkYIQa54DTBv-KeNiiHwEQ96PFo6bsIY"
              />
            </div>
            <div className="p-space-md flex flex-col flex-grow justify-between gap-space-sm">
              <div>
                <span className="text-label-sm font-label-sm text-secondary">
                  Custom Family Dates
                </span>
                <h4 className="text-headline-sm font-headline-sm text-primary mt-1">
                  Family Umrah
                </h4>
                <p className="text-body-sm font-body-sm text-on-surface-variant mt-1 leading-snug">
                  Spacious adjoining family suites, elder wheelchair concierge,
                  and private airport-to-hotel vehicle transit throughout your
                  holy journey.
                </p>
                <div className="mt-space-sm text-body-sm font-body-sm text-on-surface-variant">
                  <div>
                    Duration: <strong>14 Days / 13 Nights</strong>
                  </div>
                  <div>
                    Support: <strong>Elder Concierge Included</strong>
                  </div>
                </div>
              </div>
              <div className="pt-space-sm">
                <div className="mb-space-sm">
                  <span className="text-label-sm font-label-sm text-on-surface-variant block">
                    From
                  </span>{" "}
                  <span className="text-headline-sm font-headline-sm text-primary">
                    $1,850
                  </span>{" "}
                  <span className="text-body-sm font-body-sm text-on-surface-variant">
                    / person
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <a
                    className="py-2 text-center rounded text-label-sm font-label-sm bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors"
                    href="#quick-enquiry"
                  >
                    Details
                  </a>
                  <a
                    className="py-2 text-center rounded text-label-sm font-label-sm bg-primary-container text-on-primary hover:bg-primary transition-colors"
                    href="#quick-enquiry"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col bg-surface-container-lowest rounded shadow-sm hover:shadow-md transition-shadow overflow-hidden">
            <div className="h-44 bg-surface-container overflow-hidden">
              <img
                className="w-full h-full object-cover"
                data-alt="Group of diverse international Muslim pilgrims seated in circle during a quiet spiritual talk halaqah inside a carpeted Madinah sanctuary hall."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJVpeeP2IHDZr_C2iB-b-46pupnuO5-e9mXJlXhlS826YXxvmF6y09Lsjz9pctnuO5srQOS_F9q3ixDOATniTAA-0I3gJLPVBtds1ZubTsjRN-FPsu_KmUjGupsvhNx5ZPzMbNUTcs14h8xNhZtokVD7McpksZf679Ui0V18eOuYD_JNdX-cj0YIEB8Ei3rYC0qaLP3K2j6IfMSfDMobKgoClH_OZeD1JZZ8lrNqQ"
              />
            </div>
            <div className="p-space-md flex flex-col flex-grow justify-between gap-space-sm">
              <div>
                <span className="text-label-sm font-label-sm text-secondary">
                  Autumn &amp; Spring Departures
                </span>
                <h4 className="text-headline-sm font-headline-sm text-primary mt-1">
                  Group &amp; Community Umrah
                </h4>
                <p className="text-body-sm font-body-sm text-on-surface-variant mt-1 leading-snug">
                  Tailored for mosque groups, university societies, and
                  community circles with private scholar lectures and organized
                  logistics.
                </p>
                <div className="mt-space-sm text-body-sm font-body-sm text-on-surface-variant">
                  <div>
                    Duration: <strong>12 Days / 11 Nights</strong>
                  </div>
                  <div>
                    Guidance: <strong>Private Scholar Escort</strong>
                  </div>
                </div>
              </div>
              <div className="pt-space-sm">
                <div className="mb-space-sm">
                  <span className="text-label-sm font-label-sm text-on-surface-variant block">
                    From
                  </span>{" "}
                  <span className="text-headline-sm font-headline-sm text-primary">
                    $1,650
                  </span>{" "}
                  <span className="text-body-sm font-body-sm text-on-surface-variant">
                    / person
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <a
                    className="py-2 text-center rounded text-label-sm font-label-sm bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors"
                    href="#quick-enquiry"
                  >
                    Details
                  </a>
                  <a
                    className="py-2 text-center rounded text-label-sm font-label-sm bg-primary-container text-on-primary hover:bg-primary transition-colors"
                    href="#quick-enquiry"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
