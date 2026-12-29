"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
const links = [["Home", "/"],["About", "/about"],["Artists", "/artists"],["Performances", "/performances"],["Gallery", "/gallery"],["Media", "/media"]];
export default function Header() {
 const [open,setOpen]=useState(false);
 return <header className="header"><div className="container nav"><Link href="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark">R</span><span className="brand-name">TEAM <b>RAAGYATRA</b><small>A JOURNEY THROUGH MUSIC</small></span></Link><nav className="desktop-links" aria-label="Main navigation">{links.map(([n,u])=><Link key={u} href={u}>{n}</Link>)}<Link href="/contact">Contact</Link></nav><a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="nav-cta">BOOK US <ArrowUpRight size={15}/></a><button className="mobile-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>{open&&<nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([n,u],i)=><Link key={u} href={u} onClick={()=>setOpen(false)}><span>0{i+1}</span>{n}<ArrowUpRight size={17}/></Link>)}<Link href="/contact" onClick={()=>setOpen(false)}><span>06</span>Contact<ArrowUpRight size={17}/></Link><a className="mobile-book" href={getWhatsAppUrl()} target="_blank" rel="noreferrer" onClick={()=>setOpen(false)}>Book on WhatsApp <ArrowUpRight size={17}/></a></nav>}</header>;
}


