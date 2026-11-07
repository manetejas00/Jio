import { MotionHeading } from "@/animations/MotionHeading";
import styles from "./account.module.css";

export function ProfilePanel() {
  return (
    <section className={styles.panel}>
      <MotionHeading as="h2">Client Profile</MotionHeading>
      <p>Client profile management is in development. Active marketing deliverables are coordinated directly with your dedicated JIO Marketing account team.</p>
    </section>
  );
}
