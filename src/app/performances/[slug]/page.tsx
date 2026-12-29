import Link from "next/link";
import { notFound } from "next/navigation";
import { adminDb } from "@/lib/firebase/admin";
import WhatsAppButton from "@/components/WhatsAppButton";
export const dynamic="force-dynamic";
export default async function PerformanceDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const snap=adminDb?await adminDb.collection("performances").where("slug","==",slug).where("published","==",true).limit(1).get():null;if(!snap||snap.empty)notFound();const data=snap.docs[0].data();return <><section className="inner-hero"><div className="inner-hero-photo"/><div className="container inner-hero-content"><div className="eyebrow">RAAG YATRA / PERFORMANCE</div><h1>{String(data.title||"Live performance")}</h1><p>{String(data.description||"Performance story to be added by Raag Yatra.")}</p><div className="performance-facts">{data.date&&<span>{String(data.date)}</span>}{data.location&&<span>{String(data.location)}</span>}</div></div></section><section className="section"><div className="container"><div className="eyebrow">BRING US TO YOUR EVENT</div><h2 className="section-title">Let’s make your <em>moment.</em></h2><WhatsAppButton label="Ask about a booking"/><p><Link className="text-link" href="/performances">Back to performances</Link></p></div></section></>}

