export function About() {
  return (
    <section className="about-section" id="about">
      <img
        className="about-section__glow"
        src={`${import.meta.env.BASE_URL}assets/about-glow.svg`}
        alt=""
      />
      <div className="about-section__content">
        <h2 className="about-section__title">About Me</h2>
        <h3 className="about-section__headline">
          Designing and building alongside users.
        </h3>
        <p className="about-section__description">
          UI/UX-focused IT student with hands-on experience in user interviews,
          usability testing, and Figma prototyping, plus the front-end skills to
          carry a design from research to code.
        </p>
        <p className="about-section__availability">
          <img
            className="about-section__star"
            src={`${import.meta.env.BASE_URL}assets/about-star.svg`}
            alt=""
          />
          <span>Seeking roles in UI/UX design and user research</span>
        </p>
      </div>
    </section>
  );
}
