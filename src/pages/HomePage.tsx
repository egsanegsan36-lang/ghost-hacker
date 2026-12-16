import { Hero } from "../components/home/Hero";
import { AboutSection } from "../components/home/AboutSection";
import { FeaturedProperties } from "../components/home/FeaturedProperties";
import { ServicesSection } from "../components/home/ServicesSection";
import { WhyChoose } from "../components/home/WhyChoose";
import { TeamSection } from "../components/home/TeamSection";
import { CtaSection } from "../components/home/CtaSection";

export const HomePage = () => (
  <>
    <Hero />
    <AboutSection />
    <FeaturedProperties />
    <ServicesSection />
    <WhyChoose />
    <TeamSection />
    <CtaSection />
  </>
);
