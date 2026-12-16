import styles from "../styles/About.module.css";
import { experience } from "../data/portfolioData";
import TechStack from "../components/TechStack";
import BrickScene from "../components/BrickScene";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={`${styles.aboutGrid} reveal`}>
          {/* Left: what I care about, then the short bio */}
          <div className={styles.aboutCopy}>
            <div className="section-head">
              <h2 className="section-title">
                Clear interfaces, reliable APIs, readable code.
              </h2>
            </div>

            <div className={styles.aboutText}>
              <p>
                I am a software developer with 2+ years of professional experience
                building enterprise web applications with Angular and TypeScript, and
                side projects with React.
              </p>
              <p>
                My focus is turning ideas into clear user interfaces, connecting them
                with reliable APIs, and keeping the codebase easy to understand as the
                product grows.
              </p>
            </div>
          </div>

          {/* Right: the brick stack */}
          <BrickScene />
        </div>

        {/* Experience */}
        <div className={`${styles.experience} reveal`}>
          <h3 className={`section-label ${styles.subLabel}`}>Experience</h3>
          <ol className={styles.timeline}>
            {experience.map((job) => (
              <li key={`${job.company}-${job.period}`} className={styles.job}>
                <span className={styles.jobPeriod}>{job.period}</span>
                <div>
                  <h4 className={styles.jobRole}>{job.role}</h4>
                  <p className={styles.jobCompany}>{job.company}</p>
                  <ul className={styles.jobPoints}>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className={styles.jobTags}>
                    {job.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Tech Stack, grouped by layer */}
        <div className={`${styles.techStack} reveal`}>
          <TechStack />
        </div>
      </div>
    </section>
  );
}
