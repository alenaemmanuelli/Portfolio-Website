export function ResumeCTA() {
  return (
    <div className="resume-cta">
      <button className="gradient-button" type="button" disabled>
        Download Resume
      </button>
      <p className="visually-hidden" aria-live="polite">
        Resume file coming soon.
      </p>
    </div>
  );
}
