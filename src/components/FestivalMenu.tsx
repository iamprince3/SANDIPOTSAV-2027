import {useEffect,useRef,useState} from "react";
import {route} from "../data";
const groups={Events:["events","gaming","competitions"],More:["about","partners","contact"]};
type Group=keyof typeof groups;
export function FestivalMenu({active}:{active:string}){
 const [open,setOpen]=useState<Group|null>(null),[preview,setPreview]=useState("");
 const [mobile,setMobile]=useState(false);
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{setOpen(null);setMobile(false)},[active]);
 useEffect(()=>{function outside(e:PointerEvent){if(!root.current?.contains(e.target as Node)&&!(e.target as Element).closest(".mobile-trigger")){setOpen(null);setMobile(false)}}document.addEventListener("pointerdown",outside);return()=>document.removeEventListener("pointerdown",outside)},[]);
 function toggle(g:Group){setOpen(open===g?null:g);setPreview(groups[g][0])}
 const image=route.find(([id])=>id===preview)?.[2];
 return <><button className="mobile-trigger" aria-expanded={mobile} aria-controls="primary-nav" onClick={()=>setMobile(!mobile)}>Menu</button><div id="primary-nav" data-mobile={mobile} className="room-dock" role="navigation" aria-label="Primary" ref={root} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(null)}} onKeyDown={e=>{if(e.key==="Escape"&&open){root.current?.querySelector<HTMLButtonElement>('[data-group="'+open+'"]')?.focus();setOpen(null)}else if(e.key==="Escape"&&mobile){setMobile(false);document.querySelector<HTMLButtonElement>(".mobile-trigger")?.focus()}}}>
 {["Home","Events","Schedule","Gallery","More"].map(label=>label in groups?<button key={label} data-group={label} aria-expanded={open===label} className={groups[label as Group].includes(active)?"current":""} onClick={()=>toggle(label as Group)}>{label}</button>:<a key={label} className={active===label.toLowerCase()?"current":""} href={"#"+label.toLowerCase()} onClick={()=>{setOpen(null);setMobile(false)}}>{label}</a>)}
 <div className={"room-menu "+(open==="More"?"from-right":"")} inert={!open} data-open={!!open}>{open&&<div key={open}>{image&&<img src={"/images/world/"+image+".webp"} alt=""/>}<div>{groups[open].map(id=><a key={id} href={"#"+id} onFocus={()=>setPreview(id)} onPointerEnter={()=>setPreview(id)} onClick={()=>{setOpen(null);setMobile(false)}}>{route.find(r=>r[0]===id)?.[1]}</a>)}</div></div>}</div>
 </div></>
}
export function RoomSearch(){
 const dialog=useRef<HTMLDialogElement>(null);const [query,setQuery]=useState("");
 const results=route.filter(r=>r[1].toLowerCase().includes(query.trim().toLowerCase()));
 return <><button className="search-trigger" onClick={()=>{setQuery("");dialog.current?.showModal()}}>Search</button><dialog className="room-search" ref={dialog} aria-label="Search rooms"><button className="close" aria-label="Close search" onClick={()=>dialog.current?.close()}>×</button><label>Find a room<input autoFocus type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label><div>{results.map(([id,label])=><a key={id} href={"#"+id} onClick={()=>dialog.current?.close()}>{label}</a>)}{!results.length&&<p>No matching rooms.</p>}</div></dialog></>
}
