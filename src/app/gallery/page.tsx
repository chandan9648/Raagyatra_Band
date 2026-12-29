import type { Metadata } from "next";
import GalleryExperience from "@/components/GalleryExperience";
export const metadata:Metadata={title:"Gallery",description:"Browse the Raag Yatra Band gallery, with moments from live music, backstage, rehearsals, and special gatherings.",keywords:["Raag Yatra Band gallery","live music photos","band performance gallery"],alternates:process.env.NEXT_PUBLIC_SITE_URL?{canonical:"/gallery"}:undefined,openGraph:{title:"Raag Yatra Band Gallery",description:"Moments from live performances and the Raag Yatra journey."}};
export default function GalleryPage(){return <><section className="inner-hero"><div className="inner-hero-photo"/><div className="container inner-hero-content"><div className="eyebrow">THROUGH OUR LENS</div><h1>Beyond the<br/><em>spotlight.</em></h1><p>A photo journal for the stage, the rehearsal room and all the moments in between.</p></div></section><section className="section gallery-page"><div className="container"><GalleryExperience/></div></section></>}


