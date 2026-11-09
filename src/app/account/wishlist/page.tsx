import { pageMetadata } from "@/lib/site";
import { PageMotion } from "@/animations/PageMotion";
import { MotionHeading } from "@/animations/MotionHeading";
import styles from "../account.module.css";

export const metadata = pageMetadata("/account/wishlist");

export default function WishlistPage() {
  return (
    <PageMotion><section className={styles.panel}>
      <MotionHeading as="h2">Saved Resources</MotionHeading>
      <p>You have no saved marketing resources or planning guides yet.</p>
    </section></PageMotion>
  );
}
