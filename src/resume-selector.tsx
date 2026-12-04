import { createRoot } from "react-dom/client";
import { useState } from "react";

interface ResumeOption {
  description: string;
  href: string;
  title: string;
}

function ResumeSelector({ resumes }: { resumes: ResumeOption[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredResumes = resumes.filter(({ description, title }) =>
    `${title} ${description}`.toLowerCase().includes(normalizedQuery),
  );

  return (
    <>
      <div className="resume-search">
        <label htmlFor="resume-search">Find a resume</label>
        <input
          id="resume-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          placeholder="Search by role or skill"
          autoComplete="off"
        />
      </div>
      <p className="resume-results" role="status" aria-live="polite">
        {filteredResumes.length} {filteredResumes.length === 1 ? "resume" : "resumes"}
      </p>
      <div className="resume-grid">
        {filteredResumes.length > 0 ? (
          filteredResumes.map(({ description, href, title }) => (
            <a className="resume-card" href={href} key={href}>
              <span className="name">{title}</span>
              <span className="desc">{description}</span>
            </a>
          ))
        ) : (
          <p className="resume-empty">No resumes match that search. Try another role or skill.</p>
        )}
      </div>
    </>
  );
}

const rootElement = document.querySelector<HTMLElement>("#resume-selector-root");
const resumes = rootElement
  ? Array.from(rootElement.querySelectorAll<HTMLAnchorElement>(".resume-card"))
      .map((card): ResumeOption | null => {
        const title = card.querySelector(".name")?.textContent?.trim();
        const description = card.querySelector(".desc")?.textContent?.trim();
        const href = card.getAttribute("href");
        return title && description && href ? { title, description, href } : null;
      })
      .filter((resume): resume is ResumeOption => resume !== null)
  : [];

if (rootElement && resumes.length > 0) {
  createRoot(rootElement).render(<ResumeSelector resumes={resumes} />);
}
