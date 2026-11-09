import mysql, { type Pool } from "mysql2/promise";
let pool: Pool | undefined;
export function db() {
  for (const key of ["DB_HOST", "DB_NAME", "DB_USER", "DB_PASSWORD"]) if (!process.env[key]) throw new Error("Database is not configured");
  return pool ??= mysql.createPool({host:process.env.DB_HOST, port:Number(process.env.DB_PORT || 3306), database:process.env.DB_NAME, user:process.env.DB_USER, password:process.env.DB_PASSWORD, connectionLimit:5, connectTimeout:10000, charset:"utf8mb4", timezone:"Z", ...(process.env.DB_SSL === "true" ? {ssl:{rejectUnauthorized:true}} : {})});
}
