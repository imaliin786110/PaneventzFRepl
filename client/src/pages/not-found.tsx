import { Link } from "wouter";
import PageLayout from "@/components/layout/PageLayout";
import SEO from "@/components/seo/SEO";

export default function NotFound() {
  return (
    <PageLayout>
      <SEO title="Page not found" noindex />
      <section className="wrap flex min-h-[80vh] flex-col justify-center pt-24">
        <h1 className="t-hero text-spot">
          Wrong stage.
        </h1>
        <p className="t-lede mt-6 max-w-xl text-spot/70">Error 404: this page doesn't exist or has moved. The show is still on, though.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Go to the home page
          </Link>
          <Link href="/media" className="btn-ghost">
            See the archive
          </Link>
        </div>
      </section>
    </PageLayout>
  );
}
