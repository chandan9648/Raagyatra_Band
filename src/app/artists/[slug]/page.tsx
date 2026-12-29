import Link from "next/link";
import { notFound } from "next/navigation";
import { adminDb } from "@/lib/firebase/admin";
import WhatsAppButton from "@/components/WhatsAppButton";
export const dynamic="force-dynamic";
export default async function ArtistProfile({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const snap=adminDb?await adminDb.collection("artists").where("slug","==",slug).where("published","==",true).limit(1).get():null;if(!snap||snap.empty)notFound();const data=snap.docs[0].data();const name=String(data.name||data.title||"Team Raagyatra artist");return <><section className="inner-hero"><div className="inner-hero-photo"/><div className="container inner-hero-content"><div className="eyebrow">ARTIST PROFILE / TEAM RAAGYATRA</div><h1>{name}</h1><p>{String(data.role||data.instrument||"Artist")}</p><p>{String(data.bio||data.description||"Artist biography to be added by Team Raagyatra.")}</p><WhatsAppButton label={`Ask about ${name}`}/></div></section><section className="section"><div className="container"><Link className="text-link" href="/artists">Meet all artists</Link></div></section></>}
