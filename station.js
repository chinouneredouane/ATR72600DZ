/* ATR 72-600 STATION — QRH, memory item trainer, cockpit panels and manual library.
   The manuals are proprietary: they are stored only encrypted in pack.enc (AES-256-GCM)
   and open on the device with the crew password. */
(function(){
"use strict";
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const PACK={data:null};
/* ---------- storage ---------- */
function db(){return new Promise((res,rej)=>{const r=indexedDB.open("atr72station",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function idbGet(k){const d=await db();return new Promise((res,rej)=>{const t=d.transaction("kv").objectStore("kv").get(k);t.onsuccess=()=>res(t.result);t.onerror=()=>rej(t.error)})}
async function idbSet(k,v){const d=await db();return new Promise((res,rej)=>{const t=d.transaction("kv","readwrite");t.objectStore("kv").put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})}
async function idbDel(k){const d=await db();return new Promise(res=>{const t=d.transaction("kv","readwrite");t.objectStore("kv").delete(k);t.oncomplete=()=>res()})}
let CK={};try{CK=JSON.parse(localStorage.getItem("atr72ck")||"{}")}catch(e){}
const saveCK=()=>{try{localStorage.setItem("atr72ck",JSON.stringify(CK))}catch(e){}};
async function loadPack(){try{const p=await idbGet("pack");if(p&&p.lib)PACK.data=p}catch(e){}window.dispatchEvent(new Event("packchange"))}

async function decryptPack(buf,pw){
 const b=new Uint8Array(buf);
 if(String.fromCharCode(...b.slice(0,4))!=="AT72")throw new Error("This is not the ATR 72-600 STATION manuals file.");
 const salt=b.slice(4,20),iv=b.slice(20,32),ct=b.slice(32);
 const base=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw.trim().toUpperCase()),"PBKDF2",false,["deriveKey"]);
 const key=await crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:310000,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["decrypt"]);
 let plain;try{plain=await crypto.subtle.decrypt({name:"AES-GCM",iv},key,ct)}catch(e){throw new Error("Wrong password.")}
 const ds=new Blob([plain]).stream().pipeThrough(new DecompressionStream("gzip"));
 return JSON.parse(await new Response(ds).text());
}
const LOCAL=location.protocol==="file:";
async function unlock(pw,file,onStep){
 if(!(window.crypto&&crypto.subtle))throw new Error("Open the app over https, or from the folder with Chrome or Edge, to unlock the manuals.");
 if(!("DecompressionStream" in window))throw new Error("This browser is too old to open the manuals (update iOS to 16.4 or later, or use Chrome).");
 let buf;
 if(file)buf=await file.arrayBuffer();
 else{
  if(LOCAL)throw new Error("Choose the file pack.enc from the app folder first.");
  const res=await fetch("pack.enc").catch(()=>null)||await caches.match("pack.enc");
  if(!res||!res.ok)throw new Error("Could not load the manuals file. Connect to the internet once and try again.");
  const total=16382810,rd=res.body&&res.body.getReader?res.body.getReader():null;
  if(rd){const parts=[];let n=0;for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;if(onStep)onStep(n,Math.max(total,n))}buf=await new Blob(parts).arrayBuffer()}
  else buf=await res.arrayBuffer();
 }
 if(onStep)onStep(1,1,"Opening the manuals…");
 const data=await decryptPack(buf,pw);
 data.meta=Object.assign({},data.meta,{unlocked:new Date().toISOString()});
 PACK.data=data;
 try{await idbSet("pack",data)}catch(e){console.warn("Manuals could not be saved on this device",e)}
 window.dispatchEvent(new Event("packchange"));return data;
}
/* ---------- helpers ---------- */
const crumbs=parts=>`<div class="crumbs">${parts.map(p=>p[1]?`<a href="#${p[1]}">${esc(p[0])}</a>`:`<span>${esc(p[0])}</span>`).join("<i>›</i>")}</div>`;
const lib=()=>PACK.data?PACK.data.lib:[];
const manual=id=>lib().find(m=>m.id===id);
function unlockForm(){return `<form class="unlock" id="ulF" style="flex-wrap:wrap">${LOCAL?`<label style="width:100%;text-align:left;font-size:13px;color:var(--muted)">1 · Choose <b>pack.enc</b> from the app folder<input id="ulFile" type="file" accept=".enc" class="search" style="margin-top:6px"></label>`:""}<input id="ulPw" type="password" class="search" style="flex:1" placeholder="Crew password" aria-label="Crew password" autocomplete="current-password" autocapitalize="characters"><button class="btn" type="submit">Unlock</button></form><div id="ulMsg" class="msg" role="status"></div>`}
function locked(what){return `<div class="lockBox"><div class="bigIcon">🔒</div><h3>${esc(what)} locked</h3><p>The QRH, AFM, SOP, CCOM and cockpit panels are proprietary and stored encrypted. Enter the crew password once: they are saved on this device and work offline.</p>${unlockForm()}</div>`}
function wireUnlock(){const f=$("#ulF");if(!f)return;const say=h=>{const m=$("#ulMsg");if(m)m.innerHTML=h};
 f.onsubmit=async e=>{e.preventDefault();const btn=f.querySelector("button");btn.disabled=true;say("Starting the download (16 MB)…");window.ATBUSY=true;
  try{const fi=$("#ulFile");await unlock($("#ulPw").value,fi&&fi.files[0],(n,t,m)=>say(m?m:`<b>Downloading the manuals: ${Math.round(n/t*100)}%</b> (${(n/1e6).toFixed(1)} of ${(t/1e6).toFixed(1)} MB)<span class="bar wide" style="display:block;margin-top:8px"><i style="width:${n/t*100}%"></i></span>Keep this page open. This is needed only once on this device.`));say('<span style="color:var(--green)">Unlocked ✓</span>');if(location.hash==="#unlock")unlockPage()}
  catch(err){say(`<span style="color:var(--red)">${esc(err.message)}</span>`);btn.disabled=false}finally{window.ATBUSY=false;window.dispatchEvent(new Event("atidle"))}}}
function render(html){$("#main").innerHTML=html;wireUnlock();window.scrollTo(0,0)}
const fmtText=lines=>`<pre class="page">${esc(lines.join("\n"))}</pre>`;
const DATA="data:image/webp;base64,";
/* ---------- Library ---------- */
const NAMES={afm:["AFM","Airplane Flight Manual, Rev. 79, 08 OCT 2025"],qrh:["QRH","Quick Reference Handbook, Rev. 82, 17 DEC 2025"],sop:["SOP","Standard Operating Procedures, Ed. 03, OCT 2025"],ccom:["CCOM","Cabin Crew Operating Manual, Rev. 6, 14 APR 2025"]};
const NOTE={afm:"Limitations, procedures, performance, dispatch deviations",qrh:"Every page as searchable text",sop:"Policy, callouts, task sharing, flight patterns",ccom:"Cabin, doors, oxygen, emergency equipment"};
const ICON={afm:"📘",qrh:"📕",sop:"📗",ccom:"📙"};
const fix=()=>lib().forEach(m=>{if(!m.name){m.name=NAMES[m.id][0];m.full=NAMES[m.id][1]}});
window.addEventListener("packchange",fix);
function libHome(){
 if(!PACK.data)return render(crumbs([["Manuals"]])+`<h2>Manuals</h2>`+locked("The manuals are"));
 render(crumbs([["Manuals"]])+`<div class="ata">ON THIS DEVICE · OFFLINE</div><h2>Manuals</h2>
 <input class="search big" id="libQ" aria-label="Search all manuals" placeholder="Search AFM, QRH, SOP and CCOM (e.g. VMCA, hotel mode, crosswind)…"><div id="libRes"></div>
 <div class="libGrid">${lib().map(m=>`<a class="libCard" href="#lib-${m.id}"><span class="ico">${ICON[m.id]||"📄"}</span><b>${esc(m.name)}</b><small>${esc(m.full)}</small><span class="cnt">${m.chapters.length} chapters · ${m.chapters.reduce((a,c)=>a+c.pages.length,0)} pages</span><em>${esc(NOTE[m.id]||"")}</em></a>`).join("")}</div>
 <p class="src">Unlocked ${esc((PACK.data.meta||{}).unlocked||"").slice(0,10)} · pack built ${esc((PACK.data.meta||{}).built||"")}. Always check the revision status against your official manuals. <a href="#" id="relock">Remove the manuals from this device</a></p>`);
 wireSearch($("#libQ"),$("#libRes"),null);
 $("#relock").onclick=async e=>{e.preventDefault();if(confirm("Remove the unlocked manuals from this device?")){await idbDel("pack");PACK.data=null;window.dispatchEvent(new Event("packchange"));libHome()}};
}
function libManual(mid){
 const m=manual(mid);if(!m)return libHome();
 render(crumbs([["Manuals","lib"],[m.name]])+`<div class="ata">${esc(m.full)}</div><h2>${ICON[m.id]||""} ${esc(m.name)}</h2>
 <input class="search" id="libQ" aria-label="Search in ${esc(m.name)}" placeholder="Search in ${esc(m.name)}…"><div id="libRes"></div>
 <div class="results">${m.chapters.map((c,ci)=>`<a class="mItem" href="#lib-${mid}-${ci}"><span class="pl">${ci+1}</span><span class="mt"><b>${esc(c.name)}</b><small>${c.pages.length} pages · ${esc(c.pages[0].l)} – ${esc(c.pages[c.pages.length-1].l)}</small></span><span class="bd">›</span></a>`).join("")}</div>`);
 wireSearch($("#libQ"),$("#libRes"),mid);
}
function dedupe(pages){const out=[];let last="";pages.forEach((p,i)=>{const t=p.t||("Page "+p.l);if(t!==last){out.push([t,i]);last=t}});return out}
function libChapter(mid,ci){
 const m=manual(mid);const c=m&&m.chapters[ci];if(!c)return libManual(mid);
 const secs=dedupe(c.pages);
 render(crumbs([["Manuals","lib"],[m.name,"lib-"+mid],[c.name]])+`<div class="ata">${esc(m.name)}</div><h2>${esc(c.name)}</h2>
 <div class="jump"><input class="search" id="pgJ" placeholder="Go to page (e.g. ${esc(c.pages[Math.min(3,c.pages.length-1)].l)})"><button class="btn ghost" id="pgGo">Go</button></div>
 <input class="search" id="secQ" placeholder="Filter the ${secs.length} sections…">
 <div class="results" id="secList">${secs.map(([t,i])=>`<a class="mItem" href="#lib-${mid}-${ci}-${i}"><span class="pl">${esc(c.pages[i].l)}</span><span class="mt"><b>${esc(t)}</b></span><span class="bd">›</span></a>`).join("")}</div>
 <div class="pager">${ci>0?`<a class="btn ghost" href="#lib-${mid}-${ci-1}">← ${esc(m.chapters[ci-1].name.slice(0,30))}</a>`:""}${ci<m.chapters.length-1?`<a class="btn" href="#lib-${mid}-${ci+1}">${esc(m.chapters[ci+1].name.slice(0,30))} →</a>`:""}</div>`);
 const f=$("#secQ");f.oninput=()=>{const v=f.value.toLowerCase();$("#secList").querySelectorAll(".mItem").forEach(d=>d.style.display=d.textContent.toLowerCase().includes(v)?"":"none")};
 const go=()=>{const v=$("#pgJ").value.trim().toLowerCase().replace(/[−–]/g,"-");const i=c.pages.findIndex(p=>p.l.toLowerCase()===v);if(i>=0)location.hash=`lib-${mid}-${ci}-${i}`;else{const j=c.pages.findIndex(p=>p.l.toLowerCase().startsWith(v));if(j>=0)location.hash=`lib-${mid}-${ci}-${j}`;else alert("Page not found in this chapter.")}};
 $("#pgGo").onclick=go;$("#pgJ").onkeydown=e=>{if(e.key==="Enter")go()};
}
let pendingHL=null,fontStep=+(localStorage.getItem("atr72font")||0);
function libPage(mid,ci,pi){
 const m=manual(mid);const c=m&&m.chapters[ci];const p=c&&c.pages[pi];if(!p)return libChapter(mid,ci);
 const prevH=pi>0?`#lib-${mid}-${ci}-${pi-1}`:(ci>0?`#lib-${mid}-${ci-1}-${m.chapters[ci-1].pages.length-1}`:"");
 const nextH=pi<c.pages.length-1?`#lib-${mid}-${ci}-${pi+1}`:(ci<m.chapters.length-1?`#lib-${mid}-${ci+1}-0`:"");
 render(crumbs([["Manuals","lib"],[m.name,"lib-"+mid],[c.name.slice(0,40),`lib-${mid}-${ci}`],["Page "+p.l]])+
 `<div class="pageBar"><a class="btn ghost sm" href="${prevH||"#lib-"+mid+"-"+ci}" ${prevH?"":'aria-disabled="true"'}>←</a><div class="pgInfo"><b>${esc(m.name)} ${esc(p.l)}</b><small>${esc(p.t)}</small></div><button class="btn ghost sm" id="fz" title="Text size">A±</button><a class="btn ghost sm" href="${nextH||"#lib-"+mid+"-"+ci}">→</a></div>
 ${p.d?`<div class="seg"><button id="vI" class="on">Page image</button><button id="vT">Text</button></div><div class="imgWrap" id="pgI"><img alt="${esc(m.name)} page ${esc(p.l)}" src="${DATA}${p.d}" style="min-width:min(860px,170vw)"></div>`:""}<div id="pg" style="font-size:${12+fontStep}px${p.d&&!pendingHL?";display:none":""}">${fmtText(p.x)}</div>
 <div class="pager"><a class="btn ghost" href="#lib-${mid}-${ci}">☰ ${esc(c.name.slice(0,34))}</a>${nextH?`<a class="btn" href="${nextH}">Next page →</a>`:""}</div>
 <p class="src">Training copy · ${esc(m.full)}. Check against the current official revision.</p>`);
 if(p.d){const sw=i=>{$("#pgI").style.display=i?"":"none";$("#pg").style.display=i?"none":"";$("#vI").classList.toggle("on",i);$("#vT").classList.toggle("on",!i)};$("#vI").onclick=()=>sw(true);$("#vT").onclick=()=>sw(false);sw(!pendingHL)}
 $("#fz").onclick=()=>{fontStep=(fontStep+2)%8;localStorage.setItem("atr72font",fontStep);$("#pg").style.fontSize=(12+fontStep)+"px"};
 if(pendingHL){mark($("#pg"),pendingHL);pendingHL=null;const mk=document.querySelector("#pg mark");if(mk)mk.scrollIntoView({block:"center"})}
 document.onkeydown=e=>{if(!location.hash.startsWith("#lib-")||/input/i.test((document.activeElement||{}).tagName||""))return;if(e.key==="ArrowLeft"&&prevH)location.hash=prevH;if(e.key==="ArrowRight"&&nextH)location.hash=nextH};
}
function mark(root,term){const re=new RegExp("("+term.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","ig");root.querySelectorAll("pre").forEach(pre=>{pre.innerHTML=pre.innerHTML.replace(re,"<mark>$1</mark>")})}
function searchManuals(v,only){
 const out=[];const re=new RegExp(v.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i");
 for(const m of lib()){if(only&&m.id!==only)continue;
  m.chapters.forEach((c,ci)=>c.pages.forEach((p,pi)=>{if(out.length>=80)return;const hitT=re.test(p.t);let line=null;if(!hitT){for(const l of p.x){if(re.test(l)){line=l.trim();break}}}if(hitT||line)out.push({m,ci,pi,p,c,line})}))}
 return out;
}
function wireSearch(inp,out,only){
 let t;inp.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{const v=inp.value.trim();if(v.length<3){out.innerHTML="";return}
  const r=searchManuals(v,only);
  out.innerHTML=`<div class="results">${r.map(h=>`<a class="mItem" data-hl="${esc(v)}" href="#lib-${h.m.id}-${h.ci}-${h.pi}"><span class="pl">${esc(h.m.name)} ${esc(h.p.l)}</span><span class="mt"><b>${esc(h.p.t)}</b>${h.line?`<small>${esc(h.line.slice(0,140))}</small>`:""}</span></a>`).join("")||'<div class="more">No match.</div>'}${r.length>=80?'<div class="more">First 80 results: refine the search.</div>':""}</div>`;
  out.querySelectorAll("a[data-hl]").forEach(a=>a.onclick=()=>{pendingHL=a.dataset.hl})},250)};
}

function unlockPage(){
 render(crumbs([["Unlock manuals"]])+`<h2>Unlock the manuals</h2>${PACK.data?`<div class="card"><h3>✓ Manuals unlocked on this device</h3><p>The QRH, memory item trainer, cockpit panels, AFM, SOP and CCOM work offline.</p><div class="btnRow"><a class="btn" href="#qrh">QRH</a><a class="btn ghost" href="#mem">Memory items</a><a class="btn ghost" href="#lib">Manuals</a></div></div>`:locked("The manuals are")}`);
}
/* ---------- QRH ---------- */
const qrh=()=>PACK.data&&PACK.data.qrh;
const QIMG=()=>qrh().img||{};
const QUICK=["E70.04","E70.01","E70.02","E70.03","E70.05","E26.01","E24.01","E99.04","E99.05","E99.08","E99.09","E99.10","E27.01","E26.07"];
const ATA={EMER:"EMERGENCY",21:"AIR CONDITIONING",22:"AUTOPILOT",23:"COMMUNICATIONS",24:"ELECTRICAL",27:"FLIGHT CONTROLS",28:"FUEL",29:"HYDRAULIC SYSTEM",30:"ICE AND RAIN",31:"MFC",32:"LANDING GEAR",34:"NAVIGATION",36:"PNEUMATIC",70:"POWER PLANT",99:"MISCELLANEOUS"};
const slug=s=>Object.keys(ATA).find(k=>ATA[k]===s);
const nice=s=>s==="MFC"?"MFC":s.charAt(0)+s.slice(1).toLowerCase();
const shortT=t=>t.length>90?t.slice(0,88)+"…":t;
/* aircraft effectivity: "ALL", "1266", "1223;1266", "1223-1258" (from–to) */
const MSNS=["1223","1258","1266"];let MSN=localStorage.getItem("atr72msn")||"";
function effOk(e){if(!MSN||e==="ALL")return true;return e.split(/[;,]/).some(p=>{const r=p.split("-").map(Number);return r.length>1?+MSN>=r[0]&&+MSN<=r[1]:+MSN===r[0]})}
const effTag=c=>c.eff&&c.eff!=="ALL"?`<span class="eff">MSN ${esc(c.eff.replace(/;/g," · ").replace("-"," to "))}</span>`:"";
const list=()=>qrh().nnc.filter(c=>effOk(c.eff));
const hasMem=c=>c.items.some(x=>x.m);
function msnBar(){return `<div class="msn"><span>My aircraft (MSN)</span>${["",...MSNS].map(m=>`<button data-msn="${m}" class="${m===MSN?"on":""}" aria-pressed="${m===MSN}">${m||"All"}</button>`).join("")}</div>`}
function wireMsn(again){document.querySelectorAll("[data-msn]").forEach(b=>b.onclick=()=>{MSN=b.dataset.msn;try{localStorage.setItem("atr72msn",MSN)}catch(e){}again()})}
function gate(title,what){if(PACK.data)return true;render(crumbs([[title]])+`<h2>${esc(title)}</h2>`+locked(what));return false}
function qrhTabs(a){return `<div class="qtabs"><a href="#qrh" class="${a==="nnc"?"on":""}">Emer · Abn</a><a href="#qrh-normal" class="${a==="nc"?"on":""}">Normal</a><a href="#qrh-tests" class="${a==="t"?"on":""}">Tests</a><a href="#qrh-ref" class="${a==="ref"?"on":""}">Limits · Perf</a></div>`}
const ticks=c=>c.items.map((x,k)=>x.t==="step"?k:-1).filter(k=>k>=0);
function ckCard(c,quick){const t=ticks(c),s=CK["q-"+c.id]||{},d=t.filter(k=>s[k]).length;
 const st=!t.length?'<span class="ckpart">info</span>':d===0?"":d>=t.length?'<span class="ckdone">✓ done</span>':`<span class="ckpart">${d}/${t.length}</span>`;
 return `<a class="ck ${quick?"quick":""}" href="#qrh-nnc-${c.id.slice(4)}"><span class="pg">${esc(c.code)}</span><span class="tt">${esc(shortT(c.title))}${hasMem(c)?'<span class="memTag">MEMORY</span>':""}${effTag(c)}</span>${st}</a>`}
function qrhHome(){
 if(!gate("Quick Reference Handbook","The QRH is"))return;const q=qrh(),L=list(),secs=[];
 L.forEach(c=>{let s=secs.find(x=>x.sec===c.sec);if(!s){s={sec:c.sec,items:[]};secs.push(s)}s.items.push(c)});
 const quick=QUICK.map(k=>L.find(c=>c.code===k)).filter(Boolean);
 render(crumbs([["QRH"]])+`<div class="ata">${esc(q.src)}</div><h2>Quick Reference Handbook</h2>`+qrhTabs("nnc")+msnBar()+`
 <input class="search big" id="qrhQ" aria-label="Find a checklist" placeholder="Find a checklist (e.g. A70.05, PEC, DC BUS, smoke)…"><div id="qrhRes"></div>
 <h3 class="qh">⚡ Quick action</h3><div class="qgrid">${quick.map(c=>ckCard(c,true)).join("")}</div>
 <h3 class="qh">All emergency and abnormal checklists <small>${L.length}</small></h3>
 ${secs.map(s=>`<details class="sec"><summary><b style="min-width:54px">${esc(slug(s.sec))}</b> ${esc(nice(s.sec))} <small class="cnt">${s.items.length}</small></summary><div class="secBody">${s.items.map(c=>ckCard(c)).join("")}</div></details>`).join("")}
 <button class="btn ghost" id="resetAll" style="margin-top:16px">Reset all ticked checklists</button>
 <p class="src">Text read automatically from the QRH PDF. Every checklist links to its original page. Where a procedure differs between aircraft, the MSN is shown. Training aid only: the QRH on board is the reference.</p>`);
 wireMsn(qrhHome);
 const inp=$("#qrhQ");inp.oninput=()=>{const v=inp.value.trim().toLowerCase();$("#qrhRes").innerHTML=v.length<2?"":L.filter(c=>(c.code+" "+c.title+" "+c.items.map(x=>x.k||"").join(" ")).toLowerCase().includes(v)).sort((a,b)=>b.title.toLowerCase().includes(v)-a.title.toLowerCase().includes(v)).slice(0,40).map(c=>ckCard(c)).join("")||'<div class="more">No checklist found. Try a system name or a code such as A28.08.</div>'};
 $("#resetAll").onclick=()=>{Object.keys(CK).filter(k=>k.startsWith("q-")).forEach(k=>delete CK[k]);saveCK();qrhHome()};
}
function refsOf(x,self){const t=(x.k||x.x||"")+" "+(x.v||"");return [...new Set(t.match(/[EA]\d\d\.\d\d/g)||[])].map(code=>{const cs=qrh().nnc.filter(c=>c.code===code);return cs.find(c=>effOk(c.eff)&&(self.eff==="ALL"||c.eff===self.eff))||cs.find(c=>effOk(c.eff))||cs[0]}).filter(c=>c&&c!==self)}
function itemHTML(x,c){const l="l"+(x.l||0);
 if(x.t==="cond"||x.t==="phase")return `<div class="qcond ${x.t==="phase"?"ph":""} ${l}">${esc(x.x)}</div>`;
 if(x.t==="note")return `<div class="qnote ${esc(x.kind)}"><b>${x.kind==="warning"?"⚠ WARNING":x.kind==="caution"?"CAUTION":"Note"}</b> ${esc(x.x)}</div>`;
 return `<div class="qtext ${x.x.includes("│")?"tb":""} ${l}">${esc(x.x)}</div>`}
function lostHTML(c){const L=(c.lost||[]).filter(l=>effOk(l.e));return L.length?`<div class="tip"><b>Lost equipment list</b> (original page)<div class="btnRow" style="margin:8px 0 0">${L.map(l=>`<a class="btn ghost sm" href="#qrh-img-${l.p}">📄 ${/Part/.test(l.t)?esc(l.t.replace(/.*(Part \d).*/,"$1"))+" · ":""}page ${l.p}${l.e!=="ALL"?` · MSN ${esc(l.e.replace(/;/g,", ").replace("-"," to "))}`:""}</a>`).join("")}</div></div>`:""}
function checklist(c,key,o){ /* shared by QRH checklists and system tests */
 const s=CK[key]||{},t=ticks(c),im=QIMG(),pgs=c.pn.filter(p=>im[p]);let n=0,open=false,body="";
 c.items.forEach((x,k)=>{
  if(!!x.m!==open){body+=x.m?'<div class="memBox"><div class="memL">MEMORY ITEMS</div>':"</div>";open=!!x.m}
  if(x.t!=="step"){body+=itemHTML(x,c);return}n++;
  body+=`<button class="qstep l${x.l||0} ${s[k]?"done":""}" data-k="${k}" data-n="${n}" aria-pressed="${!!s[k]}"><span class="num">${s[k]?"✓":n}</span><span class="ln"><span class="lk">${esc(x.k)}</span>${x.v?`<span class="dots"></span><span class="lv">${esc(x.v)}</span>`:""}</span></button>`+refsOf(x,c).map(r=>`<a class="xref" href="#qrh-nnc-${r.id.slice(4)}">↪ ${esc(r.code)} ${esc(shortT(r.title))}</a>`).join("")});
 if(open)body+="</div>";
 render(crumbs(o.cr)+`<div class="eyebrow">${o.eye}</div><h2 class="ckT">${esc(c.title)} ${effTag(c)}</h2>
 <div class="btnRow" style="margin:8px 0">${pgs.map(p=>`<a class="btn ghost sm" href="#qrh-img-${p}">📄 Original page ${p}</a>`).join("")}${hasMem(c)?`<a class="btn sm" href="#mem-${c.id.slice(4)}">🧠 Drill the memory items</a>`:""}</div>
 ${lostHTML(c)}
 ${c.multi?`<div class="tip">This procedure has more than one version in the QRH. This one is for <b>MSN ${esc(c.eff.replace(/;/g,", ").replace("-"," to "))}</b>.</div>`:""}
 ${t.length?`<div class="ckbar"><div class="bar wide"><i id="ckBar"></i></div><span id="ckTxt"></span><button class="btn ghost sm" id="ckReset">Reset</button></div>`:""}
 <div class="qsteps">${body}</div><div class="result" id="ckDone">✓ Checklist complete</div>
 <div class="pager">${o.prev}${t.length?'<button class="btn" id="ckAll">Mark all done</button>':""}${o.next}</div>
 <p class="src">Source: QRH 17 DEC 2025, PDF page ${c.pn.join(", ")}${c.rev?` · procedure dated ${esc(c.rev)}`:""}. Training aid: always use the current approved QRH on board.</p>`);
 if(!t.length)return;
 const upd=()=>{const st=CK[key]||{},d=t.filter(k=>st[k]).length;$("#ckBar").style.width=(d/t.length*100)+"%";$("#ckTxt").textContent=`${d} / ${t.length}`;$("#ckDone").className="result"+(d===t.length?" show":"")};
 document.querySelectorAll(".qstep").forEach(b=>b.onclick=()=>{const k=b.dataset.k;CK[key]=CK[key]||{};CK[key][k]=!CK[key][k];saveCK();b.classList.toggle("done",CK[key][k]);b.setAttribute("aria-pressed",CK[key][k]);b.querySelector(".num").textContent=CK[key][k]?"✓":b.dataset.n;if(navigator.vibrate)navigator.vibrate(15);upd()});
 $("#ckReset").onclick=()=>{delete CK[key];saveCK();o.again()};
 $("#ckAll").onclick=()=>{CK[key]={};t.forEach(k=>CK[key][k]=true);saveCK();o.again()};upd();
}
function qrhCk(i){
 if(!gate("Quick Reference Handbook","The QRH is"))return;const c=qrh().nnc[i];if(!c)return qrhHome();
 const sib=list().filter(x=>x.sec===c.sec),si=sib.indexOf(c),pv=sib[si-1],nx=sib[si+1];
 checklist(c,"q-"+c.id,{cr:[["QRH","qrh"],[nice(c.sec),"qrh-sec-"+slug(c.sec)],[c.code]],eye:`${esc(c.code)} · ${esc(c.sec)}`,again:()=>qrhCk(i),
  prev:pv?`<a class="btn ghost" href="#qrh-nnc-${pv.id.slice(4)}">← ${esc(pv.code)}</a>`:'<a class="btn ghost" href="#qrh">← QRH</a>',next:nx?`<a class="btn ghost" href="#qrh-nnc-${nx.id.slice(4)}">${esc(nx.code)} →</a>`:""});
}
function qrhSec(k){if(!gate("Quick Reference Handbook","The QRH is"))return;const cs=list().filter(c=>c.sec===ATA[k]);if(!cs.length)return qrhHome();
 render(crumbs([["QRH","qrh"],[nice(ATA[k])]])+`<div class="ata">QRH · ${esc(k)}</div><h2>${esc(nice(ATA[k]))}</h2>${msnBar()}${cs.map(c=>ckCard(c)).join("")}`);wireMsn(()=>qrhSec(k))}
function qrhTests(){
 if(!gate("System tests","The QRH is"))return;const T=qrh().tests;
 render(crumbs([["QRH","qrh"],["System tests"]])+`<h2>System tests</h2>`+qrhTabs("t")+["Each flight","Daily","Additional daily"].map(g=>`<h3 class="qh">${g} checks</h3>${T.filter(c=>c.grp===g).map(c=>{const t=ticks(c),s=CK["q-"+c.id]||{},d=t.filter(k=>s[k]).length;return `<a class="ck" href="#qrh-t-${c.id.slice(4)}"><span class="tt">${esc(c.title)}</span>${d?`<span class="ckpart">${d}/${t.length}</span>`:""}</a>`}).join("")}`).join("")+`<p class="src">Source: QRH, PRO.SYSTEM TEST.</p>`)}
function qrhTest(i){if(!gate("System tests","The QRH is"))return;const T=qrh().tests,c=T[i];if(!c)return qrhTests();
 checklist(c,"q-"+c.id,{cr:[["QRH","qrh"],["System tests","qrh-tests"],[c.title]],eye:`SYSTEM TEST · ${esc(c.grp.toUpperCase())}`,again:()=>qrhTest(i),prev:i?`<a class="btn ghost" href="#qrh-t-${i-1}">← ${esc(T[i-1].title)}</a>`:'<a class="btn ghost" href="#qrh-tests">← Tests</a>',next:T[i+1]?`<a class="btn ghost" href="#qrh-t-${i+1}">${esc(T[i+1].title)} →</a>`:""})}
function thumb(v){return `<a class="thumb" href="#qrh-img-${v.n}"><img loading="lazy" alt="" src="${DATA}${v.d}"><span><b>${esc(v.lab)}</b> ${esc(v.t||"")}</span></a>`}
function qrhNormal(open){
 if(!gate("Normal checklists","The QRH is"))return;const nc=qrh().normal;const grps=[...new Set(nc.map(c=>c.grp))];
 const items=c=>c.items.map((x,k)=>x.k!==undefined?k:-1).filter(k=>k>=0);
 render(crumbs([["QRH","qrh"],["Normal checklists"]])+`<h2>Normal checklists</h2>`+qrhTabs("nc")+grps.map(g=>`<div class="ata" style="margin-top:14px">${esc(g.toUpperCase())}</div><div class="nchips">${nc.map((c,i)=>{if(c.grp!==g)return"";const s=CK["qnc-"+i]||{},t=items(c);return `<a href="#qrh-nc-${i}" class="chip ${open===i?"on":""} ${t.length&&t.every(k=>s[k])?"okc":""}">${esc(c.title)}</a>`}).join("")}</div>`).join("")+
 (open==null?`<p class="lead" style="margin-top:14px">Choose a checklist. Tap each line when done — it turns green.</p><button class="btn ghost" id="ncReset">Reset all normal checklists</button>`:(()=>{const c=nc[open],s=CK["qnc-"+open]||{};
  return `<div class="ncCard"><div class="ncPg">QRH normal checklist · MSN 1223 · 1258 · 1266</div><h2 class="ncTitle">${esc(c.title.toUpperCase())}</h2>${c.items.map((x,k)=>x.h?`<div class="ncH">${esc(x.h)}</div>`:x.n?`<div class="ncN">${esc(x.n)}</div>`:`<button class="ncItem ${s[k]?"done":""}" data-k="${k}"><span class="box">${s[k]?"✓":""}</span><span class="lk">${esc(x.k)}${x.s?" *":""}</span><span class="dots"></span><span class="lv">${esc(x.v)}</span></button>`).join("")}
  <div class="result" id="ncDone">✓ ${esc(c.title)} complete</div><div class="pager"><button class="btn ghost" id="ncR">Reset</button>${open<nc.length-1?`<a class="btn" href="#qrh-nc-${open+1}">${esc(nc[open+1].title)} →</a>`:""}</div></div>`})()));
 const r=$("#ncReset");if(r)r.onclick=()=>{nc.forEach((c,i)=>delete CK["qnc-"+i]);saveCK();qrhNormal(null)};
 if(open==null)return;const key="qnc-"+open,c=nc[open],t=items(c);
 const upd=()=>{const s=CK[key]||{};$("#ncDone").className="result"+(t.every(k=>s[k])?" show":"")};
 document.querySelectorAll(".ncItem").forEach(b=>b.onclick=()=>{const k=b.dataset.k;CK[key]=CK[key]||{};CK[key][k]=!CK[key][k];saveCK();b.classList.toggle("done",CK[key][k]);b.querySelector(".box").textContent=CK[key][k]?"✓":"";if(navigator.vibrate)navigator.vibrate(15);upd()});
 $("#ncR").onclick=()=>{delete CK[key];saveCK();qrhNormal(open)};upd();
}

const IG=[["Limitations","Weights, speeds, wind, systems, engines, fuel"],["Performance","Torque, OPSDATA, ceilings, landing distance, VmHB"],["Icing","Icing and severe icing procedures"],["OEB","Operations Engineering Bulletins in force"],["Lost equipment","Standby buses and battery only"],["System tests","Original test pages"],["Normal checklist","Original card"]];
function qrhRef(open){
 if(!gate("Limits · Performance · OEB","The QRH is"))return;const all=Object.values(QIMG()).sort((a,b)=>a.n-b.n);
 render(crumbs([["QRH","qrh"],["Limits · Performance · OEB"]])+`<h2>Limits, performance and OEB</h2>`+qrhTabs("ref")+IG.map(([g,d])=>{const p=all.filter(v=>v.g===g);return p.length?`<details class="sec" ${g===open?"open":""}><summary>${esc(g)} <small class="muted">${esc(d)}</small><small class="cnt">${p.length}</small></summary><div class="secBody"><div class="thumbs" data-g="${esc(g)}"></div></div></details>`:""}).join("")+`<p class="src">Images of the QRH pages. Tap a page to open it full size, then zoom or rotate.</p>`);
 document.querySelectorAll("details.sec").forEach(d=>{const b=d.querySelector(".thumbs"),fill=()=>{if(d.open&&!b.innerHTML)b.innerHTML=all.filter(v=>v.g===b.dataset.g).map(thumb).join("")};d.ontoggle=fill;fill()});
}
let imgZoom=1,imgRot=0;
function viewer(v,cr,list,href,label,srcNote){
 const k=list.indexOf(v);
 render(crumbs(cr)+`
 <div class="pageBar">${k>0?`<a class="btn ghost sm" href="${href(list[k-1])}">←</a>`:'<span></span>'}<div class="pgInfo"><b>${esc(label)}</b><small>${esc(v.t||"")}</small></div><button class="btn ghost sm" id="zIn">＋</button><button class="btn ghost sm" id="zOut">－</button><button class="btn ghost sm" id="rot" title="Rotate">⟳</button>${k<list.length-1?`<a class="btn ghost sm" href="${href(list[k+1])}">→</a>`:""}</div>
 <div class="imgWrap" id="iw"><img id="qi" data-rot="0" alt="${esc(label)}" src="${DATA}${v.d}"></div>
 <div class="pager"><a class="btn ghost" href="javascript:history.back()">← Back</a>${k<list.length-1?`<a class="btn" href="${href(list[k+1])}">Next →</a>`:""}</div>
 <p class="src">${esc(srcNote)}</p>`);
 const src0=`${DATA}${v.d}`;
 const rotData=(deg)=>new Promise(r=>{if(!deg)return r(src0);const i=new Image();i.onload=()=>{const c=document.createElement("canvas"),sw=deg%180!==0;c.width=sw?i.height:i.width;c.height=sw?i.width:i.height;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.translate(c.width/2,c.height/2);x.rotate(deg*Math.PI/180);x.drawImage(i,-i.width/2,-i.height/2);r(c.toDataURL("image/png"))};i.src=src0});
 const ap=async()=>{const i=$("#qi");if(!i)return;i.style.width=(imgZoom*100)+"%";if(i.dataset.rot!==String(imgRot)){i.src=await rotData(imgRot);i.dataset.rot=imgRot}};
 $("#zIn").onclick=()=>{imgZoom=Math.min(4,imgZoom+.5);ap()};$("#zOut").onclick=()=>{imgZoom=Math.max(1,imgZoom-.5);ap()};$("#rot").onclick=()=>{imgRot=(imgRot+90)%360;ap()};imgZoom=1;imgRot=0;ap();
}

function qrhImg(n){
 if(!gate("QRH page","The QRH is"))return;const v=QIMG()[n];if(!v)return qrhRef();
 const L=Object.values(QIMG()).filter(x=>x.g===v.g).sort((a,b)=>a.n-b.n),ck=v.g==="Checklist page";
 viewer(v,[["QRH","qrh"],[ck?"Original page":v.g,ck?null:"qrh-ref"],["Page "+v.n]],L,x=>"#qrh-img-"+x.n,"QRH page "+v.n,`Image of QRH PDF page ${v.n} (training copy). Check the revision against the QRH on board.`);
}
/* ---------- Cockpit panels ---------- */
function cpHome(){
 if(!gate("Cockpit panels","The cockpit panels are"))return;const P=PACK.data.panels;
 render(crumbs([["Cockpit panels"]])+`<div class="ata">ATR TRAINING CENTER · FOR TRAINING ONLY</div><h2>Cockpit panels</h2><p class="lead">Open a panel, zoom in, and find each control before you read its label.</p>
 <div class="thumbs" style="grid-template-columns:repeat(auto-fill,minmax(210px,1fr))">${P.map((v,i)=>`<a class="thumb" href="#cp-${i}"><img loading="lazy" alt="" style="object-fit:contain;background:#fff" src="${DATA}${v.d}"><span>${esc(v.t)}</span></a>`).join("")}</div><p class="src">Generic ATR 72-600 poster from 2012. Your aircraft may have different options.</p>`)}
function cpPanel(i){if(!gate("Cockpit panels","The cockpit panels are"))return;const P=PACK.data.panels,v=P[i];if(!v)return cpHome();
 viewer(v,[["Cockpit panels","cp"],[v.t]],P,x=>"#cp-"+P.indexOf(x),v.t,"ATR Training Center poster, 2012. For training only: your aircraft may differ.")}
/* ---------- Memory items ---------- */
let MS={};try{MS=JSON.parse(localStorage.getItem("atr72mem")||"{}")}catch(e){}
const saveMS=()=>{try{localStorage.setItem("atr72mem",JSON.stringify(MS))}catch(e){}};
const memList=()=>list().filter(hasMem);
const ST={k:['<span class="ckdone">✓ known</span>'],r:['<span class="ckpart">review</span>']};
function memHome(){
 if(!gate("Memory items","The memory items are"))return;const L=memList(),kn=L.filter(c=>MS[c.code]==="k").length;
 const todo=L.filter(c=>MS[c.code]!=="k"),next=todo[0]||L[0];
 render(crumbs([["Memory items"]])+`<div class="ata">BOXED ITEMS · QRH 17 DEC 2025</div><h2>Memory items</h2><p class="lead">Say each item aloud before you reveal it. Then put the steps in order.</p>${msnBar()}
 <div class="ckbar" style="position:static"><div class="bar wide"><i style="width:${kn/L.length*100}%"></i></div><span id="ckTxt">${kn} / ${L.length}</span></div>
 <div class="btnRow"><a class="btn" href="#mem-${next.id.slice(4)}">${kn===L.length?"Go through them again":"Drill the next one"} →</a><button class="btn ghost" id="memR">Reset</button></div>
 ${["E","A"].map(p=>`<h3 class="qh">${p==="E"?"Emergency":"Abnormal"}</h3>${L.filter(c=>c.code[0]===p).map(c=>`<a class="ck ${p==="E"?"quick":""}" href="#mem-${c.id.slice(4)}"><span class="pg">${esc(c.code)}</span><span class="tt">${esc(c.title)}${effTag(c)}</span>${MS[c.code]?ST[MS[c.code]][0]:""}</a>`).join("")}`).join("")}
 <p class="src">These are the boxed items of the current QRH. ATR's memory item cards of April 2023 are older and differ in places: <b>PED OVERHEATING (E26.07)</b> is not on the cards, and <b>PEC 1(2) FAULT</b> is now <b>A70.05</b>, not A70.06.</p>`);
 wireMsn(memHome);$("#memR").onclick=()=>{MS={};saveMS();memHome()};
}
const lineTxt=x=>x.t==="step"?x.k+(x.v?" — "+x.v:""):x.x;
function memCard(i,mode){
 if(!gate("Memory items","The memory items are"))return;const c=qrh().nnc[i];if(!c||!hasMem(c))return memHome();mode=mode||"recall";
 const L=memList(),p=L.indexOf(c),nx=L[p+1]||L[0],it=c.items.filter(x=>x.m),steps=it.filter(x=>x.t==="step");
 const head=crumbs([["Memory items","mem"],[c.code]])+`<div class="eyebrow">${esc(c.code)} · ${p+1} of ${L.length}</div><h2 class="ckT">${esc(c.title)} ${effTag(c)}</h2>
 <div class="seg"><button data-mode="recall" class="${mode==="recall"?"on":""}">Recall</button><button data-mode="order" class="${mode==="order"?"on":""}" ${steps.length<3?"disabled title='Too few steps to order'":""}>Put in order</button></div>`;
 const foot=`<div class="pager"><a class="btn ghost" href="#qrh-nnc-${i}">Full checklist</a><a class="btn ghost" href="#mem-${nx.id.slice(4)}">Next: ${esc(nx.code)} →</a></div>`;
 const rate=`<div class="btnRow" id="rate" style="display:none"><button class="btn" data-r="k">I knew it</button><button class="btn ghost" data-r="r">Review again</button></div>`;
 const wireRate=()=>document.querySelectorAll("#rate button").forEach(b=>b.onclick=()=>{MS[c.code]=b.dataset.r;saveMS();location.hash="mem-"+nx.id.slice(4)});
 if(mode==="recall"){
  render(head+`<p class="src">${it.length} lines. Conditions are shown; the actions are hidden.</p><div class="memBox"><div class="memL">MEMORY ITEMS</div><div class="qsteps">${it.map((x,k)=>x.t==="step"?`<div class="qstep l${x.l||0}" data-h="${k}" style="cursor:default"><span class="ln hid"><span class="lk">${esc(x.k)}</span>${x.v?`<span class="dots"></span><span class="lv" style="color:inherit">${esc(x.v)}</span>`:""}</span></div>`:itemHTML(x,c)).join("")}</div></div>
  <div class="btnRow"><button class="btn" id="rv">Reveal next</button><button class="btn ghost" id="rvA">Reveal all</button></div>${rate}${foot}`);
  const hid=()=>[...document.querySelectorAll(".hid")];
  const show=e=>{e.classList.remove("hid");const v=e.querySelector(".lv");if(v)v.style.color=""},end=()=>{if(!hid().length){$("#rv").parentNode.style.display="none";$("#rate").style.display="flex"}};
  $("#rv").onclick=()=>{const h=hid()[0];if(h)show(h);end()};$("#rvA").onclick=()=>{hid().forEach(show);end()};
 }else{
  let at=0,miss=0;const sh=a=>{a=a.slice();for(let j=a.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[a[j],a[r]]=[a[r],a[j]]}return a};
  let pool=sh(steps.map(lineTxt));
  render(head+`<p class="src">Tap the steps in the right order. Conditions appear as you reach them.</p><div id="done"></div><div class="pool" id="pool"></div><div id="msg" class="msg" role="status"></div>${rate}${foot}`);
  const draw=()=>{while(at<it.length&&it[at].t!=="step"){$("#done").insertAdjacentHTML("beforeend",`<div class="slot c l${it[at].l||0}">${esc(it[at].x)}</div>`);at++}
   $("#pool").innerHTML=pool.map((t,j)=>`<button data-j="${j}">${esc(t)}</button>`).join("");
   if(!pool.length){$("#msg").innerHTML=`<b style="color:var(--green)">Complete.</b> ${miss?miss+" wrong tap"+(miss>1?"s":""):"No mistakes"}.`;$("#rate").style.display="flex"}
   document.querySelectorAll("#pool button").forEach(b=>b.onclick=()=>{const t=pool[+b.dataset.j];if(t===lineTxt(it[at])){$("#done").insertAdjacentHTML("beforeend",`<div class="slot l${it[at].l||0}">${esc(t)}</div>`);at++;pool.splice(+b.dataset.j,1);draw()}else{miss++;b.classList.add("no");setTimeout(()=>b.classList.remove("no"),600)}})};
  draw();
 }
 wireRate();document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>memCard(i,b.dataset.mode));
}
/* ---------- links shown under each course chapter ---------- */
function chapterExtras(c){
 if(!PACK.data)return `<div class="card lockTeaser"><h3>🔒 Cockpit panels and QRH checklists</h3><p>Unlock the manuals to see the panels and every QRH checklist for this chapter here.</p><a class="btn ghost" href="#unlock">Unlock →</a></div>`;
 let h="";const P=PACK.data.panels;
 if((c.cp||[]).length)h+=`<div class="card"><h3>🎛 Panels for this chapter</h3><div class="thumbs">${c.cp.map(i=>`<a class="thumb" href="#cp-${i}"><img loading="lazy" alt="" style="object-fit:contain;background:#fff" src="${DATA}${P[i].d}"><span>${esc(P[i].t)}</span></a>`).join("")}</div></div>`;
 if((c.qrh||[]).length){const cs=list().filter(x=>c.qrh.includes(x.sec)&&(!c.qf||c.qf.includes(x.ata)));h+=`<details class="sec"><summary>⚡ QRH checklists for this chapter <small class="cnt">${cs.length}</small></summary><div class="secBody">${cs.map(x=>ckCard(x)).join("")}</div></details>`}
 (c.img||[]).forEach(g=>{const p=Object.values(QIMG()).filter(v=>v.g===g).sort((a,b)=>a.n-b.n);h+=`<details class="sec"><summary>📄 QRH pages: ${esc(g)} <small class="cnt">${p.length}</small></summary><div class="secBody">${p.map(v=>`<a class="ck" href="#qrh-img-${v.n}"><span class="pg">p. ${v.n}</span><span class="tt">${esc(v.t)}</span></a>`).join("")}</div></details>`});
 return h;
}
function qrhFind(term){if(!qrh())return[];const v=term.toLowerCase();return list().filter(c=>(c.code+" "+c.title).toLowerCase().includes(v)).slice(0,12)}
/* ---------- public API used by app.js ---------- */
window.ATS={
 ready:loadPack,has:()=>!!PACK.data,
 route(h){let m;
  if(h==="lib"){libHome();return true}
  if(h==="unlock"){unlockPage();return true}
  if(h==="qrh"){qrhHome();return true}
  if(h==="qrh-normal"){qrhNormal(null);return true}
  if(h==="qrh-tests"){qrhTests();return true}
  if(h==="qrh-ref"){qrhRef();return true}
  if(h==="mem"){memHome();return true}
  if(h==="cp"){cpHome();return true}
  if((m=/^mem-(\d+)$/.exec(h))){memCard(+m[1]);return true}
  if((m=/^cp-(\d+)$/.exec(h))){cpPanel(+m[1]);return true}
  if((m=/^qrh-nc-(\d+)$/.exec(h))){qrhNormal(+m[1]);return true}
  if((m=/^qrh-nnc-(\d+)$/.exec(h))){qrhCk(+m[1]);return true}
  if((m=/^qrh-t-(\d+)$/.exec(h))){qrhTest(+m[1]);return true}
  if((m=/^qrh-sec-(\w+)$/.exec(h))){qrhSec(m[1]);return true}
  if((m=/^qrh-img-(\d+)$/.exec(h))){qrhImg(m[1]);return true}
  if((m=/^lib-(\w+?)(?:-(\d+))?(?:-(\d+))?$/.exec(h))){if(!PACK.data)libHome();else if(m[3])libPage(m[1],+m[2],+m[3]);else if(m[2])libChapter(m[1],+m[2]);else libManual(m[1]);return true}
  return false},
 find(term){return PACK.data?searchManuals(term,null).slice(0,30):[]},
 qrhFind,chapterExtras,setHL(t){pendingHL=t}
};
})();
