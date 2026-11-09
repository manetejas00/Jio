import { PageMotion } from "@/animations/PageMotion";
import { MotionHeading } from "@/animations/MotionHeading";
import styles from "../account.module.css";

export const metadata = {
  title: "Security Settings",
  description: "Security settings for your JIO Marketing client account.",
};

export default function ChangePasswordPage() {
  return (
    <PageMotion><section className={styles.panel}>
      <MotionHeading as="h2">Security Settings</MotionHeading>
      <p>Security settings and authentication controls are not active in this frontend preview.</p>
    </section></PageMotion>
  );
}
