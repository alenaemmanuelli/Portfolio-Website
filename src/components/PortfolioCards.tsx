const projects = [1, 2, 3, 4];

function ProjectCard({ number }: { number: number }) {
  return (
    <article className="project-card" aria-label={`Project ${number}`}>
      <div className="project-card__preview" aria-hidden="true" />
      <div className="project-card__details">
        <img
          className="project-card__arrow"
          src="/assets/external-link.svg"
          alt=""
        />
        <h3>Project Title</h3>
        <p>
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Amet
          consectetur adipiscing elit quisque faucibus ex sapien. Quisque
          faucibus ex sapien vitae pellentesque sem placerat. Vitae pellentesque
          sem placerat in id cursus mi.
        </p>
      </div>
    </article>
  );
}

export function PortfolioCards() {
  return (
    <section className="portfolio-section" id="portfolio">
      <h2 className="section-heading">My UI/UX Portfolio</h2>
      <div className="portfolio-section__cards">
        {projects.map((number) => (
          <ProjectCard key={number} number={number} />
        ))}
      </div>
    </section>
  );
}
