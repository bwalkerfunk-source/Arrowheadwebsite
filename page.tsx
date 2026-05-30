import { Header } from "@/components/Header";
import { HeroBanner } from "@/components/HeroBanner";
import { FeaturesGrid } from "@/components/FeaturesGrid";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <HeroBanner />
      <FeaturesGrid />
      <ContactSection />
      <Footer />
    </main>
  );
}
