export default function PackageComparisonHighlights() {
  return (
    <section className="w-full max-w-7xl mx-auto px-margin py-space-xl lg:py-24">
      <div className="text-center max-w-3xl mx-auto mb-space-xl">
        <span className="text-label-md font-label-md uppercase tracking-widest text-secondary block mb-space-xs">
          Clarity &amp; Precision
        </span>
        <h2 className="text-headline-xl font-headline-xl text-primary">
          Understand What Each Package Tier Offers
        </h2>
        <p className="text-body-md font-body-md text-on-surface-variant mt-space-xs">
          We believe transparent comparisons empower peace of mind. Review how
          accommodation distance, logistics, and guidance vary by tier.
        </p>
      </div>
      <div className="w-full overflow-x-auto bg-surface-container-lowest rounded shadow-sm">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-surface-container text-on-surface">
              <th className="py-space-md px-space-lg text-label-md font-label-md w-1/4">
                Criteria
              </th>
              <th className="py-space-md px-space-lg text-label-md font-label-md w-1/4">
                Economy Tier
              </th>
              <th className="py-space-md px-space-lg text-label-md font-label-md w-1/4 text-primary bg-surface-container-high">
                Standard Tier (Recommended)
              </th>
              <th className="py-space-md px-space-lg text-label-md font-label-md w-1/4 text-secondary">
                Premium VIP Tier
              </th>
            </tr>
          </thead>
          <tbody className="text-body-sm font-body-sm text-on-surface-variant divide-y divide-surface-container">
            <tr className="hover:bg-surface-container-low transition-colors">
              <td className="py-space-md px-space-lg font-semibold text-on-surface">
                Duration &amp; Season
              </td>
              <td className="py-space-md px-space-lg">10 - 16 Days</td>
              <td className="py-space-md px-space-lg bg-surface-container-low/50 font-medium text-on-surface">
                12 - 18 Days
              </td>
              <td className="py-space-md px-space-lg">
                14 - 21 Days (Flexible)
              </td>
            </tr>
            <tr className="hover:bg-surface-container-low transition-colors">
              <td className="py-space-md px-space-lg font-semibold text-on-surface">
                Hotel Category
              </td>
              <td className="py-space-md px-space-lg">
                3-Star / Verified Clean
              </td>
              <td className="py-space-md px-space-lg bg-surface-container-low/50 font-medium text-on-surface">
                4-Star Deluxe
              </td>
              <td className="py-space-md px-space-lg">
                5-Star Luxury (Fairmont / Raffles)
              </td>
            </tr>
            <tr className="hover:bg-surface-container-low transition-colors">
              <td className="py-space-md px-space-lg font-semibold text-on-surface">
                Haram Proximity
              </td>
              <td className="py-space-md px-space-lg">
                10-15 Min Private Shuttle
              </td>
              <td className="py-space-md px-space-lg bg-surface-container-low/50 font-medium text-on-surface">
                300m - 500m Walkable
              </td>
              <td className="py-space-md px-space-lg text-primary font-semibold">
                Direct Courtyard Front (0m - 100m)
              </td>
            </tr>
            <tr className="hover:bg-surface-container-low transition-colors">
              <td className="py-space-md px-space-lg font-semibold text-on-surface">
                Ground Transportation
              </td>
              <td className="py-space-md px-space-lg">
                Air-Conditioned VIP Coach
              </td>
              <td className="py-space-md px-space-lg bg-surface-container-low/50 font-medium text-on-surface">
                Haramain Train + Coach
              </td>
              <td className="py-space-md px-space-lg">
                Private Chauffeur GMC Yukon
              </td>
            </tr>
            <tr className="hover:bg-surface-container-low transition-colors">
              <td className="py-space-md px-space-lg font-semibold text-on-surface">
                Meal Arrangements
              </td>
              <td className="py-space-md px-space-lg">
                Half-Board Halal Buffet
              </td>
              <td className="py-space-md px-space-lg bg-surface-container-low/50 font-medium text-on-surface">
                Full-Board Curated Dining
              </td>
              <td className="py-space-md px-space-lg">
                Gourmet Open Dining &amp; In-Suite
              </td>
            </tr>
            <tr className="hover:bg-surface-container-low transition-colors">
              <td className="py-space-md px-space-lg font-semibold text-on-surface">
                Spiritual Scholar Escort
              </td>
              <td className="py-space-md px-space-lg">Group Imam Guidance</td>
              <td className="py-space-md px-space-lg bg-surface-container-low/50 font-medium text-on-surface">
                Resident Scholar Escort
              </td>
              <td className="py-space-md px-space-lg text-primary font-semibold">
                24/7 Dedicated Mufti &amp; Concierge
              </td>
            </tr>
            <tr className="hover:bg-surface-container-low transition-colors">
              <td className="py-space-md px-space-lg font-semibold text-on-surface">
                Included Historical Ziyarat
              </td>
              <td className="py-space-md px-space-lg">
                Core Sites (Makkah &amp; Madinah)
              </td>
              <td className="py-space-md px-space-lg bg-surface-container-low/50 font-medium text-on-surface">
                Comprehensive Guided Tours
              </td>
              <td className="py-space-md px-space-lg">
                Bespoke Private VIP Historian
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
