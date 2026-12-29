import Link from "next/link";
import WhatsAppButton from "@/components/WhatsAppButton";
import { MessageCircle, Music2 } from "lucide-react";
export default function Contact(){return <section className="inner-hero"><div className="inner-hero-photo"/><div className="container contact-layout inner-hero-content"><div><div className="eyebrow">LET&apos;s CONNECT</div><h1>Let&apos;s make<br/><em>music together.</em></h1><p>Tell us about your event, your date and the kind of atmosphere you are imagining. We will take it from there.</p><WhatsAppButton label="Start a WhatsApp inquiry"/><div className="contact-note"><MessageCircle size={17}/> Your message opens in WhatsApp. No booking is confirmed until the details are agreed directly.</div></div><div className="contact-card"><span className="contact-symbol"><Music2 size={24}/></span><span className="eyebrow">BOOKING INQUIRIES</span><h2>Start a conversation.</h2><p className="muted">Share your event type, date and location so we can discuss availability and details.</p><Link href="/" className="contact-back">Raag Yatra <span>A JOURNEY THROUGH MUSIC</span></Link></div></div></section>}


