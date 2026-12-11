import assert from "node:assert/strict";
import {mkdir,writeFile} from "node:fs/promises";
import {preview} from "vite";
import {chromium} from "playwright-core";
const server=await preview({preview:{host:"127.0.0.1",port:0}}),url=server.resolvedUrls.local[0];
const launchOpts={args:["--enable-unsafe-swiftshader"]};
if(process.env.BROWSER_PATH)launchOpts.executablePath=process.env.BROWSER_PATH;
else if(process.platform==="win32")launchOpts.channel="msedge";
const browser=await chromium.launch(launchOpts);
const folder="docs/phase3/rooms",issues=[],results=[];
await mkdir(folder,{recursive:true});
try{
for(const [width,height] of [[1366,768],[390,844],[768,1024],[1440,900],[1920,1080]]){
 const page=await browser.newPage({viewport:{width,height},hasTouch:width===390,reducedMotion:width===768?"reduce":"no-preference"});
 page.on("pageerror",e=>issues.push(e.message));page.on("console",m=>{if(m.type()==="error")issues.push(m.text())});
 page.on("response",r=>{if(r.status()>=400)issues.push(r.url())});
 await page.goto(url);const dock=page.locator("#primary-nav");
 assert.equal(await dock.locator(":scope > a,:scope > button").count(),5);
 async function enter(id,group){if(!await dock.isVisible())await page.locator(".mobile-trigger").click();if(group)await dock.getByRole("button",{name:group,exact:true}).click();await dock.locator('a[href="#'+id+'"]').click();if(id!=="home")await page.waitForSelector('.world-volume[data-room="'+id+'"]');await page.locator("#"+id+":visible").waitFor();assert(await page.locator("#"+id).isVisible())}
 async function capture(id){await page.waitForTimeout(1200);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if([1366,390].includes(width)||id==="home")await page.screenshot({path:folder+"/"+width+"-"+id+".jpg",quality:82})}
 await capture("home");
 for(const [id,group] of [["events","Events"],["gaming","Events"],["competitions","Events"],["schedule"],["gallery"],["about","More"],["partners","More"],["contact","More"]]){
 await enter(id,group);await capture(id);
 if(id==="events"){await page.locator(".event-tile").last().click();await page.getByText("Try registration",{exact:true}).click();assert(await page.locator("form select").first().inputValue());await page.keyboard.press("Escape")}
 if(id==="gaming"){await page.getByRole("button",{name:"Time trial"}).click();assert(await page.getByText("A proposed individual", {exact:false}).isVisible())}
 if(id==="schedule"){await page.getByRole("button",{name:"Day 02"}).click();await page.locator("#schedule select").selectOption("Music");await page.locator("#schedule summary").click();assert(await page.locator("#schedule details[open]").isVisible())}
 if(id==="gallery"){const ring=page.locator(".circular-carousel");await ring.focus();await ring.press("ArrowRight");await ring.press("Enter");await page.locator(".art-view[open]").waitFor();await page.keyboard.press("Escape")}
 if(id==="contact")await page.locator("#contact summary").first().click();
 }
 await page.goBack();await page.locator("#partners:visible").waitFor();await page.goForward();await page.locator("#contact:visible").waitFor();
 await page.getByRole("button",{name:"Search",exact:true}).click();await page.locator('input[type="search"]').fill("campus");await page.locator(".room-search a").click();await page.locator("#campus:visible").waitFor();
 await page.getByRole("button",{name:"Registration",exact:true}).click();await page.getByText("Create demo pass").click();assert(await page.locator("form select").first().evaluate(e=>e.validity.valueMissing));await page.locator("form select").first().selectOption("Open canvas");await page.getByText("Create demo pass").click();await page.getByText("Done",{exact:true}).click();
 await page.locator(".sound-control").click();await enter("home");await page.locator(".sound-control").click();
 await page.evaluate(()=>{location.hash="events";location.hash="about";location.hash="gaming"});await page.locator('.world-volume[data-room="gaming"]').waitFor();await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));await page.evaluate(()=>scrollTo(0,0));
 results.push({width,height});await page.close();console.log(width,"passed");
}
const lite=await browser.newPage();await lite.goto(url+"?view=light#schedule");assert.equal(await lite.locator(".world-volume canvas").count(),0);await lite.getByRole("button",{name:"Day 02"}).click();await lite.close();assert.deepEqual(issues,[]);
await writeFile("docs/phase3/regression.json",JSON.stringify({browser:browser.version(),results,issues},null,2));
}finally{await browser.close();await server.close()}

