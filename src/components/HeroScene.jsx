import styles from "../styles/HeroScene.module.css";
import { useThreeScene } from "../hooks/useThreeScene";

const load = () => import("../three/contourField").then((m) => m.createContourField);

/** Decorative contour-map background for the hero. */
export default function HeroScene() {
  const ref = useThreeScene(load);
  return <div ref={ref} className={styles.scene} aria-hidden="true" />;
}
