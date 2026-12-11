import { lazy, Suspense } from "react";
import { Switch, Route } from "wouter";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import SmoothScroll from "@/components/site/SmoothScroll";
import LiveUI from "@/components/site/LiveUI";
import ContentSpot from "@/components/site/ContentSpot";
import LightCue from "@/components/site/LightCue";

// Public pages
const HomePage = lazy(() => import("@/pages/HomePage"));
const ServicePage = lazy(() => import("@/pages/ServicePage"));
const MediaPage = lazy(() => import("@/pages/MediaPage"));
const EventDetailPage = lazy(() => import("@/pages/EventDetailPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const BlogPage = lazy(() => import("@/pages/BlogPage"));
const BlogDetailPage = lazy(() => import("@/pages/BlogDetailPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const CityLandingPage = lazy(() => import("@/pages/CityLandingPage"));
const NotFound = lazy(() => import("@/pages/not-found"));
import { MUMBAI_CITY_PAGES } from "@/data/city-pages";

// Admin pages (unchanged)
const AdminLogin = lazy(() => import("@/pages/admin/AdminLogin"));
const EventManager = lazy(() => import("@/pages/admin/EventManager"));
const ContentManager = lazy(() => import("@/pages/admin/ContentManager"));
const Statistics = lazy(() => import("@/pages/admin/Statistics"));
const Services = lazy(() => import("@/pages/admin/Services"));
const Team = lazy(() => import("@/pages/admin/Team"));
const Inquiries = lazy(() => import("@/pages/admin/Inquiries"));
const Testimonials = lazy(() => import("@/pages/admin/Testimonials"));
const Settings = lazy(() => import("@/pages/admin/Settings"));
const Blog = lazy(() => import("@/pages/admin/Blog"));
const EnhancedGalleryManager = lazy(() => import("@/pages/admin/EnhancedGalleryManager"));

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink" role="status" aria-label="Loading">
      <div className="h-px w-40 overflow-hidden bg-spot/10">
        <div className="h-px w-1/3 animate-[loaderSweep_1.1s_ease-in-out_infinite] bg-tungsten" />
      </div>
      <style>{`@keyframes loaderSweep{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}`}</style>
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        <Route path="/" component={HomePage} />
        <Route path="/services/:serviceType?" component={ServicePage} />
        <Route path="/media" component={MediaPage} />
        <Route path="/event/:slug" component={EventDetailPage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/blog" component={BlogPage} />
        <Route path="/blog/:slug" component={BlogDetailPage} />
        <Route path="/contact" component={ContactPage} />
        {MUMBAI_CITY_PAGES.map((cityPage) => (
          <Route key={cityPage.slug} path={`/${cityPage.slug}`}>
            {() => <CityLandingPage config={cityPage} />}
          </Route>
        ))}

        <Route path="/admin/login" component={AdminLogin} />
        <Route path="/admin" component={EventManager} />
        <Route path="/admin/statistics" component={Statistics} />
        <Route path="/admin/content" component={ContentManager} />
        <Route path="/admin/services" component={Services} />
        <Route path="/admin/events" component={EventManager} />
        <Route path="/admin/gallery" component={EnhancedGalleryManager} />
        <Route path="/admin/blog" component={Blog} />
        <Route path="/admin/team" component={Team} />
        <Route path="/admin/inquiries" component={Inquiries} />
        <Route path="/admin/testimonials" component={Testimonials} />
        <Route path="/admin/settings" component={Settings} />

        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

/** QueryClientProvider and Toaster are mounted once in main.tsx. */
export default function App() {
  return (
    <>
      <SmoothScroll />
      <LiveUI />
      <Router />
      <ContentSpot />
      <LightCue />
      <FloatingWhatsApp />
    </>
  );
}
