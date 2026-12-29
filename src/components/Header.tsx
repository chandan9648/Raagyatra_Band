"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
const links=[["Home","/"],["About","/about"],["Artists","/artists"],["Performances","/performances"],["Gallery","/gallery"],["Media","/media"]];
export default function Header(){const [open,setOpen]=useState(false);return <header className="header"><div className="container nav"><Link href="/" className="brand" onClick={()=>setOpen(false)} aria-label="Raag Yatra home"><Image src="/raag-yatra-logo.png" alt="Raag Yatra Band — A Journey Through Music" width={2136} height={768} priority className="brand-logo"/></Link><nav className="desktop-links" aria-label="Main navigation">{links.map(([name,url])=><Link key={url} href={url}>{name}</Link>)}<Link href="/contact">Contact</Link></nav><a href={getWhatsAppUrl()} target="_blank" rel="noreferrer" className="nav-cta">BOOK US <ArrowUpRight size={15}/></a><button className="mobile-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>{open&&<nav className="mobile-nav" aria-label="Mobile navigation">{links.map(([name,url],index)=><Link key={url} href={url} onClick={()=>setOpen(false)}><span>{String(index+1).padStart(2,"0")}</span>{name}<ArrowUpRight size={17}/></Link>)}<Link href="/contact" onClick={()=>setOpen(false)}><span>07</span>Contact<ArrowUpRight size={17}/></Link><a className="mobile-book" href={getWhatsAppUrl()} target="_blank" rel="noreferrer" onClick={()=>setOpen(false)}>Book on WhatsApp <ArrowUpRight size={17}/></a></nav>}</header>}

