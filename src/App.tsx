import { About } from "./components/About";
import { EducationSkills } from "./components/EducationSkills";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { PortfolioCards } from "./components/PortfolioCards";
import { ResumeCTA } from "./components/ResumeCTA";
import { Socials } from "./components/Socials";
import { StoryJumperCaseStudy } from "./components/StoryJumperCaseStudy";
import { useEffect, useState } from "react";

export default function App() {
  const [isCaseStudy, setIsCaseStudy] = useState(
    window.location.hash === "#storyjumper-redesign",
  );

  useEffect(() => {
    const updateRoute = () =>
      setIsCaseStudy(window.location.hash === "#storyjumper-redesign");

    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  if (isCaseStudy) {
    return <StoryJumperCaseStudy />;
  }

  return (
    <>
      <Navbar />
      <main className="page-content">
        <Hero />
        <div className="section-rule" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}assets/divider.svg`} alt="" />
        </div>
        <PortfolioCards />
        <div className="section-rule" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}assets/divider.svg`} alt="" />
        </div>
        <About />
        <div className="section-rule" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}assets/divider.svg`} alt="" />
        </div>
        <section className="extras-section" id="education">
          <EducationSkills />
          <ResumeCTA />
        </section>
        <div className="section-rule" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}assets/divider.svg`} alt="" />
        </div>
        <Socials />
      </main>
      <Footer />
    </>
  );
}
