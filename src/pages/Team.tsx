import PageHero from "../components/layout/PageHero";
import TeamSection from "../sections/TeamSection";
import CtaSection from "../sections/CtaSection";

export default function Team() {
  return (
    <>
      <PageHero
        label="Our team"
        title={
          <>
            Advisors, not
            <br className="hidden sm:block" /> salespeople
          </>
        }
        intro="Four people, four disciplines. Each advisor handles their own clients, their own negotiations and their own paperwork — so nothing is handed off."
      />
      <TeamSection showLink={false} />
      <CtaSection />
    </>
  );
}
