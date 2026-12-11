import {useLayoutEffect,useRef} from "react";
import {festival,route} from "../data";
const destinations=route.filter(row=>["events","gaming","competitions"].includes(row[0]));
function Art({id}:{id:string}){
 const image=route.find(row=>row[0]===id)?.[2];
 return <div className="chapter-art" aria-hidden="true" style={{backgroundImage:"url(/images/world/"+image+".webp)"}}/>;
}
export function Home({register}:{register:()=>void}){
 const page=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{
 const sections=Array.from(page.current!.querySelectorAll<HTMLElement>("section"));let frame=0;
 function update(){frame=0;for(const section of sections){const box=section.getBoundingClientRect();if(box.bottom>=-2&&box.top<=innerHeight+2)section.style.setProperty("--travel",String(Math.max(-1,Math.min(1,-box.top/box.height))))}}
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 update();addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule);
 return()=>{cancelAnimationFrame(frame);removeEventListener("scroll",schedule);removeEventListener("resize",schedule)}
 },[]);
 return <div id="home" tabIndex={-1} ref={page} className="home-story">
 <section className="arrival"><Art id="home"/><div className="intro"><p className="eyebrow">{festival.university} · {festival.city}</p><h1 aria-label={festival.name+" "+festival.year}><strong aria-hidden="true">{Array.from(festival.name,(c,i)=><i key={i} style={{animationDelay:i*42+"ms"}}>{c}</i>)}</strong><span>{festival.year}</span></h1></div><span className="scroll-thread" aria-hidden="true"/></section>
 <section className="chapter"><Art id="about"/><div className="chapter-copy"><small>Festival introduction</small><h2>Inside {festival.name}</h2><p>{festival.aboutCopy}</p><a href="#about">About the festival</a></div></section>
 <section className="chapter venues"><Art id="events"/><div className="chapter-copy"><small>Explore the arenas</small><h2>The festival floor</h2><div className="arena-links">{destinations.map(([id,label])=><a key={id} href={"#"+id}>{label}</a>)}</div></div></section>
 <section className="chapter programme"><Art id="schedule"/><div className="chapter-copy"><small>Programme preview · Illustrative</small><h2>On the programme</h2><dl>{festival.events.filter(e=>e.day===1).slice(0,3).map(e=><div key={e.title}><dt>{e.time}</dt><dd>{e.title}</dd></div>)}</dl><a href="#schedule">View the schedule</a></div></section>
 <section className="chapter"><Art id="gallery"/><div className="chapter-copy"><small>Past highlights</small><h2>From the archive</h2><p>{festival.mediaCopy}</p><a href="#gallery">Enter the gallery</a></div></section>
 <section className="chapter closing"><Art id="contact"/><div className="chapter-copy"><small>{festival.university} · {festival.city}</small><h2>Join the festival</h2><button className="pill" onClick={register}>Registration</button><a href="#contact">Contact &amp; FAQs</a></div></section>
 </div>
}
