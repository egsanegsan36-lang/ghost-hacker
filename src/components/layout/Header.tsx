import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Logo } from "../ui/Logo";
import { Close, Menu, Phone } from "../ui/Icons";
import { firm } from "../../data/team";
import { useLockBodyScroll, useScrolled } from "../../lib/hooks";
import "./header.css";

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Properties", to: "/properties" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Team", to: "/team" },
  { label: "Contact", to: "/contact" },
];

export const Header = () => {
  const { pathname } = useLocation();
  const scrolled = useScrolled(40);
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = pathname === "/";
  const solid = scrolled || !isHome || menuOpen;

  useLockBodyScroll(menuOpen);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header className={`header ${solid ? "is-solid" : ""}`}>
        <div className="header__inner shell">
          <Logo onClick={() => setMenuOpen(false)} />

          <nav className="nav" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header__actions">
            <a className="header__phone" href={firm.phoneHref}>
              <Phone size={15} />
              <span>{firm.phone}</span>
            </a>
            <button
              type="button"
              className="header__toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <Close size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-menu__nav" aria-label="Mobile">
          {navLinks.map((link, index) => (
            <Link
              key={link.to}
              to={link.to}
              className="mobile-menu__link"
              style={{ transitionDelay: `${menuOpen ? 120 + index * 55 : 0}ms` }}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className="mobile-menu__index">0{index + 1}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a className="btn btn--gold btn--block" href={firm.phoneHref}>
            <Phone size={15} /> {firm.phone}
          </a>
          <a className="mobile-menu__mail" href={`mailto:${firm.email}`}>
            {firm.email}
          </a>
        </div>
      </div>
    </>
  );
};
