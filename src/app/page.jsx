import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Selections from "@/components/Selections";
import SubscriptionBanner from "@/components/SubscriptionBanner";
import HowItWorks from "@/components/HowItWorks";
import PopularOptions from "@/components/PopularOptions";
import WhyChoose from "@/components/WhyChoose";
import Testimonials from "@/components/Testimonials";
import OrderBar from "@/components/OrderBar";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsApp";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TiltCards from "@/components/ui/TiltCards";
import Marquee from "@/components/ui/Marquee";
import { site } from "@/data/site";

export const metadata = site.url ? { alternates: { canonical: "/" } } : {};

export default function Home() {
  return (
    <>
      <Navbar />
      <ScrollReveal />
      <TiltCards />
      <div
        aria-hidden="true"
        className="scroll-progress fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-brand-400 to-brand-800"
      />
      <main className="overflow-x-clip">
        {/* first screen: hero + features fill exactly what is left below the navbar (desktop) */}
        <div className="flex flex-col lg:h-[calc(100svh-81px)] lg:min-h-[600px] xl:h-[calc(100svh-89px)]">
          <Hero />
          <Features />
        </div>
        <Marquee />
        <Selections />
        <SubscriptionBanner />
        <HowItWorks />
        <PopularOptions />
        <WhyChoose />
        <Testimonials />
        <OrderBar />
        <About />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
