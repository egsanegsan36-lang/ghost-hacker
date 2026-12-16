import type { Agent } from "../../data/team";
import { Mail, Phone } from "../ui/Icons";
import { photoSrcSet, photoUrl } from "../../lib/images";

export const TeamCard = ({ member }: { member: Agent }) => (
  <article className="member">
    <div className="member__media">
      <img
        src={photoUrl(member.portrait, 700)}
        srcSet={photoSrcSet(member.portrait, [420, 700, 1000])}
        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px"
        alt={`Portrait of ${member.name}, ${member.role}`}
        loading="lazy"
        decoding="async"
        width={700}
        height={875}
      />
      <div className="member__socials">
        <a href={`mailto:${member.email}`} aria-label={`Email ${member.name}`}>
          <Mail size={15} />
        </a>
        <a
          href={`tel:+1${member.phone.replace(/\D/g, "")}`}
          aria-label={`Call ${member.name}`}
        >
          <Phone size={15} />
        </a>
      </div>
    </div>
    <h3 className="member__name">{member.name}</h3>
    <p className="member__role">{member.role}</p>
  </article>
);
