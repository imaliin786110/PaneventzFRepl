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
      <section className="bg-ink py-16" aria-label="Office location">
        <div className="wrap">
          <div className="overflow-hidden rounded-[18px] border border-spot/10">
            <iframe
              title="Pan Eventz office on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(`${CONTACT.address.line1}, ${CONTACT.address.line2}`)}&output=embed`}
              className="h-[380px] w-full grayscale invert-[0.92] contrast-[0.9]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
