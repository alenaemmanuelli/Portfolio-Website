const navigation = [
  { label: "Home", href: "#home", icon: "nav-icon-5.svg" },
  { label: "Portfolio", href: "#portfolio", icon: "nav-icon-1.svg" },
  { label: "About", href: "#about", icon: "nav-icon-2.svg" },
  { label: "Education", href: "#education", icon: "nav-icon-3.svg" },
  { label: "More", href: "#socials", icon: "nav-icon-4.svg" },
];

export function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="navbar__logo" href="#home" aria-label="Back to top" />
      <ul className="navbar__links">
        {navigation.map((item) => (
          <li key={item.label}>
            <a className="navbar__link" href={item.href} aria-label={item.label}>
              <img src={`/assets/${item.icon}`} alt="" />
              <span className="visually-hidden">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
