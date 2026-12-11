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
import { bundledTestimonials } from "@/lib/content";

type BundledReview = { name?: string; rating?: number | string; content?: string; eventDate?: string };

/** Home: a show in cues. Responsive throughout via sm: md: lg: utilities inside each section and the max-w- page wrap. */
export default function HomePage() {
  const reviews = (bundledTestimonials as BundledReview[]).filter((r) => r.name && r.content);
  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + Number(r.rating ?? 5), 0) / reviews.length).toFixed(1)
      : "5.0";

  const reviewSchema =
    reviews.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "@id": "https://paneventz.com/#organization",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: avgRating,
            reviewCount: reviews.length,
            bestRating: "5",
            worstRating: "1",
          },
          review: reviews.slice(0, 5).map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.name },
            reviewRating: { "@type": "Rating", ratingValue: Number(r.rating ?? 5), bestRating: 5 },
            reviewBody: r.content,
            ...(r.eventDate ? { datePublished: r.eventDate } : {}),
          })),
        }
      : undefined;

  return (
    <PageLayout>
      <SEO
        title="Pan Eventz | Event Management & Production, Mumbai"
        description="Pan Eventz produces corporate summits, weddings, concerts, award galas and launches across India. Founded by Imran Mirza, with 30+ years in live events."
        canonical="/"
        schema={reviewSchema}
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
