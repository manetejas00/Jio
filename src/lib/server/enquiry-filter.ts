export function enquiryFilter(params:URLSearchParams) {
 const status=params.get("status") || "";
 if(status && !["new","contacted","closed"].includes(status))throw new Error("Invalid status");
 const search=(params.get("q") || "").trim().slice(0,120);
 const clauses:string[]=[], args:string[]=[];
 if(status){clauses.push("status=?");args.push(status);}
 if(search){clauses.push("LOCATE(?, CONCAT_WS(' ',name,email,brand,service,message)) > 0");args.push(search);}
 return {where:clauses.length?" WHERE "+clauses.join(" AND "):"",args};
}
