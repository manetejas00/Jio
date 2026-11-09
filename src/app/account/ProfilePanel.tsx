import { MotionHeading } from "@/animations/MotionHeading";
import styles from "./account.module.css";

export function ProfilePanel() {
  return (
    <section className={styles.panel}>
      <MotionHeading as="h2">Client Profile</MotionHeading>
      <p>This is a placeholder for a client profile. No client account is connected, and this preview does not store personal or company details.</p><p>Client profile management is in development. Active marketing deliverables are coordinated directly with your dedicated JIO Marketing account team.</p>
    </section>
  );
}
