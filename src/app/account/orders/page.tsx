import { pageMetadata } from "@/lib/site";
import { PageMotion } from "@/animations/PageMotion";
import { OrdersView } from "./OrdersView";

export const metadata = pageMetadata("/account/orders");

export default function AccountOrdersPage() {
  return <PageMotion><OrdersView /></PageMotion>;
}
