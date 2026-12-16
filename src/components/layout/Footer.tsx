import { useState } from "react";
import { Link } from "react-router-dom";
import { navLinks, site } from "../../data/site";
import { ArrowRightIcon, FacebookIcon, HorizonMark, InstagramIcon, LinkedinIcon, MailIcon, PhoneIcon, PinIcon } from "../ui/Icon";

const socials = [
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedinIcon },
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-ink text-ivory">
      <div className="container-x pt-20 pb-10 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3" aria-label="Horizon Properties — home">
              <HorizonMark className="h-9 w-9 text-champagne" />
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-medium tracking-[0.2em] uppercase">Horizon</span>
                <span className="mt-1 text-[8.5px] tracking-[0.42em] text-ivory/55 uppercase">Properties</span>
              </span>
            </Link>
            <p className="mt-6 max-w-xs text-[14px] leading-[1.8] text-ivory/55">{site.description}</p>
            <div className="mt-7 flex items-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${site.name} on ${label}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ivory/70 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-champagne hover:text-champagne"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h3 className="eyebrow text-champagne">Navigate</h3>
            <ul className="mt-6 space-y-3.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[14px] text-ivory/65 transition-colors duration-300 hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="eyebrow text-champagne">Contact</h3>
            <ul className="mt-6 space-y-4 text-[14px] text-ivory/65">
              <li>
                <a href={site.phoneHref} className="flex items-start gap-3 transition-colors duration-300 hover:text-ivory">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-ivory/40" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-3 transition-colors duration-300 hover:text-ivory"
                >
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-ivory/40" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-ivory/40" />
                <span>
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="eyebrow text-champagne">Private list</h3>
            <p className="mt-6 text-[14px] leading-[1.8] text-ivory/55">
              New listings and off-market opportunities, sent quietly once a month.
            </p>

            {subscribed ? (
              <p role="status" className="mt-6 text-[14px] text-champagne">
                Thank you — you're on the list.
              </p>
            ) : (
              <form
                className="mt-6"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSubscribed(true);
                }}
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex items-center gap-2 border-b border-white/20 pb-2 transition-colors duration-300 focus-within:border-champagne">
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Your email address"
                    className="w-full bg-transparent text-[14px] text-ivory placeholder:text-ivory/35 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to the private list"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-champagne text-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-0.5"
                  >
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-[12px] tracking-[0.04em] text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="text-ivory/35">Licensed real estate brokerage · Texas</p>
        </div>
      </div>
    </footer>
  );
}
