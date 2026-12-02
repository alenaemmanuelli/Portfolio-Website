const navigation = [
  { label: "Home", href: "#home", icon: "navbar-home.svg" },
  { label: "Portfolio", href: "#portfolio", icon: "navbar-portfolio.svg" },
  { label: "About", href: "#about", icon: "navbar-about.svg" },
  { label: "Education", href: "#education", icon: "navbar-education.svg" },
  { label: "More", href: "#socials", icon: "navbar-more.svg" },
];

export function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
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
