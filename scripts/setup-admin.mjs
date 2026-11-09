import {randomBytes,scryptSync} from "node:crypto";
import {readFileSync,writeFileSync,existsSync,chmodSync} from "node:fs";
import {createInterface} from "node:readline/promises";
const file=".env.local";
const rl=createInterface({input:process.stdin,output:process.stdout});
console.log("Choose an admin password (input is visible locally; it is never logged or saved in plain text).");
const password=await rl.question("Admin password (at least 14 characters): ");rl.close();
if(password.length<14 || password.length>256)throw Error("Use 14–256 characters.");
const salt=randomBytes(24).toString("hex");
let env=existsSync(file)?readFileSync(file,"utf8"):readFileSync(".env.example","utf8");
for(const [key,value] of Object.entries({ADMIN_PASSWORD_HASH:`${salt}:${scryptSync(password,salt,64).toString("hex")}`,ADMIN_SESSION_SECRET:randomBytes(48).toString("hex")})){env=env.replace(new RegExp(`^${key}=.*$`,"m"),`${key}=${value}`);}
env=env.replace(/^ADMIN_LOGIN_PASSWORD=.*\n?/m, "");
writeFileSync(file,env,{mode:0o600});chmodSync(file,0o600);console.log("Admin credentials saved to .env.local. Restart the server; existing sessions are invalidated.");
