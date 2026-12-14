import styles from "../styles/About.module.css";
import { stats, experience } from "../data/portfolioData";
import SkillsMarquee from "../components/SkillsMarquee";
import BrickScene from "../components/BrickScene";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={`${styles.aboutGrid} reveal`}>
          {/* Left: bio, with the numbers underneath as a legend */}
          <div className={styles.aboutCopy}>
            <div className="section-head">
              <p className="section-label">About Me</p>
              <h2 className="section-title">Who Am I?</h2>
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

            <dl className={styles.statsRow}>
              {stats.map(({ number, description }) => (
                <div className={styles.stat} key={description}>
                  <dt className={styles.statDesc}>{description}</dt>
                  <dd className={styles.statNum}>{number}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: the brick stack */}
          <BrickScene />
        </div>

        {/* Experience */}
        <div className={`${styles.experience} reveal`}>
          <p className={`section-label ${styles.subLabel}`}>Experience</p>
          <ol className={styles.timeline}>
            {experience.map((job) => (
              <li key={`${job.company}-${job.period}`} className={styles.job}>
                <span className={styles.jobPeriod}>{job.period}</span>
                <div>
                  <h3 className={styles.jobRole}>{job.role}</h3>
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

        {/* Tech Stack Marquee */}
        <div className={`${styles.techStack} reveal`}>
          <p className={`section-label ${styles.subLabel}`}>Tech Stack</p>
          <SkillsMarquee />
        </div>
      </div>
    </section>
  );
}
