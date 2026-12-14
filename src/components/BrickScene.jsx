import styles from "../styles/About.module.css";
import { useThreeScene } from "../hooks/useThreeScene";

const load = () => import("../three/brickStack").then((m) => m.createBrickStack);

/**
 * A developer's desk in bricks that builds itself when it scrolls into view.
 * Decorative: clicking it rebuilds the desk, nothing else depends on it.
 */
export default function BrickScene() {
  const ref = useThreeScene(load);
  return (
    <figure className={styles.figure}>
      <div ref={ref} className={styles.bricks} aria-hidden="true" />
      <figcaption className={styles.figCaption}>
        <span>Fig. 01</span>
        <span>The desk, one brick at a time. Click to rebuild.</span>
      </figcaption>
    </figure>
  );
}
