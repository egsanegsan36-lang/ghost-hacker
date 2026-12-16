import Hero from "../sections/Hero";
import AboutSection from "../sections/AboutSection";
import FeaturedProperties from "../sections/FeaturedProperties";
import ServicesSection from "../sections/ServicesSection";
import WhyChoose from "../sections/WhyChoose";
import TeamSection from "../sections/TeamSection";
import CtaSection from "../sections/CtaSection";
import { properties } from "../data/properties";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <FeaturedProperties properties={properties} />
      <ServicesSection />
      <WhyChoose />
      <TeamSection />
      <CtaSection />
    </>
  );
}
