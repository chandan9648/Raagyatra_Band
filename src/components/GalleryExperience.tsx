"use client";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Images, X } from "lucide-react";
const categories=["All moments","Live performances","Backstage","Rehearsals","Group photos","Special moments"] as const;
type Category=typeof categories[number];
const photos:{src:string;alt:string;category:Exclude<Category,"All moments">;number:string}[]=[
 {src:"photo-1501386761578-eac5c94b800a",alt:"A concert crowd beneath stage lights",category:"Live performances",number:"01"},
 {src:"photo-1506157786151-b8491531f063",alt:"A live music audience gathered near the stage",category:"Live performances",number:"02"},
 {src:"photo-1470229722913-7c0e2dbbafd3",alt:"Colorful lights across a concert stage",category:"Live performances",number:"03"},
 {src:"photo-1524368535928-5b5e00ddc76b",alt:"People sharing a live music moment",category:"Group photos",number:"04"},
 {src:"photo-1459749411175-04bf5292ceea",alt:"Musicians performing on a warmly lit stage",category:"Live performances",number:"05"},
 {src:"photo-1492684223066-81342ee5ff30",alt:"A crowd enjoying an evening event",category:"Special moments",number:"06"},
 {src:"photo-1516280440614-37939bbacd81",alt:"A singer performing into a microphone",category:"Rehearsals",number:"07"},
 {src:"photo-1524368535928-5b5e00ddc76b",alt:"A candid moment among a music audience",category:"Backstage",number:"08"},
];
function source(id:string){return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=82`}
export default function GalleryExperience(){const [category,setCategory]=useState<Category>("All moments");const [selected,setSelected]=useState<number|null>(null);const visible=photos.map((p,i)=>({...p,index:i})).filter(p=>category==="All moments"||p.category===category);
function move(direction:number){if(selected===null)return;const current=visible.findIndex(p=>p.index===selected);const next=(current+direction+visible.length)%visible.length;setSelected(visible[next].index)}
useEffect(()=>{if(selected===null)return;function onKey(e:KeyboardEvent){if(e.key==="Escape")setSelected(null);if(e.key==="ArrowLeft"||e.key==="ArrowRight"){const list=photos.map((p,i)=>({...p,index:i})).filter(p=>category==="All moments"||p.category===category);const index=list.findIndex(p=>p.index===selected);const step=e.key==="ArrowLeft"?-1:1;setSelected(list[(index+step+list.length)%list.length].index)}}window.addEventListener("keydown",onKey);document.body.style.overflow="hidden";return()=>{window.removeEventListener("keydown",onKey);document.body.style.overflow=""}},[selected,category]);
return <><div className="gallery-filters" aria-label="Filter gallery">{categories.map(c=><button key={c} className={category===c?"selected":""} onClick={()=>{setCategory(c);setSelected(null)}}>{c}</button>)}</div><div className="gallery-masonry">{visible.map((photo,i)=><button className={`gallery-tile gallery-tile-${i%5}`} key={photo.number} onClick={()=>setSelected(photo.index)} aria-label={`Open image: ${photo.alt}`}><span className="gallery-tile-photo" role="img" aria-label={photo.alt} style={{backgroundImage:`url("${source(photo.src)}")`}}/><span className="gallery-tile-caption"><small>{photo.number} / {photo.category}</small><Images size={18}/></span></button>)}</div>{visible.length===0&&<p className="muted">No images in this category yet.</p>}{selected!==null&&<div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onClick={()=>setSelected(null)}><button className="lightbox-close" aria-label="Close gallery" onClick={()=>setSelected(null)}><X/></button><button className="lightbox-prev" aria-label="Previous image" onClick={e=>{e.stopPropagation();move(-1)}}><ArrowLeft/></button><div className="lightbox-image" role="img" aria-label={photos[selected].alt} style={{backgroundImage:`url("${source(photos[selected].src)}")`}} onClick={e=>e.stopPropagation()}/><button className="lightbox-next" aria-label="Next image" onClick={e=>{e.stopPropagation();move(1)}}><ArrowRight/></button><div className="lightbox-caption">{photos[selected].category} <span>{photos[selected].number} / {String(photos.length).padStart(2,"0")}</span></div></div>}</>}


