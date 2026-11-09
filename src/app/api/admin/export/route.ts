import {csvCell as cell} from "@/lib/server/csv";
import {NextRequest} from "next/server";
import type {RowDataPacket} from "mysql2/promise";
import {db} from "@/lib/server/db";
import {authenticated,json} from "@/lib/server/security";
import {enquiryFilter} from "@/lib/server/enquiry-filter";
export async function GET(req:NextRequest){try{
 if(!authenticated(req))return json({error:"Please sign in."},401);
 let filter;try{filter=enquiryFilter(req.nextUrl.searchParams);}catch{return json({error:"Invalid filter."},400);}
 const columns=["id","name","email","brand","service","message","status","created_at"];
 const [rows]=await db().query<RowDataPacket[]>(`SELECT id,name,email,brand,service,message,status,DATE_FORMAT(created_at,'%Y-%m-%d %H:%i:%s') created_at FROM enquiries${filter.where} ORDER BY id DESC LIMIT 10000`,filter.args);
 const csv=[columns.map(cell).join(","),...rows.map(row=>columns.map(key=>cell(row[key])).join(","))].join("\r\n");
 return new Response("\uFEFF"+csv,{headers:{"Content-Type":"text/csv; charset=utf-8","Content-Disposition":'attachment; filename="jio-enquiries.csv"',"Cache-Control":"no-store"}});
 }catch{return json({error:"Unable to export enquiries."},503);}}
