import type {Metadata} from "next";
import AdminPanel from "./panel";
export const metadata:Metadata={title:"Enquiries | JIO Marketing",robots:{index:false,follow:false}};
export default function Admin(){return <AdminPanel/>;}
