import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import AccommodationsSection from "@/components/AccommodationsSection";
import TreatmentsSection from "@/components/TreatmentsSection";
import DiningSection from "@/components/DiningSection";
import ExperiencesSection from "@/components/ExperiencesSection";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <AccommodationsSection />
        <TreatmentsSection />
        <DiningSection />
        <ExperiencesSection />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
