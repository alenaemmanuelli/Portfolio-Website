function ProjectCard() {
  return (
    <a className="project-card" href="/storyjumper-redesign" aria-label="View StoryJumper Redesign case study">
      <div className="project-card__preview" aria-hidden="true" />
      <div className="project-card__details">
        <span className="project-card__arrow" aria-hidden="true" />
        <h3>StoryJumper Redesign</h3>
        <p>
          A UI/UX team redesign of StoryJumper's website, driven by a heuristic
          evaluation and two rounds of user testing. Prototyped in Figma and built
          in VS Code, the final site features streamlined search, dark mode, and
          a modern, accessible design.
        </p>
      </div>
    </a>
  );
}

export function PortfolioCards() {
  return (
    <section className="portfolio-section" id="portfolio">
      <h2 className="section-heading">My UI/UX Portfolio</h2>
      <div className="portfolio-section__cards">
        <ProjectCard />
      </div>
      <p className="portfolio-section__coming-soon">More coming soon...</p>
    </section>
  );
}
