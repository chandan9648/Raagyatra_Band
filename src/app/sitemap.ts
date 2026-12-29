import type { MetadataRoute } from "next";
const base=process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
export default function sitemap():MetadataRoute.Sitemap{if(!base)return[];const routes=["","about","artists","performances","gallery","media","achievements","contact","privacy","terms"];return routes.map((route)=>({url:`${base}${route?`/${route}`:""}`,lastModified:new Date(),changeFrequency:route===""?"weekly":"monthly",priority:route===""?1:route==="contact"?.8:.65}))}


