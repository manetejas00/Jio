import nextEnv from "@next/env";
const {loadEnvConfig}=nextEnv;
import mysql from "mysql2/promise";
import {readFileSync} from "node:fs";
loadEnvConfig(process.cwd());
for(const key of ["DB_HOST","DB_NAME","DB_USER","DB_PASSWORD"])if(!process.env[key])throw Error(`Set ${key} before migrating.`);
const connection=await mysql.createConnection({host:process.env.DB_HOST,port:Number(process.env.DB_PORT||3306),user:process.env.DB_USER,password:process.env.DB_PASSWORD,database:process.env.DB_NAME,...(process.env.DB_SSL==="true"?{ssl:{rejectUnauthorized:true}}:{})});
try {for(const sql of readFileSync("database/schema.sql","utf8").split(";").map(x=>x.trim()).filter(Boolean))await connection.query(sql);console.log("Database tables are ready.");}finally{await connection.end();}
