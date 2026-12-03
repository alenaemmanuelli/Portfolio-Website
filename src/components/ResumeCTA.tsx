export function ResumeCTA() {
  return (
    <div className="resume-cta">
      <a
        className="gradient-button"
        href={`${import.meta.env.BASE_URL}resume.pdf`}
        download="Alena-Emmanuelli-Resume.pdf"
      >
        Download Resume
      </a>
    </div>
  );
}
