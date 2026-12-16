import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks, site } from "../../data/site";
import { useScrolled } from "../../hooks/useScrolled";
import { CloseIcon, HorizonMark, MenuIcon, PhoneIcon } from "../ui/Icon";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(12);
  const { pathname } = useLocation();

  const overHero = pathname === "/";
  const solid = scrolled || !overHero || menuOpen;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          solid
            ? "border-b border-white/10 bg-ink/92 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          {/* Brand */}
          <Link to="/" className="group flex items-center gap-3 text-ivory" aria-label="Horizon Properties — home">
            <HorizonMark className="h-8 w-8 shrink-0 text-champagne transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5" />
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-medium tracking-[0.2em] uppercase">Horizon</span>
              <span className="mt-1 text-[8.5px] tracking-[0.42em] text-ivory/55 uppercase">Properties</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `group relative py-2 text-[12px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${
                    isActive ? "text-champagne" : "text-ivory/80 hover:text-ivory"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-0 h-px bg-champagne transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2.5 rounded-full border border-ivory/30 px-5 py-2.5 text-[12.5px] font-medium tracking-[0.04em] text-ivory transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-ivory hover:bg-ivory hover:text-ink md:inline-flex"
            >
              <PhoneIcon className="h-4 w-4" />
              {site.phone}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors duration-300 hover:border-ivory/60 lg:hidden"
            >
              {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`fixed inset-0 z-40 bg-ink text-ivory transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-full flex-col justify-between overflow-y-auto px-6 pt-28 pb-10 sm:px-10">
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                tabIndex={menuOpen ? 0 : -1}
                className={({ isActive }) =>
                  `group flex items-baseline justify-between border-b border-white/10 py-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? "text-champagne" : "text-ivory"
                  } ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`
                }
                style={{ transitionDelay: menuOpen ? `${120 + index * 55}ms` : "0ms" }}
              >
                <span className="font-display text-[clamp(1.75rem,7vw,2.5rem)] leading-tight">{link.label}</span>
                <span className="eyebrow text-[10px] text-ivory/35">0{index + 1}</span>
              </NavLink>
            ))}
          </nav>

          <div
            className={`mt-10 flex flex-col gap-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            }`}
            style={{ transitionDelay: menuOpen ? "440ms" : "0ms" }}
          >
            <a
              href={site.phoneHref}
              tabIndex={menuOpen ? 0 : -1}
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-champagne text-[13px] font-medium text-ink"
            >
              <PhoneIcon className="h-4 w-4" />
              {site.phone}
            </a>
            <p className="text-[12px] leading-relaxed tracking-[0.06em] text-ivory/45 uppercase">{site.hours}</p>
          </div>
        </div>
      </div>
    </>
  );
}
