import { pageMetadata } from "@/lib/site";
import { PageMotion } from "@/animations/PageMotion";
import { ProfilePanel } from "./ProfilePanel";

export const metadata = pageMetadata("/account");

export default function ProfilePage() {
  return <PageMotion><ProfilePanel /></PageMotion>;
}
