import { notifyOwner } from "@/lib/inquiryAlert";
import { put } from "@vercel/blob";

const recent = new Map<string,number>();
export async function POST(req: Request) {
  const reject = (status:number) => new Response(null,{status});
  if (req.headers.get("origin") !== new URL(req.url).origin ||
      req.headers.get("content-type") !== "application/json") return reject(403);
  const size = Number(req.headers.get("content-length"));
  if (!size || size > 12000) return reject(413);
  const data = await req.json().catch(()=>null);
  if (!data || data.website !== "") return reject(400);
  const fields:Record<string,string> = {};
  for (const key of ["name","brand","email","problem","date","time"]) {
    if (typeof data[key] !== "string" || data[key].length > (key==="problem"?700:254)) return reject(400);
    fields[key]=data[key].trim();
  }
  const {name,problem,email,date,time}=fields;
  if (!name || !problem || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
     (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) ||
     (time && (!date || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)))) return reject(400);
  const ip=req.headers.get("x-real-ip") || "unknown";
  const now=Date.now();
  recent.forEach((expiry,key)=>{ if(expiry<=now) recent.delete(key); });
  if(recent.has(ip)) return reject(429);
  recent.set(ip,now+15000);
  const received=new Date(now).toISOString();
  try {
    await put("inquiries/"+received.replace(/:/g,"-")+".json",
      JSON.stringify({received,...fields,timezone:"America/New_York"},null,2),
      {access:"private",addRandomSuffix:true,contentType:"application/json"});
    await notifyOwner(received);
    return Response.json({saved:true});
  } catch {
    recent.delete(ip);
    return reject(503);
  }
}
