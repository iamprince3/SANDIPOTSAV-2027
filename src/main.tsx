import { useEffect, useRef, useState } from "react";
import { HudIcon } from "./components/HudIcon";
import { Accent, Sound, Exhibit, RoomEffect } from "./components/Accents";
import { FestivalMenu, RoomSearch } from "./components/FestivalMenu";
import { Home } from "./components/Home";
import { NightWorld } from "./components/NightWorld";
import { route } from "./route";
import { createRoot } from "react-dom/client";
import { festival, events, gamingModes } from "./data";


import "./style.css";

function Flower({ size = 34 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 60 60">
      <g fill="currentColor">
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse
            key={i}
            cx="30"
            cy="14"
            rx="4.3"
            ry="13"
            transform={`rotate(${i * 30} 30 30)`}
          />
        ))}
      </g>
      <circle cx="30" cy="30" r="5" fill="var(--cream)" />
    </svg>
  );
}

const {report}=festival;
function App() {
  const [dayStory,setDayStory]=useState(0),[activity,setActivity]=useState(0);
  const [mode,setMode]=useState(0),

    [category, setCategory] = useState(0),
    [day, setDay] = useState(1),
    [filter, setFilter] = useState("All"),

    [photo, setPhoto] = useState(0),
    [choice, setChoice] = useState(""),
    [pass, setPass] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  function register(selected = "") {
    setChoice(selected);
    setPass("");
    dialog.current?.showModal();
  }
  const event=events[category];
  const resolveRoom=()=>route.find(([id])=>id===location.hash.slice(1))?.[0]??"home";
  const [active,setActive]=useState(resolveRoom);
  useEffect(()=>{const change=()=>setActive(resolveRoom());window.addEventListener("hashchange",change);return()=>window.removeEventListener("hashchange",change)},[]);
  useEffect(()=>{window.scrollTo(0,0);const room=document.getElementById(active);document.querySelectorAll<HTMLDialogElement>("dialog[open]").forEach(d=>d.close());room?.focus({preventScroll:true});},[active]);
  const photos=festival.gallery;
  const viewer=useRef<HTMLDialogElement>(null), swipe=useRef(0);
  return (
    <>
      <a className="skip" href="#events">
        Skip to events
      </a>
      {active!=="home"&&<NightWorld key={active} active={active}/>}<RoomEffect room={active}/>
      <header><a className="brand" href="#home"><img src={festival.logo} width="34" height="34" alt=""/> <span>{festival.name} <i>{festival.year}</i></span></a><FestivalMenu active={active}/><div className="header-tools"><Sound/><RoomSearch/><button className="pass" onClick={()=>register()}>Registration</button></div></header>

      <main>{active==="home"&&<Home register={()=>register()}/>} 
        <section className="section" id="journey" tabIndex={-1} hidden={active!=="journey"}><div className="hall-portals">{[["about","About "+festival.name,"University and tradition"],["events","Explore events","Student performances and competitions"],["gallery","Past highlights","Explore the 2026 archive"]].map(([id,title,desc])=><a href={"#"+id} key={id}><small>{festival.name}</small><strong>{title}</strong><span>{desc}</span><b>Enter</b></a>)}</div></section>
        <section className="section" id="about" tabIndex={-1} hidden={active!=="about"}><div className="dossier"><p className="eyebrow">About the university event</p><h2>Inside <em>{festival.name}.</em></h2><p>{festival.aboutCopy}</p><a className="textlink" href="#campus">Explore campus</a><a className="textlink" href={report}>Read the 2026 university record</a><a className="textlink" href={festival.directions}>Official campus directions</a></div></section>
        <section className="section" id="events" tabIndex={-1} hidden={active!=="events"}><div className="dossier"><p className="eyebrow">Cultural arena · Proposed programme</p><Exhibit kind="masked" text="Cultural Arena"/>
          <div className="room-related"><a href="#creative">Creative atelier</a><a href="#days">Themed days</a></div><div className="event-grid">
            {events.map((e, i) => (
              <button
                aria-pressed={category === i}
                className="event-tile"
                key={e.name}
                onClick={() => setCategory(i)}
              >
                {e.name}
              </button>
            ))}
          </div>
          <div className="event-detail" aria-live="polite"><Accent kind="holo" image={festival.artwork[category]}/>
            <div>
              <small>{event.name} · Proposed showcase</small>
              <h3>{event.title}</h3><small>Sample day {event.day} · {event.time} · {event.venue}</small>
              <p>{event.detail}</p>
            </div>
            <button className="pill dark" onClick={() => register(event.title)}>
              Try registration
            </button>
          </div>
        </div></section>
        <section className="section" id="gaming" tabIndex={-1} hidden={active!=="gaming"}><div className="dossier"><p className="eyebrow">Proposed formats</p><Exhibit kind="tech" text="Gaming Arena"/><div className="controls">{gamingModes.map((m,i)=><button key={m.name} aria-pressed={mode===i} onClick={()=>setMode(i)}>{m.name}</button>)}</div><p aria-live="polite">{gamingModes[mode].description}</p><small>Rules, hardware and venues await confirmation.</small></div></section>
        <section className="section" id="days" tabIndex={-1} hidden={active!=="days"} data-story={dayStory}><div className="dossier" key={dayStory}><p className="eyebrow">Themed days · 2026</p><h2>{festival.dayNames[dayStory]}</h2><p>{festival.dayNotes[dayStory]}</p><div className="controls">{[0,1,2,3].map(i=><button key={i} aria-pressed={dayStory===i} onClick={()=>setDayStory(i)}>Day {i+1}</button>)}</div></div></section>
        <section className="section" id="competitions" tabIndex={-1} hidden={active!=="competitions"}><div className="dossier"><Accent kind="scan"/><p className="eyebrow">Competition foundry</p><Exhibit kind="tech" text="Competition Chamber"/><p>{festival.foundryCopy}</p><Accent kind="holo" image="foundry"/><a className="pill" href="#events">Browse proposed events</a><details><summary>Who can participate in 2027?</summary><p>Eligibility, venue allocations and competition rules await university confirmation.</p></details></div></section>
        <section className="section" id="creative" tabIndex={-1} hidden={active!=="creative"}><div className="dossier"><p className="eyebrow">Creative zone</p><Exhibit kind="masked" text="Student atelier"/><p>{festival.atelierCopy}</p><div className="controls">{festival.activityNames.map((v,i)=><button key={v} aria-pressed={activity===i} onClick={()=>setActivity(i)}>{v}</button>)}</div><p aria-live="polite">{festival.activityNotes[activity]}</p><button className="pill" onClick={()=>register("Open canvas")}>Try the art registration</button></div></section>
        <section className="section schedule" id="schedule" tabIndex={-1} hidden={active!=="schedule"}><div className="dossier">
          <Exhibit kind="flap" text={"SAMPLE DAY 0"+day}/>
          <h2>
            Schedule <em>Chamber.</em>
          </h2>
          <p>
            Official dates await announcement. Days and times below are
            illustrative.
          </p>
          <div className="controls">
            {[1, 2].map((d) => (
              <button
                aria-pressed={day === d}
                key={d}
                onClick={() => setDay(d)}
              >
                Day 0{d}
              </button>
            ))}
            <label>
              Category{" "}
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                {["All", ...events.map((e) => e.name)].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>
          {events
            .filter(
              (e) => e.day === day && (filter === "All" || filter === e.name),
            )
            .sort((a, b) => a.time.localeCompare(b.time))
            .map((e) => (
              <details key={e.title}>
                <summary>
                  <time>{e.time}</time>
                  {e.title}
                  <span>＋</span>
                </summary>
                <p>
                  {e.venue} · {e.detail}
                </p>
              </details>
            ))}
          {!events.some(
            (e) => e.day === day && (filter === "All" || filter === e.name),
          ) && <p>No proposed sessions match this selection.</p>}
        </div></section>
        <section className="section" id="gallery" tabIndex={-1} hidden={active!=="gallery"}><div className="dossier">
          <p className="eyebrow">Memory gallery · 2026</p>
          <h2>
            Immersive <em>Gallery.</em>
          </h2>
          <p className="archive-note">Programme notes from the university’s 2026 record. <a href={report} className="textlink">Read the illustrated university report</a></p>
          <div className="room-related"><a href="#days">Past highlights</a><a href="#media">Media archive</a></div><Accent kind="gallery" onOpen={i=>{setPhoto(i);viewer.current?.showModal()}}/><div className="records">{photos.map((title,i)=><button key={title} onClick={()=>{setPhoto(i);viewer.current?.showModal()}}><small>Day 0{i+1}</small>{title}<span>↗</span></button>)}</div><a className="textlink" href={festival.archivePhoto}>View the university’s 2026 event image</a></div></section>
        <dialog className="archive-view" ref={viewer} onTouchStart={e=>{swipe.current=e.touches[0].clientX}} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-swipe.current;if(Math.abs(dx)>48)setPhoto((photo+(dx<0?1:2))%3)}} onKeyDown={e=>{if(e.key==="ArrowRight")setPhoto((photo+1)%3);if(e.key==="ArrowLeft")setPhoto((photo+2)%3)}}><button className="close" onClick={()=>viewer.current?.close()} aria-label="Close archive">×</button><small>Illustrated archive · 2026</small><h2>{photos[photo]}</h2><p>Day 0{photo+1} activities documented by {festival.university}.</p><a href={report}>Open university event report</a><div className="controls"><button aria-label="Previous archive entry" onClick={()=>setPhoto((photo+2)%3)}>←</button><button aria-label="Next archive entry" onClick={()=>setPhoto((photo+1)%3)}>→</button></div><p><a href={festival.archivePhoto}>View the original 2026 event image</a></p></dialog>
        <section className="section" id="campus" tabIndex={-1} hidden={active!=="campus"}><div className="dossier"><Accent kind="terrain"/><p className="eyebrow">Campus exploration · illustrated setting</p><h2>{festival.city} <em>campus.</em></h2><p>{festival.campusCopy}</p><a className="pill" href={festival.directions}>University directions</a></div></section>
        <section className="section" id="partners" tabIndex={-1} hidden={active!=="partners"}><div className="dossier"><p className="eyebrow">Sponsors &amp; organizers</p><h2>Sponsors &amp; <em>organizers.</em></h2><Exhibit kind="profile"/>{festival.sponsors.length ? <div className="sponsor-marks">{festival.sponsors.map(s=><figure key={s.name}><img src={s.logo} alt=""/><figcaption>{s.name}</figcaption></figure>)}</div>:<p>The {festival.year} sponsor roster awaits university announcement.</p>}<a className="textlink" href="#contact">University enquiries</a></div></section>
        <section className="section" id="media" tabIndex={-1} hidden={active!=="media"}><div className="dossier"><p className="eyebrow">Media archive</p><h2>University <em>dispatches.</em></h2><Exhibit kind="wall"/>{festival.videos.map(v=><figure key={v.src}><video controls preload="metadata" src={v.src}/><figcaption>{v.title}</figcaption></figure>)}<p>{festival.mediaCopy}</p><a className="pill" href={report}>Read {festival.name} 2K26</a></div></section>
        <section className="section credits" id="team" tabIndex={-1} hidden={active!=="team"}><div className="dossier"><p className="eyebrow">Registration chamber</p><h2>Join the <em>programme.</em></h2><p>{festival.registrationCopy}</p><button className="pill dark" onClick={()=>register()}>Try demo registration</button></div></section>
        <section className="section" id="contact" tabIndex={-1} hidden={active!=="contact"}><div className="dossier"><p className="eyebrow">Closing · Enquiries</p><h2>Contact &amp; <em>FAQs.</em></h2><p>University general enquiries · <a className="textlink" href={"mailto:"+festival.contact}>{festival.contact}</a></p><div className="room-related">{festival.social.map((url,i)=><a key={url} href={url}>{["LinkedIn","Facebook","YouTube"][i]}</a>)}</div><details><summary>When is {festival.name} {festival.year}?</summary><p>The official dates and venues await announcement.</p></details><details><summary>Does the demo reserve a place?</summary><p>The demo previews an event choice. Official participation rules and registration channels await confirmation.</p></details></div></section>
      </main>
      <small className="concept-note">Unofficial concept</small>
      <footer hidden={active!=="contact"}>
        <Flower size={52} />
        <h2>
          Celebrate. Create. <em>Connect.</em>
        </h2>
        <a href="#home">Back to the entrance</a>　
        <a href="#journey">Central hall</a>
        <p>
          {festival.name} {festival.year} · Independent festival design concept for {festival.university}, {festival.city}.
        </p>
      </footer>
      <dialog
        aria-label="Festival pass demonstration"
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="dialog-panel">
          <button
            className="close"
            aria-label="Close registration"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
          <Flower />
          <p className="eyebrow">Demonstration only</p>
          {pass ? (
            <>
              <Accent kind="holo" image="sunset"/><h3>Your demo pass</h3>
              <p>{pass}</p>
              <p>This preview pass has no admission value.</p>
              <button
                className="pill dark"
                onClick={() => dialog.current?.close()}
              >
                Done
              </button>
            </>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPass(choice+" · "+(e.currentTarget.querySelectorAll("select")[1]?.value ?? "Individual"));
              }}
            >
              <h3>Festival pass</h3>
              <p>
                Preview registration with an event choice. No personal details
                required.
              </p>
              <label>
                Proposed event
                <select
                  required
                  value={choice}
                  onChange={(e) => setChoice(e.target.value)}
                >
                  <option value="">Choose an event</option>
                  {events.map((e) => (
                    <option key={e.title}>{e.title}</option>
                  ))}
                </select>
              </label>
              <label>Demo participation<select defaultValue="Individual"><option>Individual</option><option>Student team</option></select></label><button className="pill orange">Create demo pass</button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
document.documentElement.style.setProperty("--festival-accent",festival.accent);
document.title=festival.name+" "+festival.year+" · "+festival.university;
createRoot(document.getElementById("root")!).render(<App />);
