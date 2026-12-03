import { useEffect, useRef, useState } from "react";

const navigation = [
  { label: "Home", href: "#home", icon: "navbar-home.svg" },
  { label: "Portfolio", href: "#portfolio", icon: "navbar-portfolio.svg" },
  { label: "About", href: "#about", icon: "navbar-about.svg" },
  { label: "Education", href: "#education", icon: "navbar-education.svg" },
  { label: "More", href: "#socials", icon: "navbar-more.svg" },
];

export function Navbar() {
  const [activeHref, setActiveHref] = useState("#home");
  const pendingNavigation = useRef<{ href: string; direction: "up" | "down" } | null>(null);

  useEffect(() => {
    let animationFrame = 0;
    let previousScrollY = window.scrollY;

    const updateActiveSection = () => {
      animationFrame = 0;
      const activationLine = window.innerHeight * 0.4;
      const scrollY = window.scrollY;
      const direction = scrollY > previousScrollY ? "down" : scrollY < previousScrollY ? "up" : null;
      previousScrollY = scrollY;

      const pending = pendingNavigation.current;
      if (pending && direction && direction !== pending.direction) {
        pendingNavigation.current = null;
      }

      const currentPending = pendingNavigation.current;
      if (currentPending) {
        const index = navigation.findIndex((item) => item.href === currentPending.href);
        const section = document.getElementById(currentPending.href.slice(1));
        const nextSection = navigation[index + 1]
          ? document.getElementById(navigation[index + 1].href.slice(1))
          : null;
        const reachedTarget =
          currentPending.direction === "down"
            ? section && section.getBoundingClientRect().top <= activationLine
            : !nextSection || nextSection.getBoundingClientRect().top > activationLine;

        if (!reachedTarget) return;
        pendingNavigation.current = null;
      }

      let currentHref = navigation[0].href;
      for (const item of navigation) {
        const section = document.getElementById(item.href.slice(1));
        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentHref = item.href;
        }
      }

      const reachedPageBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (reachedPageBottom) currentHref = navigation[navigation.length - 1].href;

      setActiveHref(currentHref);
    };

    const scheduleUpdate = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(updateActiveSection);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <ul className="navbar__links">
        {navigation.map((item) => (
          <li key={item.label}>
            <a
              className="navbar__link"
              href={item.href}
              aria-label={item.label}
              aria-current={activeHref === item.href ? "location" : undefined}
              onClick={() => {
                const section = document.getElementById(item.href.slice(1));
                const activationLine = window.innerHeight * 0.4;
                pendingNavigation.current = {
                  href: item.href,
                  direction:
                    section && section.getBoundingClientRect().top < activationLine ? "up" : "down",
                };
                setActiveHref(item.href);
              }}
            >
              <span className={`navbar__icon navbar__icon--${item.label.toLowerCase()}`}>
                <img src={`${import.meta.env.BASE_URL}assets/${item.icon}`} alt="" />
              </span>
              <span className="visually-hidden">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
