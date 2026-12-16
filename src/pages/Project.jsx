import { useState } from "react";
import { FaArrowRight, FaExternalLinkAlt, FaGithub, FaTimes } from "react-icons/fa";
import styles from "../styles/Project.module.css";
import { projects } from "../data/portfolioData";
import { useDialog } from "../hooks/useDialog";

// Stand-in for a project without a screenshot: the survey grid with its name,
// rather than fake interface panels
function PreviewPlaceholder({ project }) {
  return (
    <div className={styles.previewBody}>
      <strong>{project.title}</strong>
      <small>{project.subtitle}</small>
    </div>
  );
}

export default function Project() {
  const [selectedProject, setSelectedProject] = useState(null);
  const closeModal = () => setSelectedProject(null);

  // Handles Escape, background scroll lock, Tab trapping and focus restore.
  const modalRef = useDialog(Boolean(selectedProject), closeModal);

  return (
    <section id="project" className={styles.project}>
      <div className="container">
        <div className="section-head reveal">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-lead">Selected work, from landing pages and dashboards to full-stack apps.</p>
        </div>

        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            // A plate on the sheet: the framed screenshot carries the card,
            // the text sits on the page, actions on a hairline below
            <article
              key={project.title}
              className={`${styles.projCard} reveal`}
              style={{ transitionDelay: `${index * 0.08}s` }}
            >
              <div className={`${styles.projectPreview} ${styles[project.preview]}`}>
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className={styles.cardPreviewImage}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <PreviewPlaceholder project={project} />
                )}
              </div>

              <div className={styles.cardBody}>
                <div className={styles.plateHead}>
                  <h3 className={styles.projTitle}>{project.title}</h3>
                  <p className={styles.projSubtitle}>{project.subtitle}</p>
                </div>
                <p className={styles.projDesc}>{project.desc}</p>

                <div className={styles.projTags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.projTag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className={styles.projectActions}>
                {/* Stretched over the whole plate, so clicking the screenshot opens details too */}
                <button
                  type="button"
                  className={styles.detailBtn}
                  onClick={() => setSelectedProject(project)}
                  aria-haspopup="dialog"
                  aria-label={`Details: ${project.title}`}
                >
                  Details
                  <FaArrowRight aria-hidden="true" />
                </button>
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Live demo: ${project.title} (opens in a new tab)`}
                  >
                    Live demo
                    <FaExternalLinkAlt aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.sourceLink}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Source: ${project.title} on GitHub (opens in a new tab)`}
                >
                  <FaGithub aria-hidden="true" />
                  Source
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className={styles.modalOverlay} role="presentation" onClick={closeModal}>
          <article
            ref={modalRef}
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className={styles.closeBtn}
              onClick={closeModal}
              aria-label="Close project detail"
            >
              <FaTimes />
            </button>

            <div className={`${styles.projectPreview} ${styles.modalPreview} ${styles[selectedProject.preview]}`}>
              {selectedProject.image ? (
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} preview`}
                  className={styles.modalImage}
                  width={selectedProject.imageWidth}
                  height={selectedProject.imageHeight}
                  decoding="async"
                />
              ) : (
                <PreviewPlaceholder project={selectedProject} />
              )}
            </div>

            <h3 id="project-detail-title" className={styles.modalTitle}>{selectedProject.title}</h3>
            <p className={styles.modalSubtitle}>{selectedProject.subtitle}</p>
            <div className={styles.modalTagRow}>
              {selectedProject.tags.map((tag) => (
                <span key={tag} className={styles.projTag}>{tag}</span>
              ))}
            </div>
            <p className={styles.modalDesc}>{selectedProject.desc}</p>
            <p className={styles.modalImpact}>{selectedProject.impact}</p>

            <div className={styles.detailGrid}>
              <div>
                <h4>Key Features</h4>
                <ul>
                  {selectedProject.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Challenge</h4>
                <p>{selectedProject.challenge}</p>
              </div>
            </div>

            <div className={styles.modalActions}>
              {selectedProject.liveLink && (
                <a className="btn btn-primary" href={selectedProject.liveLink} target="_blank" rel="noreferrer">
                  Live demo
                </a>
              )}
              <a
                className={`btn ${selectedProject.liveLink ? "btn-outline" : "btn-primary"}`}
                href={selectedProject.sourceLink}
                target="_blank"
                rel="noreferrer"
              >
                Source code
              </a>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
