import usePageTitle from "../hooks/usePageTitle";
import PageHeroBanner from "../sections/services/PageHeroBanner";
import ServicesIntroduction from "../sections/services/ServicesIntroduction";
import HajjTravelServices from "../sections/services/HajjTravelServices";
import UmrahTravelServices from "../sections/services/UmrahTravelServices";
import RamadanUmrah from "../sections/services/RamadanUmrah";
import GroupPilgrimageServices from "../sections/services/GroupPilgrimageServices";
import PilgrimagePreparationGuidance from "../sections/services/PilgrimagePreparationGuidance";
import AccommodationTransportationCoordination from "../sections/services/AccommodationTransportationCoordination";
import AdditionalTravelServices from "../sections/services/AdditionalTravelServices";
import HowOurServicesWork from "../sections/services/HowOurServicesWork";
import FinalCta from "../sections/services/FinalCta";

export default function Services() {
  usePageTitle("Services | GreenGrass Travels & Tours Ltd");
  return (
    <div className="flex flex-col w-full">
      <PageHeroBanner />
      <ServicesIntroduction />
      <HajjTravelServices />
      <UmrahTravelServices />
      <RamadanUmrah />
      <GroupPilgrimageServices />
      <PilgrimagePreparationGuidance />
      <AccommodationTransportationCoordination />
      <AdditionalTravelServices />
      <HowOurServicesWork />
      <FinalCta />
    </div>
  );
}
