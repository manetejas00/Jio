import { PageMotion } from "@/animations/PageMotion";
import { MotionHeading } from "@/animations/MotionHeading";
import styles from "../account.module.css";

export const metadata = {
  title: "Company Details",
  description: "Company details for your JIO Marketing client account.",
};

export default function SavedAddressPage() {
  return (
    <PageMotion><section className={styles.panel}>
      <MotionHeading as="h2">Company Details</MotionHeading>
      <p>No company details on file in this preview.</p>
    </section></PageMotion>
  );
}
