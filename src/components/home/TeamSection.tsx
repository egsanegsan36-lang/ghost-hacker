import { Link } from "react-router-dom";
import { team } from "../../data/team";
import { TeamCard } from "../team/TeamCard";
import { Reveal } from "../ui/Reveal";
import { ArrowRight } from "../ui/Icons";

export const TeamSection = () => (
  <section className="section section--paper team" id="team" aria-labelledby="team-title">
    <div className="shell">
      <Reveal className="section-head">
        <div>
          <p className="eyebrow">Team</p>
          <h2 className="section-title" id="team-title">
            The People Behind Horizon
          </h2>
        </div>
        <Link className="link-arrow" to="/team">
          Meet the full team
          <ArrowRight size={14} />
        </Link>
      </Reveal>

      <Reveal className="team__grid" delay={80}>
        {team.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </Reveal>
    </div>
  </section>
);
