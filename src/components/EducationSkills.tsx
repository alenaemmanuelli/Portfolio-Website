import { useState } from "react";

const sections = ["Education", "Skills", "Certifications"];

export function EducationSkills() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <div className="accordion">
      {sections.map((section) => {
        const isOpen = openSection === section;
        const panelId = `details-${section.toLowerCase()}`;

        return (
          <div className="accordion__item" key={section}>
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
                src="/assets/dropdown-chevron.svg"
                alt=""
              />
            </button>
            {isOpen && (
              <div className="accordion__panel" id={panelId}>
                Details will be added soon.
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
