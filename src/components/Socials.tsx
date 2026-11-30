export function Socials() {
  return (
    <section className="socials-section" id="socials">
      <h2 className="section-heading">More of Me</h2>
      <div className="socials-section__links">
        <a
          className="social-link"
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <img
            className="social-link__button"
            src="/assets/social-button.svg"
            alt=""
          />
          <img className="social-link__icon" src="/assets/linkedin.svg" alt="" />
        </a>
        <a
          className="social-link"
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <img
            className="social-link__button"
            src="/assets/social-button.svg"
            alt=""
          />
          <img className="social-link__icon" src="/assets/github.svg" alt="" />
        </a>
      </div>
    </section>
  );
}
