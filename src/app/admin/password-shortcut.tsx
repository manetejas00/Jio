"use client";
import {useState,type FormEvent} from "react";
import s from "./panel.module.css";
const storageKey="jio.admin.saved-password";
export function PasswordShortcut(){
 const [open,setOpen]=useState(false);
 const [draft,setDraft]=useState("");
 const [notice,setNotice]=useState("");
 const [manual,setManual]=useState("");
 async function copy(){
  setNotice("");
  try{
   const password=localStorage.getItem(storageKey);
   if(!password){setOpen(true);setNotice("Save your admin password once on this browser, then use Copy password whenever you need it.");return;}
   try{await navigator.clipboard.writeText(password);setNotice("Password copied. Paste it into the sign-in field.");setOpen(false);setManual("");}
   catch{setManual(password);setOpen(true);setNotice("Select and copy your saved password below.");}
  }catch{setOpen(true);setNotice("This browser does not allow saved passwords here. You can still sign in using the password field.");}
 }
 function save(event:FormEvent){
  event.preventDefault();
  try{localStorage.setItem(storageKey,draft);setDraft("");setManual("");setOpen(false);setNotice("Password saved on this browser. Click Copy password to use it.");}
  catch{setNotice("Your browser could not save the password. Please use the sign-in field.");}
 }
 function forget(){try{localStorage.removeItem(storageKey);setManual("");setDraft("");setNotice("Saved password removed from this browser.");}catch{setNotice("Unable to remove the saved password.");}}
 return <div className={s.passwordTools} data-clarity-mask="true"><div className={s.passwordActions}><button type="button" className={s.passwordTrigger} onClick={copy}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V3H3v13h5"/></svg>Copy password</button><button type="button" className={s.passwordManage} onClick={()=>{setOpen(!open);setManual("");}} aria-expanded={open} aria-controls="saved-password-tools">Manage</button></div>{notice&&<p className={s.passwordNotice} role="status">{notice}</p>}{open&&<section className={s.passwordPopover} id="saved-password-tools" aria-label="Saved password"><div><h3>Your saved password</h3><button type="button" className={s.iconButton} aria-label="Close saved password settings" onClick={()=>{setOpen(false);setManual("");setDraft("");}}>×</button></div><p>Only this browser can use the password you save here. Visitors on other browsers cannot copy it.</p>{manual&&<label className={s.passwordManual}>Saved password<input type="text" readOnly value={manual} onFocus={event=>event.target.select()} autoComplete="off"/></label>}<form onSubmit={save}><label htmlFor="password-to-save">Save or replace your admin password</label><input id="password-to-save" type="password" autoComplete="off" required minLength={1} maxLength={256} value={draft} onChange={event=>setDraft(event.target.value)} placeholder="Enter your admin password once"/><button className={s.primary} type="submit">Save on this browser</button></form><button type="button" className={s.passwordForget} onClick={forget}>Forget saved password</button></section>}</div>;
}
