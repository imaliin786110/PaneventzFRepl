import PageLayout from "@/components/layout/PageLayout";
import SEO from "@/components/seo/SEO";
import HeroSlider from "@/components/home/HeroSlider";
import ProofReel from "@/components/home/ProofReel";
import PremiumServices from "@/components/home/PremiumServices";
import CelebritySection from "@/components/home/CelebritySection";
import ArchiveWall from "@/components/home/ArchiveWall";
import FeaturedTechnologies from "@/components/home/FeaturedTechnologies";
import ProcessSection from "@/components/home/ProcessSection";
import FounderSection from "@/components/home/FounderSection";
import Testimonials from "@/components/home/Testimonials";
import ContactSection from "@/components/home/ContactSection";

/** Home: a show in cues. Responsive throughout via sm: md: lg: utilities inside each section and the max-w- page wrap. */
export default function HomePage() {
  return (
    <PageLayout>
      <SEO
        title="Pan Eventz | Event Management & Production, Mumbai"
        description="Pan Eventz produces corporate summits, weddings, concerts, award galas and launches across India. Founded by Imran Mirza, with 30+ years in live events."
        canonical="/"
      />
      <HeroSlider />
      <ProofReel />
      <PremiumServices />
      <CelebritySection />
      <ArchiveWall />
      <FeaturedTechnologies />
      <ProcessSection />
      <FounderSection />
      <Testimonials />
      <ContactSection />
    </PageLayout>
  );
}
