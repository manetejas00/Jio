import {NextRequest} from "next/server";
import type {RowDataPacket} from "mysql2/promise";
import {db} from "@/lib/server/db";
import {authenticated,json} from "@/lib/server/security";
export async function GET(req:NextRequest){
 try {
  if(!authenticated(req))return json({error:"Please sign in."},401);
  const [[counts],[services],[daily]]=await Promise.all([
   db().query<RowDataPacket[]>("SELECT COUNT(*) total, COALESCE(SUM(status='new'),0) newCount, COALESCE(SUM(status='contacted'),0) contactedCount, COALESCE(SUM(status='closed'),0) closedCount, COALESCE(SUM(created_at >= UTC_DATE()),0) today, COALESCE(SUM(created_at >= UTC_DATE() - INTERVAL 29 DAY),0) last30 FROM enquiries"),
   db().query<RowDataPacket[]>("SELECT service, COUNT(*) count FROM enquiries GROUP BY service ORDER BY count DESC, service ASC"),
   db().query<RowDataPacket[]>("SELECT DATE_FORMAT(created_at,'%Y-%m-%d') day,COUNT(*) count FROM enquiries WHERE created_at >= UTC_DATE() - INTERVAL 13 DAY GROUP BY day ORDER BY day")
  ]);
  const c=counts[0];return json({total:Number(c.total),new:Number(c.newCount),contacted:Number(c.contactedCount),closed:Number(c.closedCount),today:Number(c.today),last30:Number(c.last30),services:services.map(s=>({service:s.service,count:Number(s.count)})),daily:daily.map(d=>({day:d.day,count:Number(d.count)}))});
 }catch{return json({error:"Unable to load dashboard. Please try again."},503);}
}
