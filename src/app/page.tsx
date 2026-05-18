import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandBanner from "@/components/BrandBanner";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import WaitlistCTA from "@/components/WaitlistCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <BrandBanner />
      <Features />
      <HowItWorks />
      <Testimonials />
      <WaitlistCTA />
      <Footer />
    </main>
  );
}
