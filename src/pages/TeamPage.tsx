import { PageHeader } from "../components/layout/PageHeader";
import { CtaSection } from "../components/home/CtaSection";
import { TeamCard } from "../components/team/TeamCard";
import { Reveal } from "../components/ui/Reveal";
import { team } from "../data/team";
import "./pages.css";

export const TeamPage = () => (
  <>
    <PageHeader
      eyebrow="Team"
      title={
        <>
          Advisors, not <em>agents</em>
        </>
      }
      lede="Four partners, each with a different specialism and the same brief: to know every property we present, and to tell you the truth about it."
    />

    <section className="section section--paper team-page" aria-label="Our team">
      <div className="shell">
        <div className="team-page__grid">
          {team.map((member) => (
            <Reveal key={member.id} className="team-page__item">
              <TeamCard member={member} />
              <p className="team-page__bio">{member.bio}</p>
              <ul className="team-page__specialties">
                {member.specialties.map((specialty) => (
                  <li key={specialty}>{specialty}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <CtaSection />
  </>
);
