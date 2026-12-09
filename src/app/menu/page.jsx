import Navbar from "@/components/Navbar";
import MenuHero from "@/components/menu/MenuHero";
import MenuDaily from "@/components/menu/MenuDaily";
import MenuGifting from "@/components/menu/MenuGifting";
import SubscriptionBanner from "@/components/SubscriptionBanner";
import OrderBar from "@/components/OrderBar";
import Footer from "@/components/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsApp";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TiltCards from "@/components/ui/TiltCards";
import { site } from "@/data/site";

const title = "Menu | Authy Foods, Healthy Food near Electronic City, Bangalore";
const description =
  "Avocado toast, salads, soups, juice shots, berry oatmeals, chia puddings, smoothies, smoothie bowls and nuts and seeds laddus from Authy Foods, Pragathi Nagar, Bangalore.";

export const metadata = {
  title,
  description,
  ...(site.url ? { alternates: { canonical: "/menu" } } : {}),
  openGraph: { title, description, siteName: site.name, locale: "en_IN", type: "website", url: "/menu", images: ["/opengraph-image.png"] },
};

export default function MenuPage() {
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
        <MenuHero />
        <MenuDaily />
        <MenuGifting />
        <SubscriptionBanner />
        <div className="pb-14 sm:pb-20">
          <OrderBar />
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
