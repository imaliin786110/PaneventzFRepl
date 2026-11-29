import PageLayout from "@/components/layout/PageLayout";
import SEO from "@/components/seo/SEO";
import PageHero from "@/components/site/PageHero";
import ContactSection from "@/components/home/ContactSection";
import { featuredEventPhotos } from "@/lib/archive";
import { CONTACT } from "@/lib/site";

export default function ContactPage() {
  return (
    <PageLayout>
      <SEO
        title="Contact Pan Eventz"
        description={`Call ${CONTACT.phones[0].label} or ${CONTACT.phones[1].label}, email ${CONTACT.email}, or send an enquiry to plan your event with Pan Eventz.`}
        canonical="/contact"
      />
      <PageHero
        cue="Contact"
        title="Let's put your event on the calendar."
        lede="Call, WhatsApp or send the form. A producer from Imran Mirza's team will get back to you."
        photo={featuredEventPhotos[4]?.url}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <div className="max-w-none px-0 sm:px-0">
        <ContactSection heading={false} />
      </div>
    </PageLayout>
  );
}
