import { MarketingAnswers } from "@/components/MarketingAnswers";
import { StructuredData } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/site";
import { FlowHome } from "@/components/FlowHome";
export default function Home() { return <><StructuredData path="/"/><FlowHome /><MarketingAnswers/></>; }

export const metadata = pageMetadata("/");
