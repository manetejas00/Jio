import {NextRequest} from "next/server";
import {db} from "@/lib/server/db";
import {json,limited,readBody,sameOrigin} from "@/lib/server/security";
export async function POST(req:NextRequest) {
 if(!sameOrigin(req))return json({error:"Request origin is not allowed."},403);
 try {
  if(await limited(req,"enquiry",10))return json({error:"Too many requests. Please try again later."},429);
  let body;try{body=await readBody(req);}catch{return json({error:"Invalid request."},400);}
  if(!body || typeof body!=="object")return json({error:"Invalid enquiry."},400);
  const fields=["name","email","brand","service","message"] as const;
  const data=Object.fromEntries(fields.map(key=>[key,typeof body[key]==="string"?body[key].trim():""]));
  if(!data.name || data.name.length>120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length>254 || data.brand.length>120 || !data.service || data.service.length>160 || data.message.length<20 || data.message.length>4000)return json({error:"Please check the required fields."},400);
  await db().execute("INSERT INTO enquiries (name,email,brand,service,message) VALUES (?,?,?,?,?)",fields.map(key=>data[key]));
  return json({ok:true},201);
 }catch{return json({error:"We could not save your enquiry. Please try again later."},503);}
}
