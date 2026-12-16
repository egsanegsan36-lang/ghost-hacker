import { useState } from "react";
import { Link } from "react-router-dom";
import { Logo } from "../ui/Logo";
import { ArrowRight, Facebook, Instagram, LinkedIn, Mail, MapPin, Phone } from "../ui/Icons";
import { firm } from "../../data/team";
import { navLinks } from "./Header";
import "./footer.css";

const socials = [
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedIn },
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
];

const NewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    try {
      const key = "horizon.newsletter";
      const list: string[] = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (!list.includes(email.trim())) {
        localStorage.setItem(key, JSON.stringify([...list, email.trim()]));
      }
    } catch {
      /* storage unavailable — the confirmation still stands */
    }
    setStatus("done");
    setEmail("");
  };

  if (status === "done") {
    return (
      <p className="footer__news-done" role="status">
        Thank you — you&rsquo;re on the list. We&rsquo;ll be in touch with new listings.
      </p>
    );
  }

  return (
    <form className="footer__news" onSubmit={submit} noValidate>
      <label className="visually-hidden" htmlFor="newsletter-email">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        name="email"
        placeholder="Your email address"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          if (status === "error") setStatus("idle");
        }}
        aria-invalid={status === "error"}
        aria-describedby={status === "error" ? "newsletter-error" : undefined}
      />
      <button type="submit" className="footer__news-btn" aria-label="Subscribe">
        <ArrowRight size={16} />
      </button>
      {status === "error" && (
        <span id="newsletter-error" className="form-error" role="alert">
          Please enter a valid email address.
        </span>
      )}
    </form>
  );
};

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell footer__grid">
        <div className="footer__brand">
          <Logo />
          <p className="footer__desc">
            Horizon Properties advises private clients on the acquisition and sale of
            architecturally significant homes, estates and investment properties.
          </p>
          <ul className="footer__socials">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${label} (opens in a new tab)`}
                >
                  <Icon size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="footer__col" aria-label="Footer">
          <h2 className="footer__heading">Navigate</h2>
          <ul className="footer__links">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="footer__heading">Contact</h2>
          <ul className="footer__contact">
            <li>
              <Phone size={15} />
              <a href={firm.phoneHref}>{firm.phone}</a>
            </li>
            <li>
              <Mail size={15} />
              <a href={`mailto:${firm.email}`}>{firm.email}</a>
            </li>
            <li>
              <MapPin size={15} />
              <span>
                {firm.address}
                <br />
                {firm.city}
              </span>
            </li>
          </ul>
        </div>

        <div className="footer__col footer__col--news">
          <h2 className="footer__heading">Newsletter</h2>
          <p className="footer__news-copy">
            New listings, off-market opportunities and market notes — once a month, never more.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="shell footer__bottom">
        <p>
          © {year} {firm.name}. All rights reserved.
        </p>
        <button
          type="button"
          className="footer__top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Back to top
          <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  );
};
