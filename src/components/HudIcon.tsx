import {route} from "../route";
type Destination=(typeof route)[number][0];
const drawings:Record<Destination|string,string>={
 home:"M3 21V9l3-3 3 3v12m6 0V9l3-3 3 3v12M9 21v-6a3 3 0 0 1 6 0v6M3 11h6m6 0h6M9 10l3-4 3 4",
 journey:"M2 9l10-6 10 6H2Zm2 11h16M6 11v7m6-7v7m6-7v7",
 about:"M3 5q5-2 9 1 4-3 9-1v13q-5-2-9 1-4-3-9-1V5Zm9 1v13",
 events:"M3 4h18v15H3zM4 5q1 6 5 7l-5 5m16-12q-1 6-5 7l5 5M8 21h8",
 days:"M4 21V3m0 2q4-3 8 0t8 0l-3 5 3 4q-4 3-8 0t-8 0",
 competitions:"M7 4h10v5a5 5 0 0 1-10 0V4Zm0 2H3v2q0 4 5 4m9-6h4v2q0 4-5 4m-4 2v5m-4 2h8",
 creative:"M8 14 18 3q2-1 3 1L11 16Zm1 1q-5-2-5 3 0 2-2 3 7 1 8-5",
 schedule:"M3 6h18v15H3zM7 3v5m10-5v5M3 10h18m-14 4h3m3 0h3m-9 4h3",
 gallery:"M3 4h18v16H3zM4 17l6-7 4 5 3-3 4 5M16 8h.1",
 campus:"M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12Zm3-12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z",
 partners:"M15 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-9 12v-2a6 6 0 0 1 12 0v2M4 8a2 2 0 0 0 0 4m16-4a2 2 0 0 1 0 4M2 19q0-4 3-5m17 5q0-4-3-5",
 media:"M3 7h5l2-3h5l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
 team:"M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V6Zm13 2v2m0 2v2m0 2v1",
 contact:"M3 5h18v14H3zM3 6l9 7 9-7",
 menu:"M3 6h18M3 12h13M3 18h18",chevron:"m6 9 6 6 6-6"
};
export function HudIcon({name}:{name:string}){return <svg className="hud-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={drawings[name]}/></svg>}
export function Frame(){return <svg className="hud-frame" aria-hidden="true" viewBox="0 0 320 48" preserveAspectRatio="none"><path fill="#101923" stroke="#a89370" d="M1 1h318v28l-17 17H18L1 29Z"/><path fill="none" stroke="#655c50" d="M6 9v17l15 15h79m120 0h79l15-15V9"/><path fill="#cab593" d="m155 41 5-3 5 3-5 3z"/></svg>}
