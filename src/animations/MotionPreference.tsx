"use client";
import { createContext,useContext,useLayoutEffect,useState,useSyncExternalStore,type ReactNode } from "react";
import { MagneticButton } from "@/components/MagneticControl";
const Preference=createContext({reduced:false,system:false,toggle:()=>{}});
function subscribe(callback:()=>void){const query=matchMedia("(prefers-reduced-motion: reduce)");query.addEventListener("change",callback);return()=>query.removeEventListener("change",callback);}
function snapshot(){return matchMedia("(prefers-reduced-motion: reduce)").matches;}
export function MotionPreferenceProvider({children}:{children:ReactNode}){
 const [manual,setManual]=useState(false);const system=useSyncExternalStore(subscribe,snapshot,()=>false);const reduced=manual||system;
 useLayoutEffect(()=>{document.documentElement.setAttribute("data-reduced-motion",String(reduced));return()=>document.documentElement.removeAttribute("data-reduced-motion");},[reduced]);
 return <Preference.Provider value={{reduced,system,toggle:()=>setManual(!manual)}}>{children}</Preference.Provider>;
}
export function useMotionPreference(){return useContext(Preference);}
export function MotionPreferenceControl(){const {reduced,system,toggle}=useMotionPreference();return <MagneticButton className="motion-preference" type="button" aria-pressed={reduced} disabled={system} onClick={toggle}>{system?"Reduced motion (system)":reduced?"Enable motion":"Reduce motion"}</MagneticButton>;}
export function motionAllowed(){return !matchMedia("(prefers-reduced-motion: reduce)").matches&&document.documentElement.getAttribute("data-reduced-motion")!=="true";}
