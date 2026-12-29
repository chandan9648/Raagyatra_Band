import type { Metadata } from "next";
import GalleryExperience from "@/components/GalleryExperience";
export const metadata:Metadata={title:"Gallery",description:"Browse moments from live music, backstage and the Team Raagyatra journey."};
export default function GalleryPage(){return <><section className="inner-hero"><div className="inner-hero-photo"/><div className="container inner-hero-content"><div className="eyebrow">THROUGH OUR LENS</div><h1>Beyond the<br/><em>spotlight.</em></h1><p>A photo journal for the stage, the rehearsal room and all the moments in between.</p></div></section><section className="section gallery-page"><div className="container"><GalleryExperience/></div></section></>}
