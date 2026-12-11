import React from "react";
import {lazy,Suspense,useEffect,useRef,useState} from "react";
import ascii from "./foundry-ascii.txt?raw";
const Holo=lazy(()=>import("./bits/HoloCard.jsx")),Topo=lazy(()=>import("./bits/Topography.jsx")),Ring=lazy(()=>import("./bits/CircularCarousel.jsx"));
const src=(name)=>"/images/world/"+name+".webp";
const exhibits=["dance","tradition","rangoli"].map((v,i)=>({src:src(v),title:["Cultural performance","Traditional dress","Rangoli"][i],alt:"Concept illustration of "+v}));
export function Accent({kind,image="dance",onOpen}){
 const host=useRef(null),[visible,show]=useState(false),[active,select]=useState(0);
 useEffect(()=>{const observer=new IntersectionObserver(([e])=>show(e.isIntersecting));observer.observe(host.current);return()=>observer.disconnect()},[]);
 const [selected,setSelected]=useState(0), artViewer=useRef(null);
 useEffect(()=>{if(kind!=="gallery")return;function open(e){setSelected(e.detail);artViewer.current?.showModal()}window.addEventListener("gallery-art",open);return()=>window.removeEventListener("gallery-art",open)},[kind]);
 const light=location.search.includes("view=light")||matchMedia("(prefers-reduced-motion: reduce)").matches;
 return <div ref={host} className={"accent accent-"+kind}><Suspense fallback={null}>{(visible||kind==="gallery"&&location.hash==="#gallery")&&(kind==="holo"?(light?<img src={src(image)} alt="Concept illustration"/>:<Holo image={src(image)} alt={festival.name+" concept artwork"} width={460} intensity={.27} glare={.16} tiltMax={5} edgeSparkle={.18} idle={false} radius={4} shadow={false}/>):kind==="terrain"?(!light&&<Topo color="#c0ad80" lineCount={12} speed={.08} glow={.15} dpr={1} mouseInteraction={false}/>):kind==="scan"?<pre aria-hidden="true">{ascii}</pre>:<><Ring items={exhibits} preset="cylinder" cardWidth={140} aspectRatio={1.5} autoplay="none" intro="none" captions onChange={select} onItemClick={(_,i)=>{setSelected(i);artViewer.current?.showModal()}}/><small>{exhibits[active]?.title} · Concept illustration</small><dialog ref={artViewer} className="art-view"><button className="close" aria-label="Close artwork" onClick={()=>artViewer.current.close()}>×</button><img src={exhibits[selected].src} alt={exhibits[selected].alt}/><p>{exhibits[selected].title} · Concept illustration</p></dialog></>)}</Suspense></div>
}
export function Sound(){
 const [on,set]=useState(false);
 useEffect(()=>{if(!on)return;
 const tap=new Audio("/sound/tap.wav"),entry=new Audio("/sound/reveal.wav");
 tap.volume=.12;entry.volume=.14;
 function play(audio){audio.currentTime=0;audio.play().catch(()=>{})}
 function click(e){if(e.target.closest("button,a,select")&&!e.target.closest(".sound-control"))play(tap)}
 function room(){tap.pause();play(entry)}
 document.addEventListener("click",click);window.addEventListener("hashchange",room);
 return()=>{tap.pause();entry.pause();document.removeEventListener("click",click);window.removeEventListener("hashchange",room)}
 },[on]);
 return <button className="sound-control" aria-pressed={on} onClick={()=>set(!on)}>Sound {on?"on":"off"}</button>
}

import {festival} from "../data";
const Tech=lazy(()=>import("./bits/TechText.jsx"));
const Mask=lazy(()=>import("./bits/MaskedHeading.jsx"));
const Board=lazy(()=>import("./bits/SplitFlapText.jsx"));
const Profile=lazy(()=>import("./bits/ProfileCard.jsx"));
const Wall=lazy(()=>import("./bits/DriftWall.jsx"));
const highlights=exhibits.map(item=>({image:item.src,title:item.title,href:"#gallery"}));
export function Exhibit({kind,text}){
 const root=useRef(null),[visible,setVisible]=useState(false);
 useEffect(()=>{const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));observer.observe(root.current);return()=>observer.disconnect()},[]);
 const light=matchMedia("(prefers-reduced-motion: reduce)").matches||location.search.includes("view=light");
 const fallback=text?<h2>{text}</h2>:null;
 return <div ref={root} className={"exhibit exhibit-"+kind}><Suspense fallback={fallback}>{!visible?fallback:
 kind==="profile"?<Profile name={festival.organizer.name} title={festival.organizer.status} avatarUrl={src(festival.organizer.image)} handle={festival.name} status="Unofficial concept" contactText="Enquiries" onContactClick={()=>location.hash="contact"} intro={false} enableTilt={!light}/>:
 kind==="wall"?<Wall items={highlights} columns={3} tileWidth={148} tileHeight={92} dim={1} fade={0.14} overlayColor="transparent" depth={12} tilt={4} speed={light?0:13} pauseOnHover/>:
 light?fallback:kind==="tech"?<h2 aria-label={text}><Tech text={text} align="left" fontSize={50} accentColor={festival.accent} draggable={false}/></h2>:
 kind==="masked"?<Mask text={text} src={src("tradition")} align="left" brightness={1.7} outline outlineColor={festival.accent} outlineWidth={0.6}/>:
 <Board text={text} padTo={13} fontSize={20} gap={2} tileRadius={2} loop={false}/>}</Suspense></div>
}

const Swarm=lazy(()=>import("./bits/SwarmCursor.jsx"));
const Splash=lazy(()=>import("./bits/SplashCursor.jsx"));
const Particle=lazy(()=>import("./bits/ParticleText.jsx"));
export function RoomEffect({room}){
 const policy="(min-width: 801px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
 const [allowed,setAllowed]=useState(()=>matchMedia(policy).matches);
 useEffect(()=>{const media=matchMedia(policy);const change=()=>setAllowed(media.matches);media.addEventListener("change",change);return()=>media.removeEventListener("change",change)},[]);
 if(!allowed||location.search.includes("view=light"))return null;
 return <Suspense fallback={null}>{room==="gaming"?<div className="room-cursor" aria-hidden="true"><Swarm count={100} spread={32} size={1.6} color="#7de1dc" accentColor="#cbb6ff" idle="sleep" dpr={1}/></div>:
 room==="creative"?<Splash quality="low" rainbow={false} colors={["#be654e","#d3ad72"]} intensity={.38} size={.6} intro={false} zIndex={2}/>:
 room==="journey"?<div className="hall-lettering"><Particle text={festival.name} fontFamily="Cinzel" density={5} color="#eed6a4" fontSize="clamp(40px,7vw,96px)"/></div>:null}</Suspense>
}
