import {createHmac, randomBytes, timingSafeEqual, scryptSync} from "node:crypto";
import {NextRequest, NextResponse} from "next/server";
import type {RowDataPacket} from "mysql2/promise";
import {db} from "./db";
export const cookieName="jio_admin";
function secret() {const value=process.env.ADMIN_SESSION_SECRET;if(!value || value.length<32) throw new Error("Admin session is not configured");return value;}
function sign(value:string) {return createHmac("sha256",secret()).update(value).digest("hex");}
export function session() {const value=`${Date.now()+8*60*60*1000}.${randomBytes(24).toString("hex")}`;return `${value}.${sign(value)}`;}
export function authenticated(req:NextRequest) {const token=req.cookies.get(cookieName)?.value;if(!token)return false;const parts=token.split(".");if(parts.length!==3 || !/^\d+$/.test(parts[0]) || Number(parts[0])<Date.now())return false;const expected=Buffer.from(sign(`${parts[0]}.${parts[1]}`));const actual=Buffer.from(parts[2]);return actual.length===expected.length && timingSafeEqual(actual,expected);}
export function passwordValid(password:string) {const [salt,hash]= (process.env.ADMIN_PASSWORD_HASH || "").split(":");if(!salt || !/^[a-f0-9]{128}$/.test(hash || ""))throw new Error("Admin password is not configured");return timingSafeEqual(scryptSync(password,salt,64),Buffer.from(hash,"hex"));}
export function sameOrigin(req:NextRequest) {return req.headers.get("origin")===new URL(process.env.APP_ORIGIN || req.url).origin;}
export function json(body:unknown,status=200) {return NextResponse.json(body,{status,headers:{"Cache-Control":"no-store"}});}
export async function limited(req:NextRequest,scope:string,max:number) {
 // Set TRUST_PROXY=true only when a trusted proxy overwrites X-Forwarded-For.
 const ip=process.env.TRUST_PROXY==="true" ? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown" : "shared";
 const window=Math.floor(Date.now()/900000), bucket=createHmac("sha256",secret()).update(`${scope}:${ip}:${window}`).digest("hex");
 await db().execute("INSERT INTO request_limits (bucket,attempts,expires_at) VALUES (?,1,?) ON DUPLICATE KEY UPDATE attempts=attempts+1",[bucket,(window+1)*900000]);
 const [rows]=await db().execute<RowDataPacket[]>("SELECT attempts FROM request_limits WHERE bucket=?",[bucket]);
 await db().execute("DELETE FROM request_limits WHERE expires_at < ? LIMIT 100",[Date.now()]);
 return Number(rows[0].attempts)>max;
}
export async function readBody(req:NextRequest) {if(!req.headers.get("content-type")?.includes("application/json"))throw new Error("Invalid request");const reader=req.body?.getReader();if(!reader)throw new Error("Invalid request");let size=0,text="";const decoder=new TextDecoder();while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>16384){await reader.cancel();throw new Error("Request is too large");}text+=decoder.decode(value,{stream:true});}return JSON.parse(text+decoder.decode());}
