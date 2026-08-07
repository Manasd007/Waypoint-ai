import Banner from "@/components/home/Banner";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import PublicPlans from "@/components/home/PublicPlans";
import Pricing from "@/components/home/Pricing";
import CTA from "@/components/home/CTA";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <div className="w-full">
      <Banner />
      <Features />
      <HowItWorks />
      <PublicPlans />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}
