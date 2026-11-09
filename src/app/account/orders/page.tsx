import { PageMotion } from "@/animations/PageMotion";
import { OrdersView } from "./OrdersView";

export const metadata = {
  title: "Campaign Engagements",
  description: "Your active JIO Marketing campaigns and digital marketing scopes.",
};

export default function AccountOrdersPage() {
  return <PageMotion><OrdersView /></PageMotion>;
}
