export function About() {
  return (
    <section className="about-section" id="about">
      <img
        className="about-section__glow"
        src={`${import.meta.env.BASE_URL}assets/about-glow.svg`}
        alt=""
      />
      <div className="about-section__content">
        <h2 className="section-heading">About Me</h2>
        <p>
          UI/UX-focused Information Technology student (3.75 GPA) with hands-on experience in user interviews, usability testing, wireframing, and Figma prototyping, plus the front-end and requirements skills to carry a design from research through implementation. Strong communicator who enjoys the process and client-facing side of design. Seeking UI/UX design and user research roles.
        </p>
      </div>
    </section>
  );
}
