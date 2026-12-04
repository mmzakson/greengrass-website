import usePageTitle from "../hooks/usePageTitle";
import PageHeroBanner from "../sections/about/PageHeroBanner";
import WhoWeAre from "../sections/about/WhoWeAre";
import OurStory from "../sections/about/OurStory";
import OurMissionOurVision from "../sections/about/OurMissionOurVision";
import OurCoreValues from "../sections/about/OurCoreValues";
import OurCommitmentToPilgrims from "../sections/about/OurCommitmentToPilgrims";
import OurTeam from "../sections/about/OurTeam";
import OurCredentialsPartnerships from "../sections/about/OurCredentialsPartnerships";
import WhyChooseUs from "../sections/about/WhyChooseUs";
import FinalCta from "../sections/about/FinalCta";

export default function About() {
  usePageTitle("About Us | GreenGrass Travels & Tours Ltd");
  return (
    <div className="flex flex-col w-full">
      <PageHeroBanner />
      <WhoWeAre />
      <OurStory />
      <OurMissionOurVision />
      <OurCoreValues />
      <OurCommitmentToPilgrims />
      <OurTeam />
      <OurCredentialsPartnerships />
      <WhyChooseUs />
      <FinalCta />
    </div>
  );
}
