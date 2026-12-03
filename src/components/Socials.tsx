export function Socials() {
  return (
    <section className="socials-section" id="socials">
      <h2 className="section-heading">More of Me</h2>
      <div className="socials-section__links">
        <a
          className="social-link"
          href="https://www.linkedin.com/in/alena-emmanuelli/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <span className="social-link__button" aria-hidden="true" />
          <img
            className="social-link__icon"
            src={`${import.meta.env.BASE_URL}assets/linkedin.svg`}
            alt=""
          />
        </a>
        <a
          className="social-link"
          href="https://github.com/alenaemmanuelli"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <span className="social-link__button" aria-hidden="true" />
          <img
            className="social-link__icon"
            src={`${import.meta.env.BASE_URL}assets/github.svg`}
            alt=""
          />
        </a>
      </div>
    </section>
  );
}
