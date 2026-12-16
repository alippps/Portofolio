import styles from "../styles/TechStack.module.css";
import { stackGroups, experience } from "../data/portfolioData";

// A tool counts as "used at work" when it appears in any job's tags.
const workTools = new Set(experience.flatMap((job) => job.tags));

// Each layer split into what is used at work and what comes from side projects
const rows = stackGroups.map(({ layer, items }) => ({
  layer,
  work: items.filter((name) => workTools.has(name)),
  side: items.filter((name) => !workTools.has(name)),
}));

function ToolList({ tools }) {
  if (tools.length === 0) {
    return (
      <span className={styles.none}>
        <span aria-hidden="true">—</span>
        <span className={styles.srOnly}>None</span>
      </span>
    );
  }

  return (
    <ul className={styles.list}>
      {tools.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}

// Read as the full version of the hero's Stack legend: one row per layer,
// with the split between work and side projects carried by the columns.
export default function TechStack() {
  return (
    <table className={styles.sheet}>
      <thead>
        <tr>
          <td className={styles.corner}>
            <h3 className={`section-label ${styles.label}`}>Tech Stack</h3>
          </td>
          <th scope="col">At work</th>
          <th scope="col">Side projects</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ layer, work, side }) => (
          <tr key={layer}>
            <th scope="row">{layer}</th>
            <td
              className={`${styles.work} ${work.length ? "" : styles.empty}`}
              data-label="At work"
            >
              <ToolList tools={work} />
            </td>
            <td
              className={`${styles.side} ${side.length ? "" : styles.empty}`}
              data-label="Side projects"
            >
              <ToolList tools={side} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
