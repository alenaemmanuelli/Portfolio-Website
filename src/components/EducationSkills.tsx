import { useState } from "react";

const sections = ["Education", "Skills", "Certifications"];

const education = [
  {
    institution: "University of North Carolina at Charlotte",
    dates: "01/25 - 12/16",
    degree: "Bachelor of Arts, Information Technology | 3.75 GPA",
    honors: ["Chancellor’s List (Spring 2025)", "Dean’s List (Fall 2025)"],
  },
  {
    institution: "Central Piedmont Community College",
    dates: "08/22 - 12/24",
    degree: "Associate of Arts, Computer Science Pathway",
    honors: ["Dean’s List (Spring 2024)"],
  },
];

const skills = [
  {
    category: "Design and Research",
    details: [
      "Figma, Paper Prototyping, Wireframing, High-Fidelity Prototyping, User Interviews, Usability",
      "Testing, User Personas/Stories, Journey/Empathy Maps, Requirements Analysis, Information Architecture",
    ],
  },
  {
    category: "Front-End and Development",
    details: ["HTML, CSS, JavaScript, Python, Java, C, C#, MySQL"],
  },
  {
    category: "Tools",
    details: ["Figma, VS Code, Miro, Git, GitHub"],
  },
  {
    category: "Professional",
    details: ["Communication, teamwork, problem solving, interviewing, AI prompting and collaboration"],
  },
];

const certifications = [
  {
    name: "Google UX Design Professional Certificate",
    details: "Coursera | Expected 12/26",
  },
];

export function EducationSkills() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <div className="accordion">
      {sections.map((section) => {
        const isOpen = openSection === section;
        const isEducation = section === "Education";
        const isSkills = section === "Skills";
        const isCertifications = section === "Certifications";
        const panelId = `details-${section.toLowerCase()}`;

        return (
          <div
            className={`accordion__item${isEducation ? " accordion__item--education" : ""}${isSkills ? " accordion__item--skills" : ""}${isCertifications ? " accordion__item--certifications" : ""}`}
            key={section}
          >
            <button
              className="accordion__trigger"
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenSection(isOpen ? null : section)}
            >
              <span>{section}</span>
              <img
                className={isOpen ? "accordion__chevron is-open" : "accordion__chevron"}
                src={`${import.meta.env.BASE_URL}assets/dropdown-chevron.svg`}
                alt=""
              />
            </button>
            {isOpen && (
              <div
                className={`accordion__panel${isEducation ? " accordion__panel--education" : ""}${isSkills ? " accordion__panel--skills" : ""}${isCertifications ? " accordion__panel--certifications" : ""}`}
                id={panelId}
              >
                {isEducation ? (
                  <div className="education-details">
                    {education.map((school) => (
                      <article className="education-details__school" key={school.institution}>
                        <h3>{school.institution}</h3>
                        <p className="education-details__dates">{school.dates}</p>
                        <p>{school.degree}</p>
                        <ul>
                          {school.honors.map((honor) => (
                            <li key={honor}>{honor}</li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>
                ) : isSkills ? (
                  <div className="skills-details">
                    {skills.map((skill) => (
                      <section className="skills-details__group" key={skill.category}>
                        <h3>{skill.category}</h3>
                        <p>
                          {skill.details.map((detail, index) => (
                            <span key={detail}>
                              {index > 0 && <br />}
                              {detail}
                            </span>
                          ))}
                        </p>
                      </section>
                    ))}
                  </div>
                ) : isCertifications ? (
                  <div className="certification-details">
                    {certifications.map((certification) => (
                      <article className="certification-details__item" key={certification.name}>
                        <h3>{certification.name}</h3>
                        <p>{certification.details}</p>
                      </article>
                    ))}
                  </div>
                ) : (
                  "Details will be added soon."
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
