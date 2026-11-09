import { PageMotion } from "@/animations/PageMotion";
import { ProfilePanel } from "./ProfilePanel";

export const metadata = {
  title: "Client Profile",
  description: "Your JIO Marketing client profile.",
};

export default function ProfilePage() {
  return <PageMotion><ProfilePanel /></PageMotion>;
}
