import type {Metadata} from "next";
import {Suspense} from "react";
import AdminPanel from "./panel";
export const metadata:Metadata={title:"Admin workspace | JIO Marketing",robots:{index:false,follow:false}};
export default function Admin(){return <Suspense fallback={<div style={{minHeight:"100vh",background:"#f5f7fb",color:"#172033",padding:40}}>Loading your workspace…</div>}><AdminPanel/></Suspense>;}
