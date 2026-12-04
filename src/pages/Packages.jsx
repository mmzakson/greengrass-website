import { useState } from "react";
import usePageTitle from "../hooks/usePageTitle";
import PackagesHero from "../sections/packages/PackagesHero";
import PackageCatalog from "../sections/packages/PackageCatalog";
import RamadanUmrahPackages from "../sections/packages/RamadanUmrahPackages";
import PackageComparisonHighlights from "../sections/packages/PackageComparisonHighlights";
import WhatIsCommonlyIncluded from "../sections/packages/WhatIsCommonlyIncluded";
import ImportantPackageInformationCompliance from "../sections/packages/ImportantPackageInformationCompliance";
import FaqPreview from "../sections/packages/FaqPreview";
import QuickEnquiry from "../sections/packages/QuickEnquiry";

export default function Packages() {
  usePageTitle("Hajj & Umrah Packages | GreenGrass Travels & Tours Ltd");
  const [category, setCategory] = useState("all");
  return (
    <div className="flex flex-col w-full">
      <PackagesHero />
      <PackageCatalog category={category} setCategory={setCategory} />
      <RamadanUmrahPackages category={category} />
      <PackageComparisonHighlights />
      <WhatIsCommonlyIncluded />
      <ImportantPackageInformationCompliance />
      <FaqPreview />
      <QuickEnquiry />
    </div>
  );
}
