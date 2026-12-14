import styles from "../styles/Home.module.css";
import HeroScene from "../components/HeroScene";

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
          <p className={styles.homeRole}>Software Developer</p>
          <h1 className={styles.homeH1}>
            Alif <span>Farhan</span>
          </h1>
          <p className={styles.homeSub}>
            I build enterprise web apps with Angular and TypeScript at work, and
            responsive landing pages and dashboards with React on the side, with a
            focus on clean UI and practical performance. I work fluidly with AI as
            a collaborative tool.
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
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
