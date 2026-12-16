import { FaFileDownload } from "react-icons/fa";
import styles from "../styles/Home.module.css";
import HeroScene from "../components/HeroScene";
import { contact } from "../data/portfolioData";

// Mirrors the Tech Stack section, grouped by layer: what I use at work
// (Angular + Go + PostgreSQL, BIRT on Tomcat, deployed on Kubernetes) and on the side.
const STACK = [
  ["Frontend", "Angular, TypeScript, React"],
  ["Backend", "Go, Node.js, PostgreSQL"],
  ["Infra", "Docker, Kubernetes, Tomcat"],
];

export default function Home() {
  return (
    <section id="home" className={styles.home}>
      <HeroScene />

      <div className={`container ${styles.homeInner}`}>
        <div className={styles.homeCopy}>
          <h1 className={styles.homeH1}>
            Alif <span>Farhan</span>
          </h1>
          {/* The positioning leads; the role is part of the sentence, not a kicker */}
          <p className={styles.homeLead}>
            Software developer who ships fast with AI and keeps the code readable.
          </p>
          <p className={styles.homeSub}>
            At work I build enterprise web apps with Angular and TypeScript. On the
            side, responsive landing pages and dashboards with React.
          </p>

          <div className={styles.btnRow}>
            <a href="#project" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-outline">Get in Touch</a>
          </div>
        </div>

        {/* Read like a map legend: the facts that used to sit in chips and the code card */}
        <dl className={styles.legend}>
          <div>
            <dt>Based</dt>
            <dd>
              Jakarta, Indonesia
              <span className={styles.legendNote}>6.21° S, 106.85° E</span>
            </dd>
          </div>
          <div>
            <dt>Experience</dt>
            <dd>
              2+ years
              <span className={styles.legendNote}>15+ projects shipped</span>
            </dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd className={styles.legendStack}>
              {STACK.map(([layer, items]) => (
                <span key={layer}>
                  <em>{layer}</em> {items}
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>
              <span className={styles.status}>
                <span className={styles.statusDot} aria-hidden="true" />
                Available for freelance
              </span>
              <span className={styles.legendNote}>Open to new roles</span>
              {/* The recruiter door sits with availability, where a hiring reader looks */}
              <a href={contact.cv} download="Alif-Farhan-CV.pdf" className={styles.cvLink}>
                <FaFileDownload aria-hidden="true" />
                Download CV
                <span className={styles.cvMeta}>PDF</span>
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
