import {useEffect,useRef} from "react";
import {route} from "../data";
import type {World} from "../scenes/night";
export function NightWorld({active}:{active:string}){
 const host=useRef<HTMLDivElement>(null),world=useRef<World|null>(null),room=useRef(active);
 room.current=active;
 useEffect(()=>{let closed=false;
 if(!new URLSearchParams(location.search).has("view"))import("../scenes/night").then(({startWorld})=>{
 if(closed||!host.current)return;const instance=startWorld(host.current);world.current=instance;instance.enter(room.current);
 }).catch(()=>{if(host.current)host.current.dataset.mode="light"});
 return()=>{closed=true;world.current?.dispose();world.current=null}},[]);
 useEffect(()=>{world.current?.enter(active)},[active]);
 const art=route.find(row=>row[0]===active)?.[2];
 return <div className="night-world" aria-hidden="true"><div key={active} className="room-backdrop" style={{backgroundImage:"url(/images/world/"+art+".webp)"}}/><div className="world-volume" ref={host}/><div className="vignette"/></div>
}
