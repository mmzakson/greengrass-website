import usePageTitle from "../hooks/usePageTitle";
import Hero from "../sections/home/Hero";
import TrustHighlights from "../sections/home/TrustHighlights";
import CompanyIntroduction from "../sections/home/CompanyIntroduction";
import FeaturedServices from "../sections/home/FeaturedServices";
import FeaturedHajjPackages from "../sections/home/FeaturedHajjPackages";
import FeaturedUmrahPackages from "../sections/home/FeaturedUmrahPackages";
import WhyChooseUs from "../sections/home/WhyChooseUs";
import MakkahMadinahFeature from "../sections/home/MakkahMadinahFeature";
import PilgrimageJourneyProcess from "../sections/home/PilgrimageJourneyProcess";
import PilgrimTestimonials from "../sections/home/PilgrimTestimonials";
import FaqPreview from "../sections/home/FaqPreview";
import FinalCallToAction from "../sections/home/FinalCallToAction";

export default function Home() {
  usePageTitle("GreenGrass Travels & Tours Ltd | Hajj & Umrah");
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <TrustHighlights />
      <CompanyIntroduction />
      <FeaturedServices />
      <FeaturedHajjPackages />
      <FeaturedUmrahPackages />
      <WhyChooseUs />
      <MakkahMadinahFeature />
      <PilgrimageJourneyProcess />
      <PilgrimTestimonials />
      <FaqPreview />
      <FinalCallToAction />
    </div>
  );
}
