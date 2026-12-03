export function Hero() {
  return (
    <header className="hero" id="home">
      <div className="hero__identity">
        <img
          className="hero__portrait"
          src={`${import.meta.env.BASE_URL}assets/profile-placeholder.svg`}
          alt=""
          aria-hidden="true"
        />
        <h1 className="hero__name">
          Alena
          <br />
          Emmanuelli
        </h1>
      </div>
      <p className="hero__tagline">
        Where <span>art</span> meets <span>usability</span>.
      </p>
      <a className="gradient-button hero__cta" href="mailto:alenaemm@hotmail.com">
        Let’s Work Together!
      </a>
    </header>
  );
}
