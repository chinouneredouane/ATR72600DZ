/* ATR 72-600 STATION — ATR 72-600 ground course, based on Q400 STATION.
   Everything here is an original training summary written for this course: no manual pages,
   no copied checklists. Always use the current approved AFM, FCOM, QRH and company manuals. */
(function(){
"use strict";
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const strip=s=>String(s).replace(/<[^>]+>/g,"");
const CH=[];const PLUS={};let FAIL=[],MEM=[],FCTM=[],MELD={ata:{},items:[],aml:[]};
const PASS=0.75;
const GROUPS=[
 ["Aircraft",[1,2,19,21]],
 ["Systems",[3,4,5,6,7,8,9,10,11,12,13,14]],
 ["Operations",[15,16,17,18,22,20]]
];
/* progress: {n:{best:0..1, tries:k}} kept on this device */
let P={};try{P=JSON.parse(localStorage.getItem("atr72prog")||"{}")}catch(e){}
function save(){try{localStorage.setItem("atr72prog",JSON.stringify(P))}catch(e){}}
const done=n=>!!(P[n]&&P[n].best>=PASS);

window.AT={
 ch(c){CH.push(c)},
 fail(a){FAIL=a.map((f,i)=>Object.assign({i},f))},
 mem(a){MEM=a.map((m,i)=>Object.assign({i},m))},
 fctm(a){FCTM=a},
 mel(d){MELD=d},
 plus(n,o){(PLUS[n]=PLUS[n]||[]).push(o)},
 start(){
  CH.sort((a,b)=>a.n-b.n);
  CH.forEach(c=>(PLUS[c.n]||[]).forEach(o=>{if(o.sections){o.sections.forEach(x=>x.x=1);c.sections=o.first?o.sections.concat(c.sections):c.sections.concat(o.sections)}if(o.keys)c.keys=c.keys.concat(o.keys);if(o.quiz)c.quiz=c.quiz.concat(o.quiz)}));
  buildNav();progress();
  window.addEventListener("hashchange",route);
  cleanup();route();
  $("#menuBtn").onclick=()=>toggleNav(true);$("#scrim").onclick=()=>toggleNav(false);
  offline();
 }
};
const byN=n=>CH.find(c=>c.n===n);
function toggleNav(o){$("#nav").classList.toggle("open",o);$("#scrim").classList.toggle("show",o)}

function buildNav(){
 let h=`<input class="search" id="q" type="search" placeholder="Search all chapters…" aria-label="Search">`;
 h+=`<a class="navItem" href="#home" data-r="home"><span class="navNum">⌂</span><span>Home</span></a>`;
 h+=`<div class="navSec">Train</div>
 <a class="navItem" href="#fail" data-r="fail"><span class="navNum">⚡</span><span>Failures<small>${FAIL.length} cases in plain words</small></span></a>
 <a class="navItem" href="#fctm" data-r="fctm"><span class="navNum">✈</span><span>FCTM guide<small>${FCTM.length} technique topics</small></span></a>
 <a class="navItem" href="#mel" data-r="mel"><span class="navNum">📋</span><span>MEL guide<small>${MELD.items.length} items · alerts · practice</small></span></a>
 <a class="navItem" href="#mem" data-r="mem"><span class="navNum">🧠</span><span>Memory drills<small>Recall, then put in order</small></span></a>
 <a class="navItem" href="#wb" data-r="wb"><span class="navNum">⚖</span><span>Loading trainer<small>Weight and CG practice</small></span></a>
 <a class="navItem" href="#rev" data-r="rev"><span class="navNum">★</span><span>Revision sheet<small>Every key point on one page</small></span></a>`;
 GROUPS.forEach(([g,ns])=>{h+=`<div class="navSec">${g}</div>`;ns.forEach(n=>{const c=byN(n);if(!c)return;
  h+=`<a class="navItem${done(n)?" done":""}" href="#ch-${n}" data-r="ch-${n}"><span class="navNum">${String(n).padStart(2,"0")}</span><span>${esc(c.t)}<small>${esc(c.ata)}</small></span></a>`})});
  h+=`<div class="navSec">Test</div><a class="navItem" href="#exam" data-r="exam"><span class="navNum">✎</span><span>Final exam<small>40 random questions</small></span></a>`;
 h+=`<a class="navItem" href="#offline" data-r="offline"><span class="navNum">⇣</span><span>Save offline<small>Use without internet</small></span></a>`;
 h+=`<a class="navItem" href="#about" data-r="about"><span class="navNum">i</span><span>About & disclaimer</span></a>`;
 $("#nav").innerHTML=h;
 const q=$("#q");q.addEventListener("keydown",e=>{if(e.key==="Enter"){location.hash="search-"+encodeURIComponent(q.value.trim())}});
}
function markNav(r){document.querySelectorAll(".navItem").forEach(a=>{a.classList.toggle("active",a.dataset.r===r);const m=/^ch-(\d+)$/.exec(a.dataset.r||"");if(m)a.classList.toggle("done",done(+m[1]))})}
function progress(){const d=CH.filter(c=>done(c.n)).length;$("#progBar").style.width=(CH.length?d/CH.length*100:0)+"%";$("#progTxt").textContent=`${d}/${CH.length}`}

function route(){
 const h=decodeURIComponent(location.hash.slice(1)||"home");toggleNav(false);
 let m;document.onkeydown=null;
 const sec=/^mel/.test(h)?"mel":/^fctm/.test(h)?"fctm":/^fail/.test(h)?"fail":/^mem/.test(h)?"mem":h==="rev"?"rev":h==="exam"?"exam":h==="offline"?"offline":"course";
 document.querySelectorAll("[data-tab]").forEach(t=>t.classList.toggle("on",t.dataset.tab===sec));
 if((m=/^ch-(\d+)$/.exec(h)))chapter(+m[1]);
 else if((m=/^quiz-(\d+)$/.exec(h)))quiz(+m[1]);
 else if(h==="exam")exam();
 else if(h==="fail"||h.startsWith("fail-c"))failList(h.slice(6));
 else if((m=/^fail-(\d+)$/.exec(h)))failCard(+m[1]);
 else if(h==="mem")memList();
 else if((m=/^mem-(\d+)(?:-(order))?$/.exec(h)))memDrill(+m[1],m[2]);
 else if(h==="rev")revision();
 else if(h==="wb")wbTrainer();
 else if(h==="fctm")fctmList();
 else if(h==="mel")melList();
 else if(h==="mel-alerts")melAlerts();
 else if(h==="mel-drill")melDrill();
 else if(/^mel-\d\d-\d\d-\d\d$/.test(h))melItem(h.slice(4));
 else if(h.startsWith("fctm-"))fctmTopic(h.slice(5));
 else if(h==="about")about();
 else if(h==="offline")offlinePage();
 else if(h.startsWith("search-"))search(h.slice(7));
 else home();
 markNav(h.startsWith("quiz-")?"ch-"+h.slice(5):/^fail/.test(h)?"fail":/^mem/.test(h)?"mem":/^fctm/.test(h)?"fctm":/^mel/.test(h)?"mel":h);window.scrollTo(0,0);
}
function crumbs(parts){return `<div class="crumbs">${parts.map(p=>p[1]?`<a href="#${p[1]}">${esc(p[0])}</a>`:`<span>${esc(p[0])}</span>`).join("<i>›</i>")}</div>`}
const NOTICE=`<div class="notice">Training summaries in our own words, not for operational use. They do not replace a checklist: figures may not match another aircraft or a later revision. Always use the current approved AFM, FCOM, QRH, MEL and company manuals.</div>`;

function home(){
 const d=CH.filter(c=>done(c.n)).length;
 let h=`<div class="quick top4"><a href="#fail" class="qa qrhq"><span>⚡</span><b>Failures</b><small>What it means, what you do</small></a><a href="#mem" class="qa"><span>🧠</span><b>Memory drills</b><small>Recall and put in order</small></a><a href="#fctm" class="qa"><span>✈</span><b>FCTM guide</b><small>How to fly it well</small></a><a href="#mel" class="qa"><span>📋</span><b>MEL guide</b><small>Can we go?</small></a><a href="#rev" class="qa"><span>★</span><b>Revision sheet</b><small>All key points</small></a><a href="#exam" class="qa"><span>✎</span><b>Final exam</b><small>40 random questions</small></a></div>
 <div class="hero"><div class="ata">ATR 72-600 · TYPE RATING GROUND COURSE</div><h2>ATR 72-600 STATION</h2>
 <p style="margin:6px 0 0;color:#c9d4df">${CH.length} chapters on the aircraft, its systems and the SOP, each with a diagram, plus ${FAIL.length} failure cases, ${MEM.length} memory drills and an FCTM guide of ${FCTM.length} topics. Read the summary, learn the <b>key to keep</b> points, then pass each chapter check (${PASS*100}%). Progress is saved on this device and everything works offline once loaded.</p>
 <div class="stats"><div><b>${CH.length}</b>chapters</div><div><b>${CH.reduce((a,c)=>a+c.quiz.length,0)}</b>check questions</div><div><b>${d}</b>passed</div></div>
 <div class="btnRow"><a class="btn" href="#ch-${(CH.find(c=>!done(c.n))||CH[0]).n}">${d?"Continue":"Start"} →</a><a class="btn ghost" href="#exam">Final exam</a><a class="btn ghost" href="#offline">⇣ Save offline</a></div></div>`;
 GROUPS.forEach(([g,ns])=>{h+=`<h3 style="margin:26px 0 0;color:var(--muted);font-size:13px;text-transform:uppercase;letter-spacing:.8px">${g}</h3><div class="grid">`;
  ns.forEach(n=>{const c=byN(n);if(!c)return;const p=P[n];
   h+=`<a class="tile${done(n)?" done":""}" href="#ch-${n}"><span class="n">${String(n).padStart(2,"0")} · ${esc(c.ata)}</span><span class="t">${esc(c.t)}</span><span class="s">${p?(done(n)?"✓ Passed ":"Best ")+Math.round(p.best*100)+"%":"Not started"}</span></a>`});h+=`</div>`});
 h+=NOTICE+foot();$("#main").innerHTML=h;
}
function chapter(n){
 const c=byN(n);if(!c)return home();
 let h=crumbs([["Home","home"],[`Chapter ${n}`]])+`<div class="ata">CHAPTER ${n} · ${esc(c.ata)}</div><h2>${esc(c.t)}</h2><div class="lead">${c.lead}</div>`;
 const dg=window.ATDG&&ATDG[n];if(dg)h+=`<figure class="dgm">${dg.s}<figcaption>${esc(dg.t)}</figcaption></figure>`;
 const ex=(window.ATDG2&&ATDG2[n])||[],used=new Set();
 const fig=d=>`<figure class="dgm">${d.s}<figcaption>${esc(d.t)}</figcaption></figure>`;
 c.sections.forEach(s=>{h+=`<div class="card${s.x?" fc2":""}"><h3>${esc(s.h)}</h3>${(s.p||[]).map(p=>`<p>${p}</p>`).join("")}${s.b?`<ul>${s.b.map(b=>`<li>${b}</li>`).join("")}</ul>`:""}</div>`;
  if(s.d!=null&&ex[s.d]&&!used.has(s.d)){used.add(s.d);h+=fig(ex[s.d])}});
 ex.forEach((d,i)=>{if(!used.has(i))h+=fig(d)});
 if(n===21)h+=`<div class="btnRow"><a class="btn" href="#wb">⚖ Open the loading trainer</a></div>`;
 if(n===20)h+=`<div class="btnRow"><a class="btn" href="#mel">📋 Open the MEL guide</a><a class="btn ghost" href="#mel-drill">Practise dispatch</a></div>`;
 h+=`<div class="keybox"><div class="kbh">🔑 Key to keep</div><ul>${c.keys.map(k=>`<li>${k}</li>`).join("")}</ul></div>`;
 const ft=FCTM.filter(t=>t.c===n);
 if(ft.length)h+=`<h3 class="qh">Flying technique (FCTM) · ${ft.length}</h3><div class="flist">${ft.map(tRow).join("")}</div>`;
 const fl=FAIL.filter(f=>f.c===n);
 if(fl.length)h+=`<h3 class="qh">Failures in this chapter · ${fl.length}</h3><div class="flist">${fl.map(fRow).join("")}</div>`;
 h+=`<div class="ref">Written from: ${esc(c.ref)}</div>`;
 const prev=CH[CH.indexOf(c)-1],next=CH[CH.indexOf(c)+1];
 h+=`<div class="btnRow"><a class="btn" href="#quiz-${n}">Chapter check (${c.quiz.length} questions) →</a>${prev?`<a class="btn ghost" href="#ch-${prev.n}">‹ ${esc(prev.t)}</a>`:""}${next?`<a class="btn ghost" href="#ch-${next.n}">${esc(next.t)} ›</a>`:""}</div>`;
 h+=NOTICE+foot();$("#main").innerHTML=h;
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function quizHTML(list){return list.map((x,i)=>{const order=shuffle(x.o.map((_,k)=>k));
 return `<div class="q" data-i="${i}"><div class="qt">${i+1}. ${x.q}${x.src?` <span class="ata">· Ch ${x.src}</span>`:""}</div>${order.map(k=>`<button class="opt" data-k="${k}">${x.o[k]}</button>`).join("")}<div class="exp">${x.e||""}</div></div>`}).join("")}
function runQuiz(list,onEnd){
 let answered=0,right=0;
 document.querySelectorAll(".q").forEach(qd=>{const x=list[+qd.dataset.i];
  qd.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(qd.classList.contains("answered"))return;qd.classList.add("answered");answered++;
   const k=+b.dataset.k;if(k===x.a){right++;b.classList.add("right")}else{b.classList.add("wrong");qd.querySelector(`.opt[data-k="${x.a}"]`).classList.add("right")}
   qd.querySelectorAll(".opt").forEach(o=>o.disabled=true);
   if(answered===list.length)onEnd(right,list.length)})});
}
function quiz(n){
 const c=byN(n);if(!c)return home();
 $("#main").innerHTML=crumbs([["Home","home"],[`Chapter ${n}`,`ch-${n}`],["Check"]])+`<h2>${esc(c.t)} — chapter check</h2><p style="color:var(--muted)">Pass mark ${PASS*100}%. Answer every question; the explanation appears after each answer.</p>${quizHTML(c.quiz)}<div id="res"></div>`;
 runQuiz(c.quiz,(r,t)=>{const s=r/t;P[n]=P[n]||{best:0,tries:0};P[n].tries++;P[n].best=Math.max(P[n].best,s);save();progress();markNav("ch-"+n);
  const next=CH[CH.indexOf(c)+1];
  $("#res").innerHTML=`<div class="score" style="color:${s>=PASS?"var(--green)":"var(--amber)"}">${r}/${t} · ${Math.round(s*100)}% — ${s>=PASS?"Passed ✓":"Review the chapter and try again"}</div><div class="btnRow"><a class="btn ghost" href="#ch-${n}">Back to notes</a><button class="btn ghost" id="again">Try again</button>${next?`<a class="btn" href="#ch-${next.n}">Next: ${esc(next.t)} ›</a>`:`<a class="btn" href="#exam">Final exam ›</a>`}</div>`;
  $("#again").onclick=()=>quiz(n);$("#res").scrollIntoView({behavior:"smooth"})});
}
function exam(){
 const pool=[];CH.forEach(c=>c.quiz.forEach(x=>pool.push(Object.assign({src:c.n},x))));
 const list=shuffle(pool).slice(0,40);
 $("#main").innerHTML=crumbs([["Home","home"],["Final exam"]])+`<h2>Final exam</h2><p style="color:var(--muted)">${list.length} questions drawn at random from all chapters. Pass mark ${PASS*100}%. A new set is drawn each time.</p>${quizHTML(list)}<div id="res"></div>`;
 runQuiz(list,(r,t)=>{const s=r/t;try{localStorage.setItem("atr72exam",JSON.stringify({s,at:Date.now()}))}catch(e){}
  const weak={};document.querySelectorAll(".q").forEach(qd=>{if(qd.querySelector(".opt.wrong")){const c=list[+qd.dataset.i].src;weak[c]=(weak[c]||0)+1}});
  const wk=Object.keys(weak).sort((a,b)=>weak[b]-weak[a]).map(n=>`<a href="#ch-${n}">Chapter ${n} · ${esc(byN(+n).t)} (${weak[n]} missed)</a>`).join("");
  $("#res").innerHTML=`<div class="score" style="color:${s>=PASS?"var(--green)":"var(--amber)"}">${r}/${t} · ${Math.round(s*100)}% — ${s>=PASS?"Passed ✓":"Not yet"}</div>${wk?`<div class="card results"><h3>Review these chapters</h3>${wk}</div>`:""}<div class="btnRow"><button class="btn" id="again">New exam</button></div>`;
  $("#again").onclick=exam;$("#res").scrollIntoView({behavior:"smooth"})});
}
function search(term){
 term=(term||"").trim();$("#q").value=term;
 if(term.length<2){$("#main").innerHTML=crumbs([["Home","home"],["Search"]])+`<p>Type at least 2 characters.</p>`;return}
 const re=new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i"),hits=[];
 CH.forEach(c=>{const items=[c.lead,...c.keys,...c.sections.flatMap(s=>[s.h,...(s.p||[]),...(s.b||[])])];
  items.forEach(t=>{const s=strip(t);if(re.test(s))hits.push([c,s])})});
 const mk=s=>esc(s).replace(new RegExp("("+term.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","ig"),"<mark>$1</mark>");
 const fh=FAIL.filter(f=>re.test(strip([f.t,f.w,...f.d,...f.k,f.r].join(" "))));
 const mm=MEM.filter(x=>re.test([x.t,x.y,x.r,...x.s].join(" ")));
 const th=FCTM.filter(t=>re.test(strip([t.t,t.g,...t.b].join(" "))));
 const mh=MELD.items.filter(x=>re.test(x.n+" "+x.t+" "+(x.s||""))),ah=MELD.aml.filter(x=>re.test(x[0]+" "+x[3]));
 $("#main").innerHTML=crumbs([["Home","home"],["Search"]])+`<h2>“${esc(term)}”</h2>
 <h3 class="qh">Course · ${hits.length}</h3><div class="card results">${hits.slice(0,60).map(([c,s])=>`<a href="#ch-${c.n}"><span class="ata">Ch ${c.n} · ${esc(c.t)}</span><br>${mk(s)}</a>`).join("")||"No match."}</div>
 <h3 class="qh">Failures · ${fh.length}</h3>${fh.length?`<div class="flist">${fh.map(fRow).join("")}</div>`:`<div class="card results">No match.</div>`}
 ${th.length?`<h3 class="qh">FCTM guide · ${th.length}</h3><div class="flist">${th.map(tRow).join("")}</div>`:""}
 ${mh.length?`<h3 class="qh">MEL items · ${mh.length}</h3><div class="flist">${mh.slice(0,40).map(mlRow).join("")}</div>`:""}
 ${ah.length?`<h3 class="qh">MEL alert list · ${ah.length}</h3><div class="flist">${ah.slice(0,30).map(alRow).join("")}</div>`:""}
 ${mm.length?`<h3 class="qh">Memory drills · ${mm.length}</h3><div class="flist">${mm.map(mRow).join("")}</div>`:""}`;
}
function about(){
 $("#main").innerHTML=crumbs([["Home","home"],["About"]])+`<h2>About ATR 72-600 STATION</h2>
 <div class="card"><h3>What it is</h3><p>A self-study companion for the ATR 72-600 type-rating ground course, built on the same base as Q400 STATION: ${CH.length} summarized chapters with diagrams, ${FAIL.length} failure cards, ${MEM.length} memory drills, a revision sheet, chapter checks and a final exam.</p></div>
 <div class="card"><h3>Source documents</h3><ul><li>FCOM ATR 72-600, Rev. 82, 02 JUN 2026</li><li>AFM ATR 72-600, Rev. 82, 02 JUN 2026 (EASA, kg)</li><li>QRH ATR 72-600, Rev. 82, 17 DEC 2025</li><li>FCTM ATR 72-600, September 2025, standards 3 and 4 (summarized in the FCTM guide)</li><li>MEL ATR 72-600 Air Algérie, Rev. 17.0, 15 JUN 2025 (quick reference in the MEL guide)</li><li>Weight and Balance Manual, Rev. 14, 11 JUN 2026</li><li>SOP ATR 72-600, Edition 03, Revision 00, October 2025 (Air Algérie)</li><li>CCOM ATR 72-600, Rev. 7.1, 01 JUN 2026</li></ul><p>Everything in this app is written in our own words, and every diagram is drawn for this course. It contains <b>no manual pages and no copied checklists</b>, so no password is needed. The manuals themselves belong to ATR and Air Algérie: read the approved versions through your company.</p><p>Failure cards and memory drills explain the idea of each procedure. On the aircraft, always read the procedure from the current QRH.</p></div>
 <div class="card"><h3>Checked against the 2026 documents</h3><p>The limits in the course were compared with AFM rev 82. The FCOM, FCTM, MEL and WBM added system descriptions, 23 schematics and three chapters (MEL, weight and balance, flying technique). The descent planning point in chapter 17 was corrected to follow the FCTM.</p></div>
 <div class="card"><h3>Disclaimer</h3><p><b>For training only. Not for operational use.</b> If anything differs, the current approved AFM, FCOM, QRH, MEL and company manuals take precedence.</p></div>
 <div class="card"><h3>Install and offline use</h3><ul><li>iPhone/iPad: open in Safari → Share → Add to Home Screen.</li><li>Android/Chrome: menu → Install app.</li><li>Use <a href="#offline">Save offline</a>; once the badge shows <b>✓ Offline ready</b>, everything works without a connection.</li><li>Your progress is stored only on this device.</li></ul><div class="btnRow"><button class="btn ghost" id="reset">Reset my progress</button></div></div>`+foot();
 $("#reset").onclick=()=>{if(confirm("Reset all chapter progress and drill scores on this device?")){P={};save();MS={};msave();progress();buildNav();about()}};
}
/* ---------- cleanup of the old manuals version ---------- */
function cleanup(){
 try{["atr72ck","atr72msn"].forEach(k=>localStorage.removeItem(k))}catch(e){}
 try{if(window.indexedDB)indexedDB.deleteDatabase("atr72station")}catch(e){}
}

/* ---------- failures ---------- */
const SYS=[[3,"Air"],[4,"Autopilot"],[5,"Electrical"],[6,"Fire and smoke"],[7,"Flight controls"],[8,"Fuel"],[9,"Hydraulics"],[10,"Ice"],[11,"Gear"],[12,"Navigation"],[13,"Doors and oxygen"],[14,"Engines"],[18,"Emergencies"]];
const lvl=f=>f.v==="r"?`<span class="lv r">EMERGENCY</span>`:`<span class="lv a">ABNORMAL</span>`;
function fRow(f){return `<a class="fRow ${f.v}" href="#fail-${f.i}">${lvl(f)}<span class="ft">${esc(f.t)}</span><span class="fs">${esc((SYS.find(x=>x[0]===f.c)||[0,"General"])[1])}</span></a>`}
let FT=false;
function failList(c){
 c=c?+c:0;const list=FAIL.filter(f=>!c||f.c===c);
 let h=crumbs([["Home","home"],["Failures"]])+`<h2>Failures</h2><p style="color:var(--muted)">Each card gives the idea behind a procedure: <b>what it means</b>, <b>what you do</b> and <b>what it costs you</b>. Learn the idea here; read the real procedure from the QRH on board.</p>`;
 h+=`<div class="seg"><a class="chipb${c?"":" on"}" href="#fail">All · ${FAIL.length}</a>${SYS.filter(([n])=>FAIL.some(f=>f.c===n)).map(([n,t])=>`<a class="chipb${c===n?" on":""}" href="#fail-c${n}">${t} · ${FAIL.filter(f=>f.c===n).length}</a>`).join("")}</div>`;
 const red=list.filter(f=>f.v==="r"),amb=list.filter(f=>f.v!=="r");
 if(red.length)h+=`<h3 class="qh">Emergency · ${red.length}</h3><div class="flist">${red.map(fRow).join("")}</div>`;
 if(amb.length)h+=`<h3 class="qh">Abnormal · ${amb.length}</h3><div class="flist">${amb.map(fRow).join("")}</div>`;
 $("#main").innerHTML=h+NOTICE+foot();
}
function failCard(i){
 const f=FAIL[i];if(!f)return failList();const ch=byN(f.c);
 const same=FAIL.filter(x=>x.c===f.c),k=same.indexOf(f),prev=same[k-1],next=same[k+1];
 let h=crumbs([["Home","home"],["Failures","fail"],[(SYS.find(x=>x[0]===f.c)||[0,""])[1],"fail-c"+f.c]])+`<div>${lvl(f)}</div><h2>${esc(f.t)}</h2>`;
 h+=`<div class="seg"><button id="tm" class="${FT?"on":""}">${FT?"✓ ":""}Test me: hide the answers</button></div>`;
 h+=`<div class="fc"><div class="fh">What it means</div><p>${f.w}</p></div>`;
 h+=`<div class="fc ${FT?"hideAll":""}" id="fdo"><div class="fh">What you do</div><ol>${f.d.map(x=>`<li>${x}</li>`).join("")}</ol>${FT?`<button class="btn ghost reveal">Show</button>`:""}</div>`;
 h+=`<div class="fc cost ${FT?"hideAll":""}"><div class="fh">What it costs you</div><ul>${f.k.map(x=>`<li>${x}</li>`).join("")}</ul>${FT?`<button class="btn ghost reveal">Show</button>`:""}</div>`;
 h+=`<div class="tip">📕 On the aircraft, read the full procedure in the current QRH: <b>${esc(f.r)}</b>.</div>`;
 if(ch)h+=`<div class="btnRow"><a class="btn ghost" href="#ch-${ch.n}">📖 Chapter ${ch.n}: ${esc(ch.t)}</a></div>`;
 h+=`<div class="pager">${prev?`<a class="btn ghost" href="#fail-${prev.i}">‹ ${esc(prev.t)}</a>`:"<span></span>"}${next?`<a class="btn ghost" href="#fail-${next.i}">${esc(next.t)} ›</a>`:""}</div>`;
 $("#main").innerHTML=h+NOTICE+foot();
 $("#tm").onclick=()=>{FT=!FT;failCard(i)};
 document.querySelectorAll(".reveal").forEach(b=>b.onclick=()=>{b.parentNode.classList.remove("hideAll");b.remove()});
}

/* ---------- memory drills ---------- */
let MS={};try{MS=JSON.parse(localStorage.getItem("atr72mem")||"{}")}catch(e){}
function msave(){try{localStorage.setItem("atr72mem",JSON.stringify(MS))}catch(e){}}
const kind=x=>x[0]==="?"?"cond":x[0]==="@"?"ph":"act";
const body=x=>/^[?@]/.test(x)?x.slice(1):x;
function mRow(m){const sc=MS[m.i];return `<a class="fRow ${m.v}" href="#mem-${m.i}">${lvl(m)}<span class="ft">${esc(m.t)}</span><span class="fs">${sc?(sc.best===0?"✓ no mistake":"best: "+sc.best+" mistake"+(sc.best>1?"s":"")):m.s.filter(x=>kind(x)==="act").length+" actions"}</span></a>`}
function memList(){
 let h=crumbs([["Home","home"],["Memory drills"]])+`<h2>Memory drills</h2><p style="color:var(--muted)">The actions a crew does without the book, in order. Written here in plain study words so you understand them. <b>Learn the exact call-outs from the current QRH</b>: the wording on board is the reference.</p>`;
 h+=`<div class="flist">${MEM.map(mRow).join("")}</div>`;
 $("#main").innerHTML=h+NOTICE+foot();
}
function stepHTML(m,hide){let n=0;return m.s.map((x,j)=>{const k=kind(x);
 if(k==="act")return `<button class="mstep${hide?" hid":""}" data-j="${j}"><span class="num">${++n}</span><span>${esc(x)}</span></button>`;
 return `<div class="m${k}${hide?" hid":""}" data-j="${j}">${esc(body(x))}</div>`}).join("")}
function memDrill(i,mode){
 const m=MEM[i];if(!m)return memList();
 let h=crumbs([["Home","home"],["Memory drills","mem"],[m.t]])+`<div>${lvl(m)}</div><h2>${esc(m.t)}</h2><div class="lead">${esc(m.y)}</div>`;
 h+=`<div class="seg"><a class="chipb${mode?"":" on"}" href="#mem-${i}">1 · Recall</a><a class="chipb${mode?" on":""}" href="#mem-${i}-order">2 · Put in order</a></div>`;
 if(!mode){
  h+=`<p style="color:var(--muted)">Say the next item aloud, then tap to check it.</p><div class="mbox" id="mb">${stepHTML(m,true)}</div><div class="btnRow"><button class="btn ghost" id="all">Show all</button><button class="btn ghost" id="hide">Hide again</button><a class="btn" href="#mem-${i}-order">Put in order →</a></div>`;
 }else{
  h+=`<p style="color:var(--muted)">Tap the lines in the right order, including the conditions in yellow.</p><div class="mbox" id="done"></div><div class="pool" id="pool"></div><div id="res"></div>`;
 }
 h+=`<div class="tip">📕 Exact wording: current QRH, <b>${esc(m.r)}</b>.</div>`;
 const nx=MEM[i+1];h+=`<div class="pager"><a class="btn ghost" href="#mem">All drills</a>${nx?`<a class="btn ghost" href="#mem-${nx.i}">${esc(nx.t)} ›</a>`:""}</div>`;
 $("#main").innerHTML=h+NOTICE+foot();
 if(!mode){
  const els=[...document.querySelectorAll("#mb [data-j]")];
  const nextHidden=()=>els.find(e=>e.classList.contains("hid"));
  els.forEach(e=>e.onclick=()=>{const t=nextHidden();if(t)t.classList.remove("hid")});
  $("#mb").onclick=e=>{if(e.target===$("#mb")){const t=nextHidden();if(t)t.classList.remove("hid")}};
  $("#all").onclick=()=>els.forEach(e=>e.classList.remove("hid"));
  $("#hide").onclick=()=>els.forEach(e=>e.classList.add("hid"));
 }else{
  let pos=0,err=0;const order=shuffle(m.s.map((_,j)=>j));
  const pool=$("#pool"),done=$("#done");
  pool.innerHTML=order.map(j=>`<button data-j="${j}" class="${kind(m.s[j])}">${esc(body(m.s[j]))}</button>`).join("");
  pool.querySelectorAll("button").forEach(b=>b.onclick=()=>{const j=+b.dataset.j;
   if(m.s[j]===m.s[pos]){const k=kind(m.s[pos]);done.insertAdjacentHTML("beforeend",`<div class="slot${k==="act"?"":" c"}">${esc(body(m.s[pos]))}</div>`);b.remove();pos++;
    if(pos===m.s.length){const old=MS[i];MS[i]={best:old?Math.min(old.best,err):err,last:err};msave();
     $("#res").innerHTML=`<div class="score" style="color:${err?"var(--amber)":"var(--green)"}">${err?err+" mistake"+(err>1?"s":"")+" — try again until it is clean":"Perfect, no mistake ✓"}</div><div class="btnRow"><button class="btn" id="again">Again</button></div>`;$("#again").onclick=()=>memDrill(i,"order")}}
   else{err++;b.classList.add("no");setTimeout(()=>b.classList.remove("no"),500)}});
 }
}

/* ---------- loading trainer (weight and balance practice) ---------- */
const WB={rows:[8.494,9.282,10.069,10.857,11.644,12.431,13.219,14.006,14.794,15.581,16.368,17.156,17.943,18.731,19.518,20.305,21.067],seats:[4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,2],
 cargo:[["Left forward",6.395,432],["Right forward",6.697,480],["Rear (forward part)",23.246,302],["Rear (aft part)",24.31,442]],
 v:{oew:13400,oecg:24,pm:84,z:[20,24,12],c:[200,250,150,150],fuel:2200,trip:1100}};
try{Object.assign(WB.v,JSON.parse(localStorage.getItem("atr72wb")||"{}"))}catch(e){}
const zones=[[0,6,"Rows 1–6"],[6,12,"Rows 7–12"],[12,17,"Rows 13–17"]].map(([a,b,t])=>{const n=WB.seats.slice(a,b).reduce((x,y)=>x+y,0);const arm=WB.rows.slice(a,b).reduce((m,r,i)=>m+r*WB.seats[a+i],0)/n;return {t,n,arm}});
const mac=arm=>(arm-13.604)/2.303*100, armOf=p=>13.604+p/100*2.303, idx=(w,arm)=>w*(arm-14.18)/150;
function wbTrainer(){
 const v=WB.v;
 let h=crumbs([["Home","home"],["Chapter 21","ch-21"],["Loading trainer"]])+`<h2>Loading trainer</h2><p style="color:var(--muted)">Practise the weight chain and see how each load moves the centre of gravity. Seat rows and cargo arms are from the WBM layout of the standard 3 aircraft (66 seats). <b>The empty weight and its CG below are examples</b>: use the real values from your aircraft's weighing report.</p>`;
 const num=(id,val,lab,max,step)=>`<label class="wbf"><span>${lab}</span><input type="number" inputmode="decimal" id="${id}" value="${val}" min="0" ${max?`max="${max}"`:""} step="${step||1}"></label>`;
 h+=`<div class="card"><h3>Aircraft</h3><div class="wbg">${num("oew",v.oew,"Operating empty weight (kg)")}${num("oecg",v.oecg,"Its CG (% MAC)",60,0.1)}${num("pm",v.pm,"Mass per passenger (kg)",150)}</div></div>`;
 h+=`<div class="card"><h3>Passengers</h3><div class="wbg">${zones.map((z,i)=>num("z"+i,v.z[i],`${z.t} (max ${z.n})`,z.n)).join("")}</div></div>`;
 h+=`<div class="card"><h3>Cargo and bags</h3><div class="wbg">${WB.cargo.map((c,i)=>num("c"+i,v.c[i],`${c[0]} (max ${c[2]} kg)`,c[2])).join("")}</div></div>`;
 h+=`<div class="card"><h3>Fuel</h3><div class="wbg">${num("fuel",v.fuel,"Take-off fuel (kg)",5000)}${num("trip",v.trip,"Trip fuel (kg)",5000)}</div></div>`;
 h+=`<div id="wbOut"></div><div class="notice">Training tool only. It does not replace the company loadsheet. Check the result against the <b>operational</b> CG envelope of your loadsheet, not against this page.</div>`+foot();
 $("#main").innerHTML=h;
 const calc=()=>{
  const g=id=>Math.max(0,+($("#"+id).value)||0);
  v.oew=g("oew");v.oecg=g("oecg");v.pm=g("pm");v.z=zones.map((_,i)=>g("z"+i));v.c=WB.cargo.map((_,i)=>g("c"+i));v.fuel=g("fuel");v.trip=g("trip");
  try{localStorage.setItem("atr72wb",JSON.stringify(v))}catch(e){}
  let w=v.oew,m=v.oew*armOf(v.oecg);const warn=[];
  zones.forEach((z,i)=>{const k=v.z[i]*v.pm;w+=k;m+=k*z.arm;if(v.z[i]>z.n)warn.push(`${z.t}: only ${z.n} seats.`)});
  WB.cargo.forEach((c,i)=>{w+=v.c[i];m+=v.c[i]*c[1];if(v.c[i]>c[2])warn.push(`${c[0]} cargo above its ${c[2]} kg limit.`)});
  const zfw=w,zarm=m/w,tow=w+v.fuel,tarm=(m+v.fuel*14.43)/tow,lw=tow-v.trip,larm=(m+(v.fuel-v.trip)*14.43)/lw;
  if(v.c[0]+v.c[1]<v.c[2]+v.c[3])warn.push("Forward cargo is lighter than rear cargo: the WBM recommends at least equal during loading, and the tail prop in place.");
  if(v.trip>v.fuel)warn.push("Trip fuel is more than take-off fuel.");
  const row=(t,wt,lim,arm)=>{const ok=wt<=lim,p=mac(arm);return `<div class="stat"><span>${t}</span><b style="color:${ok?"var(--green)":"var(--red)"}">${Math.round(wt).toLocaleString("en")} kg ${ok?"≤":">"} ${lim.toLocaleString("en")}</b></div><div class="stat"><span>CG at ${t.split(" ")[0]}</span><b>${p.toFixed(1)} % MAC · index ${idx(wt,arm).toFixed(1)}</b></div>`};
  const pts=[["ZFW",mac(zarm),"var(--b)"],["TOW",mac(tarm),"var(--accent)"],["LW",mac(larm),"var(--green)"]];
  const X=p=>Math.max(0,Math.min(100,(p+5)/65*100));
  let o=`<div class="card"><h3>Result</h3>${row("ZFW (zero fuel)",zfw,21000,zarm)}${row("TOW (take-off)",tow,23000,tarm)}${row("LW (landing)",lw,22350,larm)}`;
  o+=`<div class="wbbar"><div class="tip" style="left:${X(54)}%"><span>tip-up 54 %</span></div>${pts.map(([t,p,c])=>`<div class="pt" style="left:${X(p)}%;background:${c}"><span>${t}</span></div>`).join("")}<i style="left:${X(0)}%">0</i><i style="left:${X(25)}%">25</i><i style="left:${X(50)}%">50</i></div>`;
  o+=`<p style="color:var(--muted);font-size:13px;margin:6px 0 0">Fuel sits near 36 % MAC, so take-off and landing CG stay close to the zero fuel CG.</p></div>`;
  if(warn.length)o+=`<div class="nogo">${warn.map(esc).join("<br>")}</div>`;
  $("#wbOut").innerHTML=o};
 document.querySelectorAll("#main input").forEach(i=>i.addEventListener("input",calc));calc();
}

/* ---------- FCTM guide ---------- */
const FG=["Crew and method","Policies","Flight phases","Abnormal handling","Emergency handling"];
function tRow(t){return `<a class="fRow t" href="#fctm-${t.id}"><span class="lv f">FCTM</span><span class="ft">${esc(t.t)}</span><span class="fs">${esc(t.r)}</span></a>`}
function fctmFig(d){if(!d)return "";let x=null;const [k,v]=d.split(":");
 if(k==="f")x=window.ATDG3&&ATDG3[v];else if(k==="m")x=window.ATDG&&ATDG[v];else if(k==="x"){const [a,b]=v.split(".");x=window.ATDG2&&ATDG2[a]&&ATDG2[a][b]}
 return x?`<figure class="dgm">${x.s}<figcaption>${esc(x.t)}</figcaption></figure>`:""}
function fctmList(){
 let h=crumbs([["Home","home"],["FCTM guide"]])+`<h2>FCTM guide</h2><p style="color:var(--muted)">The ATR Flight Crew Training Manual (September 2025) explains <b>how</b> to fly the procedures well. Here it is summarized topic by topic, in our own words, with schematics. Where the FCTM and your company SOP differ, <b>the SOP applies</b>.</p>`;
 h+=`<div class="seg">${FG.map(g=>`<a class="chipb" href="#fctm" onclick="document.getElementById('g${FG.indexOf(g)}').scrollIntoView({behavior:'smooth'});return false">${g}</a>`).join("")}</div>`;
 FG.forEach((g,i)=>{const l=FCTM.filter(t=>t.g===g);if(l.length)h+=`<h3 class="qh" id="g${i}">${g} · ${l.length}</h3><div class="flist">${l.map(tRow).join("")}</div>`});
 $("#main").innerHTML=h+NOTICE+foot();
}
function fctmTopic(id){
 const t=FCTM.find(x=>x.id===id);if(!t)return fctmList();
 const same=FCTM.filter(x=>x.g===t.g),k=same.indexOf(t),prev=same[k-1],next=same[k+1],ch=byN(t.c);
 let h=crumbs([["Home","home"],["FCTM guide","fctm"],[t.g]])+`<div class="ata">FCTM ${esc(t.r)} · ${esc(t.g.toUpperCase())}</div><h2>${esc(t.t)}</h2>`;
 h+=fctmFig(t.d);
 h+=`<div class="card"><ul>${t.b.map(b=>`<li>${b}</li>`).join("")}</ul></div>`;
 if(ch)h+=`<div class="btnRow"><a class="btn ghost" href="#ch-${ch.n}">📖 Chapter ${ch.n}: ${esc(ch.t)}</a></div>`;
 h+=`<div class="pager">${prev?`<a class="btn ghost" href="#fctm-${prev.id}">‹ ${esc(prev.t)}</a>`:"<span></span>"}${next?`<a class="btn ghost" href="#fctm-${next.id}">${esc(next.t)} ›</a>`:`<a class="btn ghost" href="#fctm">All topics</a>`}</div>`;
 $("#main").innerHTML=h+NOTICE+foot();
}

/* ---------- MEL guide ---------- */
const RI={A:"time limit written in the item",B:"3 calendar days",C:"10 calendar days",D:"120 calendar days","-":"see the referenced item"};
const melTabs=a=>`<div class="seg"><a class="chipb${a==="mel"?" on":""}" href="#mel">Items</a><a class="chipb${a==="alerts"?" on":""}" href="#mel-alerts">Alerts at the gate</a><a class="chipb${a==="drill"?" on":""}" href="#mel-drill">Practice</a><a class="chipb" href="#ch-20">How to read the MEL</a></div>`;
const MELNOTE=`<div class="notice">Quick reference built from MEL rev 17.0 (15 JUN 2025), written before the standard 4 aircraft joined the fleet: for that aircraft, use its current MEL. Summaries are in our own words. Dispatch is always decided with the approved MEL, the technical log and maintenance.</div>`;
const hasItem=n=>MELD.items.some(x=>x.n===n);
function catB(x){return x.nogo?`<span class="cat cA">NO GO</span>`:x.ri?`<span class="cat c${x.ri==="-"?"N":x.ri}">${x.ri}</span>`:`<span class="cat cN">(O)</span>`}
function mlRow(x){return `<a class="mItem" href="#mel-${x.n}"><span class="pl">${x.n}</span><span class="mt">${esc(x.t)}${x.s?`<small>${esc(x.s)}</small>`:""}</span><span class="bd">${catB(x)}${x.ni?`<span class="bdg">${x.ni}/${x.nr}</span>`:""}${x.o?`<span class="bdg o">O</span>`:""}${x.m?`<span class="bdg m">M</span>`:""}</span></a>`}
function resB(r){return r==="NO"?`<span class="vd no">NO DISPATCH</span>`:r==="EWD"?`<span class="vd if">EWD PROCEDURE</span>`:r==="IF"?`<span class="vd dep">DEPENDS</span>`:`<span class="vd act">MEL ${esc(r)}</span>`}
function alRow(a){const link=/^\d\d-\d\d-\d\d$/.test(a[2])&&hasItem(a[2]);
 return `<${link?`a href="#mel-${a[2]}"`:"div"} class="alRow"><span class="an">${esc(a[0])}</span>${resB(a[2])}${a[3]?`<small>${esc(a[3])}</small>`:""}</${link?"a":"div"}>`}
let MF={q:"",a:""};
function melList(){
 const atas=[...new Set(MELD.items.map(x=>x.a))];
 let h=crumbs([["Home","home"],["MEL guide"]])+`<h2>MEL guide</h2><p style="color:var(--muted)">Something is inoperative: can the aircraft go? Find the item, check its category and what must still work. <b>★</b> items have their conditions summarized here; for the others, read the approved MEL.</p>`+melTabs("mel");
 h+=`<div class="catRow">${["A","B","C","D"].map(c=>`<div><span class="cat c${c}">${c}</span><small>${RI[c]}</small></div>`).join("")}</div>`;
 h+=`<input class="search big" id="mq" type="search" placeholder="Search: pump, ADC, 29-11, antiskid…" value="${esc(MF.q)}">`;
 h+=`<div class="seg" id="ma"><button class="${MF.a?"":"on"}" data-a="">All</button><button data-a="key" class="${MF.a==="key"?"on":""}">★ Summarized</button>${atas.map(a=>`<button data-a="${a}" class="${MF.a===a?"on":""}">${a} ${esc(MELD.ata[a]||"")}</button>`).join("")}</div><div id="ml"></div>`;
 $("#main").innerHTML=h+MELNOTE+foot();
 const draw=()=>{const re=MF.q?new RegExp(MF.q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i"):null;
  const l=MELD.items.filter(x=>(!MF.a||(MF.a==="key"?!!x.s:x.a===MF.a))&&(!re||re.test(x.n+" "+x.t+" "+(x.s||""))));
  $("#ml").innerHTML=`<div class="msg">${l.length} item${l.length===1?"":"s"}</div><div class="flist">${l.map(mlRow).join("")}</div>`};
 $("#mq").addEventListener("input",e=>{MF.q=e.target.value.trim();draw()});
 document.querySelectorAll("#ma button").forEach(b=>b.onclick=()=>{MF.a=b.dataset.a;document.querySelectorAll("#ma button").forEach(x=>x.classList.toggle("on",x===b));draw()});
 draw();
}
let MCK={};try{MCK=JSON.parse(localStorage.getItem("atr72melck")||"{}")}catch(e){}
function mckSave(){try{localStorage.setItem("atr72melck",JSON.stringify(MCK))}catch(e){}}
function melItem(n){
 const x=MELD.items.find(i=>i.n===n);if(!x)return melList();
 const al=MELD.aml.filter(a=>a[2]===n||a[3].includes(n));
 const st=MCK[n]=MCK[n]||{c:0,d:[]};const cs=x.cs||[];if(st.c>=cs.length)st.c=0;const c=cs[st.c];
 let h=crumbs([["Home","home"],["MEL guide","mel"],[n]])+`<div class="ata">ATA ${x.a} · ${esc(MELD.ata[x.a]||"")}</div><h2>${esc(n)} ${esc(x.t)}</h2>`;
 if(x.s)h+=`<div class="lead">${esc(x.s)}</div>`;
 if(x.nogo||!c){
  h+=x.nogo?`<div class="goBox nogo"><b>NO GO</b><span>This item must work. Do not dispatch.</span></div>`:`<div class="card"><p>Crew information only: read the procedure in the approved MEL.</p></div>`;
  if(x.op)h+=`<div class="ckGrp"><div class="ckH">Crew information</div>${x.op.map(o=>o[0]==="s"?`<div class="ckI">▸ ${esc(o[1])}</div>`:`<div class="ckI">${esc(o[1])}</div>`).join("")}</div>`;
 }else{
  if(cs.length>1)h+=`<div class="ckH">Which case matches the failure?</div><div class="seg" id="cs">${cs.map((k,i)=>`<button data-i="${i}" class="${i===st.c?"on":""}">${k.id?"Case "+k.id:"Case "+(i+1)}${k.t?": "+esc(k.t):""}</button>`).join("")}</div>`;
  h+=`<div class="mGrid4"><div class="mBox catbox c${c.ri==="-"?"N":c.ri}"><small>Category</small><b>${c.ri}</b><span>${RI[c.ri]||""}</span></div><div class="mBox"><small>Installed</small><b>${c.ni||"—"}</b><span>on the aircraft</span></div><div class="mBox"><small>Required</small><b>${c.nr||"—"}</b><span>for dispatch</span></div></div>`;
  const L=[];let k=0;const tick=(t,cls)=>{L.push(`<button class="mck${cls?" "+cls:""}" data-k="${k}"><span class="bx"></span><span>${t}</span></button>`);k++};
  const grp=t=>L.push(`<div class="ckH">${t}</div>`),info=(t,cls)=>L.push(`<div class="ckI${cls?" "+cls:""}">${t}</div>`);
  grp("1 · Before you start");tick("Defect entered in the technical log");tick(`Within the time limit: category ${c.ri} (${esc(RI[c.ri]||"")})`);
  grp("2 · Dispatch conditions"+(c.h?` <small>${esc(c.h)}</small>`:""));(c.c||[]).forEach(t=>tick(esc(t)));if(c.note)info("Note: "+esc(c.note),"note");
  if(c.pl){grp("3 · Placard");tick("Placard fitted next to the affected control or indicator")}
  if(c.m){grp("(M) Maintenance procedure");
   if(x.ms){info("Maintenance carries out these steps; check each is done:");x.ms.forEach(t=>/:\s*$/.test(t)?info(esc(t),"ph"):tick(esc(t),"m"))}
   tick(`Maintenance procedure done and signed in the tech log${x.mr?` <small>(${esc(x.mr.join(", "))})</small>`:""}`,"m")}
  if(c.o){grp("(O) Crew procedure");const ops=(x.op||[]).filter(o=>!o[2]||o[2]===c.id);let n0=k;
   ops.forEach(o=>{const tx=o[1].replace(/^[−–-]\s*/,"");if((o[0]==="s"||o[0]==="i")&&/:\s*$/.test(tx))info(esc(tx),"ph");else if(o[0]==="s"||o[0]==="i")tick(esc(tx),"o");else if(o[0]==="p")info("● "+esc(o[1]),"ph");else if(o[0]==="q")info("■ "+esc(o[1]),"qc");else info("Note: "+esc(o[1]),"note")});
   if(k===n0)tick("Crew procedure (O) read in the MEL and applied","o");
   tick("Crew procedure briefed to both pilots","o")}
  grp("Decision");tick("Captain accepts the aircraft with this item deferred");
  h+=`<div id="goTop"></div><div class="ckList">${L.join("")}</div><div id="goBot"></div><div class="btnRow"><button class="btn ghost" id="ckReset">↺ Clear the ticks</button></div>`;
  h+=`<p style="color:var(--muted);font-size:12.5px">Condition and procedure lines follow the wording of MEL rev 17.0, shortened. Always confirm against the current approved MEL.</p>`;
 }
 if(al.length)h+=`<h3 class="qh">Alerts that point here</h3><div class="flist">${al.map(alRow).join("")}</div>`;
 const i=MELD.items.indexOf(x),p=MELD.items[i-1],q=MELD.items[i+1];
 h+=`<div class="pager">${p?`<a class="btn ghost" href="#mel-${p.n}">‹ ${p.n}</a>`:"<span></span>"}<a class="btn ghost" href="#mel">All items</a>${q?`<a class="btn ghost" href="#mel-${q.n}">${q.n} ›</a>`:""}</div>`;
 $("#main").innerHTML=h+MELNOTE+foot();
 if(!c||x.nogo)return;
 const btns=[...document.querySelectorAll(".mck")];
 const paint=()=>{btns.forEach(b=>b.classList.toggle("done",st.d.includes(+b.dataset.k)));
  const left=btns.length-st.d.filter(k=>k<btns.length).length;
  const g=left===0?`<div class="goBox go"><b>GO</b><span>All conditions and actions are met for ${esc(n)}${cs.length>1?" case "+(c.id||st.c+1):""}.</span></div>`:`<div class="goBox wait"><b>${left}</b><span>item${left>1?"s":""} still to tick before GO</span></div>`;
  $("#goTop").innerHTML=g;$("#goBot").innerHTML=left===0?g:"";mckSave()};
 btns.forEach(b=>b.onclick=()=>{const k=+b.dataset.k,j=st.d.indexOf(k);if(j<0)st.d.push(k);else st.d.splice(j,1);paint()});
 const cb=document.querySelectorAll("#cs button");cb.forEach(b=>b.onclick=()=>{st.c=+b.dataset.i;st.d=[];mckSave();melItem(n)});
 $("#ckReset").onclick=()=>{st.d=[];paint()};
 paint();
}
function melAlerts(){
 const gs=[...new Set(MELD.aml.map(a=>a[1]))];
 let h=crumbs([["Home","home"],["MEL guide","mel"],["Alerts at the gate"]])+`<h2>Alerts at the gate</h2><p style="color:var(--muted)">An alert is on the EWD before departure. What does it mean for dispatch? This list is only a first step: maintenance must find the cause, and only then can an MEL item be used.</p>`+melTabs("alerts");
 h+=`<div class="catRow al"><div>${resB("NO")}<small>fix before flight</small></div><div>${resB("29-11-01")}<small>possible under that item</small></div><div>${resB("EWD")}<small>apply it, then assess</small></div><div>${resB("IF")}<small>see the note</small></div></div>`;
 h+=`<input class="search big" id="aq" type="search" placeholder="Search an alert: HYD, ELEC, PACK…"><div id="al"></div>`;
 $("#main").innerHTML=h+MELNOTE+foot();
 const draw=q=>{const re=q?new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i"):null;let o="";
  gs.forEach(g=>{const l=MELD.aml.filter(a=>a[1]===g&&(!re||re.test(a[0]+" "+a[3])));if(l.length)o+=`<h3 class="qh">${esc(g)} · ${l.length}</h3><div class="flist">${l.map(alRow).join("")}</div>`});
  $("#al").innerHTML=o||`<div class="msg">No match.</div>`};
 $("#aq").addEventListener("input",e=>draw(e.target.value.trim()));draw("");
}
function melDrill(){
 const Q=[],cats=["A","B","C","D"],lbl=c=>`${c}: ${RI[c]}`;
 shuffle(MELD.aml.filter(a=>a[2]!=="IF")).slice(0,5).forEach(a=>{const k=a[2]==="NO"?0:a[2]==="EWD"?2:1;
  Q.push({q:`At the gate, <b>${esc(a[0])}</b> is on the EWD. According to the alert list:`,o:["No dispatch until fixed","Dispatch may be possible under an MEL item, once the cause is found","Apply the EWD procedure, then assess","It can always be ignored on the ground"],a:k,e:k===1?`It points to item ${esc(a[2])}${hasItem(a[2])?` (${esc(MELD.items.find(i=>i.n===a[2]).t)})`:""}. Maintenance must find the cause first.`:k===0?"The list gives NO DISPATCH: the fault must be fixed.":"Apply the EWD procedure and then assess the situation."})});
 shuffle(MELD.items.filter(x=>x.s&&x.ri&&cats.includes(x.ri))).slice(0,5).forEach(x=>{
  Q.push({q:`<b>${esc(x.n)} ${esc(x.t)}</b> is deferred under the MEL. Its rectification category is:`,o:cats.map(lbl),a:cats.indexOf(x.ri),e:esc(x.s)})});
 const list=shuffle(Q);
 $("#main").innerHTML=crumbs([["Home","home"],["MEL guide","mel"],["Practice"]])+`<h2>Dispatch practice</h2><p style="color:var(--muted)">${list.length} questions from your MEL and its alert list. A new set each time.</p>`+melTabs("drill")+quizHTML(list)+`<div id="res"></div>`+MELNOTE+foot();
 runQuiz(list,(r,t)=>{$("#res").innerHTML=`<div class="score" style="color:${r/t>=PASS?"var(--green)":"var(--amber)"}">${r}/${t} · ${Math.round(r/t*100)}%</div><div class="btnRow"><button class="btn" id="again">New set</button><a class="btn ghost" href="#mel">MEL items</a></div>`;$("#again").onclick=melDrill;$("#res").scrollIntoView({behavior:"smooth"})});
}

/* ---------- revision ---------- */
function revision(){
 let h=crumbs([["Home","home"],["Revision sheet"]])+`<h2>Revision sheet</h2><p style="color:var(--muted)">Every <b>key to keep</b> point, chapter by chapter. Read it the night before the exam.</p>`;
 GROUPS.forEach(([g,ns])=>{h+=`<h3 class="qh">${g}</h3>`;ns.forEach(n=>{const c=byN(n);if(!c)return;
  h+=`<div class="card rev"><h3><a href="#ch-${n}">${String(n).padStart(2,"0")} · ${esc(c.t)}</a></h3><ul>${c.keys.map(k=>`<li>${k}</li>`).join("")}</ul></div>`})});
 h+=`<div class="btnRow"><button class="btn ghost" onclick="print()">🖨 Print</button><a class="btn" href="#exam">Final exam →</a></div>`;
 $("#main").innerHTML=h+NOTICE+foot();
}

function foot(){return `<footer>ATR 72-600 STATION · Domestic Airlines Training · Original training summaries — refer to the approved AFM/FCOM/QRH.</footer>`}

/* ---------- offline: status, save, install ---------- */
const OFF={ready:false,files:0,total:(window.ATFILES||[]).length,persist:null,version:null};
let installEvt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvt=e;if(location.hash==="#offline")offlinePage()});
const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
async function checkCache(){
 if(!("caches" in window))return paint();
 try{const keys=(await caches.keys()).filter(k=>k.startsWith("atr72-"));let n=0;
  if(keys.length){const c=await caches.open(keys.sort().pop());OFF.version=keys.sort().pop();
   for(const f of window.ATFILES||[]){if(await c.match(f,{ignoreSearch:true}))n++}}
  OFF.files=n;OFF.ready=n>=OFF.total&&OFF.total>0;
  if(navigator.storage&&navigator.storage.persisted)OFF.persist=await navigator.storage.persisted();
 }catch(e){}
 paint();
}
function paint(){
 const b=$("#offBadge"),on=navigator.onLine;
 b.textContent=on?(OFF.ready?"✓ Offline ready":"⇣ Save offline"):(OFF.ready?"✈ Offline":"⚠ Offline");
 b.className="badge "+(OFF.ready?"ok":"warn");
 if(location.hash==="#offline")offlinePage();
}
async function saveOffline(btn){
 btn.disabled=true;btn.textContent="Saving…";
 try{
  if(navigator.storage&&navigator.storage.persist)OFF.persist=await navigator.storage.persist();
  const reg=await navigator.serviceWorker.ready;const ch=new MessageChannel();
  const res=await new Promise(r=>{ch.port1.onmessage=e=>r(e.data);setTimeout(()=>r({ok:false}),180000);reg.active.postMessage({type:"precache"},[ch.port2])});
  btn.textContent=res.ok?"Saved ✓":"Needs a connection — retry";
 }catch(e){btn.textContent="Needs a connection — retry"}
 btn.disabled=false;checkCache();
}
function offlinePage(){
 const sw="serviceWorker" in navigator&&location.protocol!=="file:";
 const row=(k,v,c)=>`<div class="stat"><span>${k}</span><b style="color:${c||"#fff"}">${v}</b></div>`;
 let h=crumbs([["Home","home"],["Save offline"]])+`<h2>Save offline</h2><p style="color:var(--muted)">Save the whole course on this device once, while connected. After that it opens and works with no internet, including quizzes and the exam.</p>`;
 h+=`<div class="card"><h3>Status on this device</h3>`+
  row("Connection",navigator.onLine?"online":"offline")+
  (sw?row("Course saved",OFF.ready?"yes — works offline":`not yet (${OFF.files}/${OFF.total} files)`,OFF.ready?"var(--green)":"var(--amber)"):row("Course saved","this copy runs from files on your computer — already offline","var(--green)"))+
  row("Installed as an app",standalone()?"yes":"no")+
  (sw?row("Storage protected",OFF.persist===true?"yes":OFF.persist===false?"best effort":"—"):"")+
  `<div class="btnRow">${sw?`<button class="btn" id="saveBtn">${OFF.ready?"↻ Save again (update)":"⇣ Save offline now"}</button>`:""}${installEvt&&!standalone()?`<button class="btn ghost" id="instBtn">＋ Install app</button>`:""}</div></div>`;
 h+=`<div class="card"><h3>Install on your phone or computer</h3><ul>
  <li><b>iPhone / iPad</b> (Safari): tap <b>Share</b> → <b>Add to Home Screen</b>.${isIOS()?" ← this device":""}</li>
  <li><b>Android</b> (Chrome): menu ⋮ → <b>Install app</b> (or Add to Home screen).</li>
  <li><b>Windows / Mac</b> (Chrome or Edge): click the install icon in the address bar, or menu → <b>Install ATR 72-600 STATION</b>.</li>
  <li>Then open the app once while online and wait for <b style="color:var(--green)">✓ Offline ready</b>.</li></ul></div>`;
 h+=foot();$("#main").innerHTML=h;
 const sb=$("#saveBtn");if(sb)sb.onclick=()=>saveOffline(sb);
 const ib=$("#instBtn");if(ib)ib.onclick=async()=>{installEvt.prompt();await installEvt.userChoice;installEvt=null;offlinePage()};
}
function offline(){
 window.addEventListener("online",paint);window.addEventListener("offline",paint);
 if("serviceWorker" in navigator&&location.protocol!=="file:"){
  navigator.serviceWorker.register("sw.js").then(reg=>{
   navigator.serviceWorker.ready.then(()=>setTimeout(checkCache,500));
   let reloaded=false,had=!!navigator.serviceWorker.controller;
   navigator.serviceWorker.addEventListener("controllerchange",()=>{if(had&&!reloaded){reloaded=true;location.reload()}else setTimeout(checkCache,500)});
   reg.update().catch(()=>{});
   reg.addEventListener("updatefound",()=>{const w=reg.installing;w&&w.addEventListener("statechange",()=>{
    if(w.state==="installed"&&navigator.serviceWorker.controller){const b=$("#offBadge");b.textContent="Update ↻";b.className="badge warn";b.onclick=e=>{e.preventDefault();w.postMessage({type:"skip"});setTimeout(()=>location.reload(),300)}}
    if(w.state==="activated")checkCache()})});
  }).catch(()=>paint());
 }else{OFF.ready=location.protocol==="file:";paint()}
}
})();
