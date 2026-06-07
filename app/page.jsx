import BundleSection from "@/components/BundleSection";
import CatalogSection from "@/components/CatalogSection";
import ContactPanel from "@/components/ContactPanel";
import Hero from "@/components/Hero";
import ProcessSection from "@/components/ProcessSection";
import RegionSection from "@/components/RegionSection";
import SiteHeader from "@/components/SiteHeader";
import TrustSection from "@/components/TrustSection";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TrustSection />
        <CatalogSection />
        <BundleSection />
        <RegionSection />
        <ProcessSection />
        <ContactPanel />
      </main>
    </>
  );
}
