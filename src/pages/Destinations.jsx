import usePageTitle from "../hooks/usePageTitle";
import DestinationsHero from "../sections/destinations/DestinationsHero";
import Introduction from "../sections/destinations/Introduction";
import FeaturedMakkah from "../sections/destinations/FeaturedMakkah";
import FeaturedMadinah from "../sections/destinations/FeaturedMadinah";
import OtherDestinations from "../sections/destinations/OtherDestinations";
import SacredHistoricalSites from "../sections/destinations/SacredHistoricalSites";
import DestinationInformation from "../sections/destinations/DestinationInformation";
import PackagesByDestination from "../sections/destinations/PackagesByDestination";
import FinalCta from "../sections/destinations/FinalCta";

export default function Destinations() {
  usePageTitle("Destinations | GreenGrass Travels & Tours Ltd");
  return (
    <div className="flex flex-col w-full">
      <DestinationsHero />
      <Introduction />
      <FeaturedMakkah />
      <FeaturedMadinah />
      <OtherDestinations />
      <SacredHistoricalSites />
      <DestinationInformation />
      <PackagesByDestination />
      <FinalCta />
    </div>
  );
}
