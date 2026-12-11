/* Extra teaching schematics, drawn for this course from the FCOM, MEL, WBM and FCTM descriptions.
   Simplified on purpose: they show how things connect, not every valve or wire. */
(function(){
const {C,T,Ln,B,Dot,P,S,bars}=window.ATDGH;
const X={};const add=(n,d)=>(X[n]=X[n]||[]).push(d);
const lg=(items,y,x0)=>items.map(([c,t,d],i)=>{const x=(x0||14)+i*(372/items.length);return (d?`<line x1="${x}" y1="${y-4}" x2="${x+16}" y2="${y-4}" stroke="${c}" stroke-width="3" stroke-dasharray="${d}"/>`:`<rect x="${x}" y="${y-10}" width="14" height="12" rx="3" fill="${c}"/>`)+T(x+21,y,t,{a:"start",s:13})}).join("");
const arrowR=(x1,y,x2,c)=>Ln(x1,y,x2,y,c||C.m,2,0,1);

/* 1 · standards */
add(1,S(262,"Two aircraft standards",(()=>{let s="";
 s+=B(14,10,180,40,"Standard 3",C.b,{c:C.b})+B(206,10,180,40,"Standard 4",C.o,{c:C.o});
 [["PW127M","PW127XT-M"],["66 seats","72 seats"],["two outflow valves","IASC, one outflow valve"],["no VSD","vertical situation display"],["tailwind T/O 15 kt","20 kt option (AFM)"]].forEach(([l,r],i)=>{const y=60+i*38;
  s+=B(14,y,180,32,l,C.b,{b:0,s:13,k:1.2})+B(206,y,180,32,r,C.o,{b:0,s:13,k:1.2})});
 s+=T(200,256,"Same type rating · check the effectivity line",{s:13,c:C.m});return s})()));

/* 3 · bleed path, ΔP */
add(3,S(300,"From compressor to pack",(()=>{let s="";
 [[14,"Engine 1"],[214,"Engine 2"]].forEach(([x,e])=>{
  s+=B(x,10,172,36,e,C.o,{c:C.o});
  s+=B(x,64,80,38,["LP stage","normal"],C.g,{s:13})+B(x+92,64,80,38,["HP valve","low power"],C.a,{s:13});
  s+=Ln(x+40,104,x+40,128,C.m,2)+Ln(x+132,104,x+132,128,C.m,2)+Ln(x+40,128,x+132,128,C.m,2)+Ln(x+86,128,x+86,150,C.m,2,0,1);
  s+=B(x,154,172,38,"Bleed valve",C.b);
  s+=Ln(x+86,194,x+86,232,C.m,2,0,1)+B(x,236,172,36,x<100?"Left pack":"Right pack",C.b);});
 s+=Ln(186,173,214,173,C.r,3,"5 4")+T(200,214,"crossfeed",{s:13,c:C.r})+T(200,228,"shut in flight",{s:13,c:C.r});
 s+=T(200,292,"Bleed valve closes: fire handle · uptrim · prop brake (left)",{s:13,c:C.m});return s})()));
add(3,S(250,"Cabin differential pressure",(()=>{let s="";const x=v=>60+(v-100)/(260-100)*310,y=p=>210-p/7*190;
 [0,2,4,6].forEach(p=>{s+=Ln(60,y(p),380,y(p),C.p,1)+T(52,y(p)+5,p+" psi",{a:"end",s:13,c:C.m})});
 [100,150,200,250].forEach(f=>{s+=T(x(f),232,"FL"+f,{s:13,c:C.m})});
 s+=Ln(60,y(6.35),380,y(6.35),C.r,2,"6 4")+T(376,y(6.35)-6,"6.35 psi: relief",{a:"end",s:13,c:C.r,w:700});
 const pts=[[100,3.3],[150,5],[200,5.85],[250,6]];
 s+=P("M"+pts.map(([f,p])=>x(f)+" "+y(p)).join("L"),C.o,4);
 pts.slice(1).forEach(([f,p])=>{s+=Dot(x(f),y(p),C.o,6)+T(x(f),y(p)+22,p+" psi",{w:700,s:13})});
 s+=T(x(100)+6,y(3.3)+20,"normal schedule",{a:"start",s:13,c:C.m});return s})()));

/* 5 · DC network */
add(5,S(352,"The DC network, simplified",(()=>{let s="";
 s+=B(14,10,150,40,["DC GEN 1","engine 1"],C.b,{s:13})+B(236,10,150,40,["DC GEN 2","engine 2"],C.b,{s:13});
 s+=Ln(89,52,89,74,C.m,2,0,1)+Ln(311,52,311,74,C.m,2,0,1);
 s+=B(14,78,150,38,"DC BUS 1",C.b,{c:C.b})+B(236,78,150,38,"DC BUS 2",C.b,{c:C.b});
 s+=Ln(166,97,234,97,C.a,3,"5 4")+T(200,88,"BTC",{w:700,c:C.a,s:13})+T(200,136,"closes if one lost",{s:12,c:C.m});
 s+=Ln(89,118,89,146,C.m,2,0,1)+Ln(311,118,311,146,C.m,2,0,1);
 s+=B(14,150,150,44,["HOT EMER BAT bus","+ EMER BAT 17 Ah"],C.l,{s:13})+B(236,150,150,44,["HOT MAIN BAT bus","+ MAIN BAT 43 Ah"],C.l,{s:13});
 s+=Ln(89,196,89,222,C.m,2,0,1)+Ln(311,196,311,222,C.m,2,0,1);
 s+=B(14,226,150,44,["DC EMER","DC STBY"],C.g,{c:C.g})+B(236,226,150,44,["DC ESS","(INV 1 → AC STBY)"],C.g,{c:C.g,s:13});
 s+=B(150,288,100,36,"TRU",C.o,{d:"5 4",c:C.o})+Ln(150,306,90,272,C.o,2,"5 4",1)+Ln(250,306,310,272,C.o,2,"5 4",1);
 s+=T(200,344,"TRU: from ACW BUS 2 when both DC GEN are lost",{s:13,c:C.m});return s})()));

/* 6 · fire */
add(6,S(232,"When is it a fire?",(()=>{let s="";
 s+=B(14,20,110,40,"Loop A",C.r)+B(14,92,110,40,"Loop B",C.r);
 s+=Ln(126,40,176,74,C.m,2)+Ln(126,112,176,82,C.m,2);
 s+=`<circle cx="196" cy="78" r="22" fill="${C.p}" stroke="${C.a}" stroke-width="2"/>`+T(196,83,"AND",{w:700,c:C.a,s:13});
 s+=arrowR(220,78,262)+B(266,56,120,44,"ENG FIRE",C.r,{c:C.r});
 s+=B(14,160,372,56,["One loop switched OFF → the other alone gives the warning","Loop changes resistance only → FAULT, not fire"],C.l,{b:0,s:13});return s})()));
add(6,S(300,"Pulling the fire handle",(()=>{let s="";const cx=200,cy=150;
 s+=`<rect x="${cx-58}" y="${cy-24}" width="116" height="48" rx="10" fill="#3a1313" stroke="${C.r}" stroke-width="2.5"/>`+T(cx,cy-2,"FIRE",{w:700,c:C.r,s:15})+T(cx,cy+16,"HANDLE",{w:700,c:C.r,s:13});
 const it=[["Propeller","feathers",-90],["Fuel LP valve","closes",-30],["Bleed + HP","valves close",30],["De-icing","valves close",90],["DC + ACW","generators off",150],["Squibs","armed",210]];
 it.forEach(([a,b,ang])=>{const r=ang*Math.PI/180,x=cx+Math.cos(r)*128,y=cy+Math.sin(r)*104;
  s+=Ln(cx+Math.cos(r)*62,cy+Math.sin(r)*30,x-Math.cos(r)*40,y-Math.sin(r)*18,C.m,2,0,1)+B(x-62,y-22,124,44,[a,b],C.o,{s:13})});
 return s})()));

/* 7 · surfaces, TLU */
add(7,S(282,"What moves each surface",(()=>{let s="";
 s+=P("M196 18L204 18L210 226L190 226Z",C.m,2,C.p)+P("M200 92L18 130L18 150L200 132L382 150L382 130Z",C.m,2,C.p)+P("M200 214L136 234L136 244L264 244L264 234Z",C.m,2,C.p);
 s+=`<rect x="26" y="136" width="62" height="10" fill="${C.g}"/><rect x="312" y="136" width="62" height="10" fill="${C.g}"/>`;
 s+=`<rect x="96" y="128" width="40" height="9" fill="${C.b}"/><rect x="264" y="128" width="40" height="9" fill="${C.b}"/>`;
 s+=`<rect x="140" y="128" width="54" height="10" fill="${C.b}" opacity=".55"/><rect x="206" y="128" width="54" height="10" fill="${C.b}" opacity=".55"/>`;
 s+=`<rect x="142" y="240" width="54" height="6" fill="${C.g}"/><rect x="204" y="240" width="54" height="6" fill="${C.g}"/><rect x="197" y="196" width="6" height="30" fill="${C.g}"/>`;
 s+=T(57,170,"aileron",{s:13,c:C.g})+T(116,170,"spoiler",{s:13,c:C.b})+T(167,170,"flaps",{s:13,c:C.b})+T(200,272,"elevators",{s:13,c:C.g})+T(212,192,"rudder",{s:13,c:C.g,a:"start"});
 s+=lg([[C.g,"Cables (pilot muscle)"],[C.b,"Blue hydraulics"]],30,14);return s})()));
add(7,S(236,"TLU switching",(()=>{let s="";const x=v=>40+(v-150)/(220-150)*330;
 s+=Ln(30,176,380,176,C.l,3);[160,170,180,185,190,200,210].forEach(v=>{s+=Ln(x(v),172,x(v),180,C.m,2)+T(x(v),198,v,{s:13,c:v===180||v===185?C.t:C.m,w:v===180||v===185?700:400})});
 s+=T(200,224,"indicated airspeed (kt)",{s:13,c:C.m});
 s+=P(`M${x(150)} 140H${x(185)}V80H${x(220)}`,C.o,3);
 s+=P(`M${x(220)} 90H${x(180)}V150H${x(150)}`,C.b,3,"none",'stroke-dasharray="6 4"');
 s+=T(x(150)+2,128,"LOW SPEED",{a:"start",s:13,w:700});
 s+=T(x(220)-2,70,"HIGH SPEED: limited",{a:"end",s:13,w:700});
 s+=T(x(185)+8,124,"up at 185 kt",{a:"start",s:13,c:C.o,w:700});
 s+=T(x(180)-8,104,"down at 180 kt",{a:"end",s:13,c:C.b,w:700});
 s+=T(200,28,"solid: speeding up · dashed: slowing down",{s:13,c:C.m});return s})()));

/* 8 · fuel feed */
add(8,S(300,"How fuel reaches the engine",(()=>{let s="";
 s+=`<rect x="14" y="10" width="372" height="120" rx="12" fill="none" stroke="${C.l}" stroke-width="2"/>`+T(24,30,"Wing tank · 2,500 kg",{a:"start",s:13,c:C.m});
 s+=B(120,42,160,76,["Feeder 200 l","always full"],C.b,{c:C.b});
 s+=B(24,56,86,48,["Jet pump","normal"],C.g,{s:13})+B(290,56,86,48,["Electric","start/backup"],C.a,{s:13});
 s+=Ln(200,120,200,156,C.m,2,0,1)+B(110,160,180,40,["LP valve"],C.r,{s:13})+T(298,184,"← fire handle",{a:"start",s:13,c:C.r});
 s+=Ln(200,202,200,228,C.m,2,0,1)+B(110,232,180,40,"Engine (HMU)",C.o,{c:C.o});
 s+=P("M110 252H62V112",C.g,2,"none",'stroke-dasharray="5 4"')+Ln(62,116,62,108,C.g,2,0,1)+T(16,206,"motive",{s:12,c:C.g,a:"start"})+T(16,220,"flow",{s:12,c:C.g,a:"start"});
 s+=Ln(200,140,386,140,C.a,3,"5 4")+T(386,158,"crossfeed to other side",{a:"end",s:13,c:C.a});
 s+=T(200,294,"Electric pump on by itself: jet < 5 psi or tank low",{s:13,c:C.m});return s})()));

/* 9 · hydraulic power */
add(9,S(300,"Hydraulic power at a glance",(()=>{let s="";
 s+=`<rect x="130" y="12" width="140" height="96" rx="8" fill="${C.p}" stroke="${C.m}" stroke-width="2"/>`+Ln(200,12,200,108,C.m,2);
 s+=`<rect x="133" y="40" width="64" height="66" fill="${C.b}" opacity=".45"/><rect x="203" y="40" width="64" height="66" fill="${C.g}" opacity=".45"/>`;
 s+=Ln(126,86,274,86,C.r,2,"5 4")+T(282,90,"LO LVL 2.5 l",{a:"start",s:13,c:C.r})+T(165,34,"blue 4 l",{s:13})+T(235,34,"green 4 l",{s:13})+T(122,64,"one tank",{a:"end",s:13,c:C.m});
 s+=B(14,140,120,46,["Blue pump","ACW 1"],C.b,{c:C.b,s:13})+B(14,196,120,46,["AUX pump","DC, automatic"],C.b,{s:13})+B(266,140,120,46,["Green pump","ACW 2"],C.g,{c:C.g,s:13});
 s+=Ln(134,163,266,163,C.a,3,"5 4")+T(200,154,"crossfeed",{s:13,c:C.a})+T(200,182,"shuts on LO LVL",{s:12,c:C.m});
 s+=B(14,256,170,36,"3,000 psi · LO PR < 1,500",C.l,{b:0,s:13})+B(216,256,170,36,"Each pump needs ACW",C.a,{b:0,s:13});return s})()));

/* 10 · protection map, cycle */
add(10,S(270,"Boots or heat?",(()=>{let s="";
 s+=P("M196 18L204 18L210 214L190 214Z",C.m,2,C.p)+P("M200 92L18 128L18 146L200 130L382 146L382 128Z",C.m,2,C.p)+P("M200 200L136 222L136 232L264 232L264 222Z",C.m,2,C.p);
 s+=P("M24 128L200 94L376 128",C.b,6)+P("M140 222L200 202L260 222",C.b,6);
 [[110,100],[290,100]].forEach(([x,y])=>{s+=`<rect x="${x-14}" y="${y-20}" width="28" height="30" rx="6" fill="${C.p}" stroke="${C.b}" stroke-width="5"/>`+Ln(x-34,y-24,x+34,y-24,C.o,5)});
 s+=`<rect x="186" y="18" width="28" height="12" rx="4" fill="${C.o}"/>`+Dot(178,46,C.o,5)+Dot(222,46,C.o,5);
 s+=T(14,176,"Boots (bleed air):",{a:"start",w:700,c:C.b,s:13})+T(14,194,"wings, tail, intakes",{a:"start",s:13});
 s+=T(386,176,"Electric heat:",{a:"end",w:700,c:C.o,s:13})+T(386,194,"propellers, windows, probes",{a:"end",s:13})+T(386,210,"and control horns",{a:"end",s:13});
 s+=T(200,262,"propeller line = blades · dots = probes",{s:13,c:C.m});return s})()));
add(10,S(196,"Boot cycle timing",(()=>{let s="";const x=t=>30+t*1.85;
 for(let i=0;i<8;i++)s+=`<rect x="${x(i*5)}" y="40" width="${5*1.85-2}" height="34" rx="3" fill="${[C.o,C.o,C.b,C.b,C.b,C.b,C.g,C.g][i]}"/>`;
 s+=T(30,28,"≈ 40 s: boots inflate in turn",{s:13,a:"start"})+Ln(x(40),57,x(60),57,C.l,2,"4 4")+Ln(x(60),57,x(180),57,C.l,2,"2 6");
 s+=Dot(x(60),57,C.a,7)+Dot(x(180),57,C.b,7);
 s+=T(x(60),100,"60 s",{w:700,c:C.a})+T(x(60),118,"SAT above −20 °C",{s:13})+T(x(180)-6,100,"180 s",{w:700,c:C.b,a:"end"})+T(x(180)-6,118,"colder",{s:13,a:"end"});
 s+=lg([[C.o,"intakes"],[C.b,"wings"],[C.g,"tail"]],158,40)+T(200,186,"order shown for illustration",{s:12,c:C.m});return s})()));

/* 11 · brakes and steering */
add(11,S(300,"Brakes and steering",(()=>{let s="";
 s+=B(14,12,116,42,"Pedals",C.l)+arrowR(132,33,156)+B(158,12,104,42,"Green",C.g,{c:C.g})+arrowR(264,33,282)+B(284,12,102,42,"Antiskid",C.g,{s:13});
 s+=B(14,72,116,42,["Brake","handle"],C.l,{s:13})+arrowR(132,93,156)+B(158,72,104,42,["Blue","accumulator"],C.b,{c:C.b,s:13});
 s+=P("M335 56V150M262 93H335",C.m,2)+Ln(335,150,335,166,C.m,2,0,1);
 s+=B(270,170,116,42,["4 main","wheel brakes"],C.o,{s:13});
 s+=B(14,140,116,42,"Tiller",C.l)+arrowR(132,161,156)+B(158,140,104,42,"Blue",C.b,{c:C.b})+Ln(210,184,210,224,C.m,2,0,1);
 s+=B(130,228,160,42,["Nosewheel","±60° · tow ±91°"],C.o,{s:13});
 s+=T(200,292,"Blue lost: no steering, use differential braking",{s:13,c:C.m});return s})()));

/* 14 · engine, pitch range */
add(14,S(262,"Inside the PW127, simplified",(()=>{let s="";
 const st=[["LP comp",C.b],["HP comp",C.b],["Burner",C.r],["HP turb",C.o],["LP turb",C.o],["Free turb",C.g]];
 st.forEach(([t,c],i)=>{s+=B(14+i*62,78,58,54,t.split(" "),c,{s:12.5})});
 s+=Ln(14,150,302,150,C.b,3)+T(150,168,"core: gas generator (NH)",{s:13,c:C.b});
 s+=P("M372 132V200H100",C.g,3)+Ln(100,200,100,218,C.g,3,0,1)+B(40,222,120,34,"Reduction gearbox",C.g,{s:12.5,b:0});
 s+=Ln(40,239,22,239,C.g,3)+P("M14 206L22 239L14 272",C.o,5)+T(236,190,"propeller shaft (NP)",{s:13,c:C.g});
 s+=B(14,10,116,48,["EEC","torque"],C.a,{s:13})+B(142,10,116,48,["HMU","meters fuel"],C.a,{s:13})+B(270,10,116,48,["PEC","propeller pitch"],C.a,{s:13});return s})()));
add(14,S(186,"Propeller blade angle range",(()=>{let s="";const x=a=>40+(a+14)/(78.5+14)*320;
 s+=`<rect x="${x(-14)}" y="60" width="${x(0)-x(-14)}" height="26" rx="4" fill="${C.r}" opacity=".8"/><rect x="${x(0)}" y="60" width="${x(60)-x(0)}" height="26" fill="${C.b}" opacity=".7"/><rect x="${x(60)}" y="60" width="${x(78.5)-x(60)}" height="26" rx="4" fill="${C.a}" opacity=".85"/>`;
 [[-14,"−14°"],[0,"0°"],[78.5,"78.5°"]].forEach(([a,t])=>{s+=Ln(x(a),52,x(a),94,C.t,2)+T(x(a),110,t,{w:700,s:13})});
 s+=T(x(-7),44,"reverse",{s:13,c:C.r})+T(x(30),44,"normal operating range",{s:13,c:C.b})+T(x(70),44,"feather",{s:13,c:C.a});
 s+=T(200,146,"PEC: two channels; it swaps to the backup by itself",{s:13,c:C.m})+T(200,168,"Two LO PITCH lights needed for reverse",{s:13,c:C.m});return s})()));

/* 20 · MEL */
add(20,S(318,"Can we go? The MEL path",(()=>{let s="";
 s+=B(110,8,180,36,"Defect found",C.a)+Ln(200,46,200,62,C.m,2,0,1)+B(110,66,180,36,"Tech log entry",C.l)+Ln(200,104,200,120,C.m,2,0,1);
 s+=B(110,124,180,40,"Item in the MEL?",C.o)+Ln(110,144,82,144,C.m,2,0,1)+T(98,136,"no",{s:13,c:C.r})+B(14,126,66,36,"NO GO",C.r,{c:C.r,s:13});
 s+=Ln(200,166,200,182,C.m,2,0,1)+T(212,178,"yes",{s:13,c:C.g,a:"start"});
 s+=B(110,186,180,40,["All conditions met?"],C.o)+Ln(290,206,318,206,C.m,2,0,1)+T(304,198,"no",{s:13,c:C.r})+B(320,188,66,36,"NO GO",C.r,{c:C.r,s:13});
 s+=Ln(200,228,200,244,C.m,2,0,1)+B(60,248,280,40,["(M) done · placard · (O) briefed"],C.b,{s:13});
 s+=Ln(200,290,200,302,C.m,2)+T(200,314,"GO, within the time limit · captain decides",{w:700,c:C.g,s:13});return s})()));
add(20,S(262,"Reading an MEL item (made-up example)",(()=>{let s="";
 s+=`<rect x="14" y="10" width="372" height="150" rx="10" fill="${C.p}" stroke="${C.l}" stroke-width="2"/>`;
 s+=T(28,36,"00-00-01  Example light",{a:"start",w:700,s:14});
 const cols=[["RI","C"],["NI","2"],["NR","1"],["Plac.","YES"],["O","YES"],["M","NO"]];
 cols.forEach(([h,v],i)=>{const x=40+i*58;s+=T(x,64,h,{s:13,c:C.m})+T(x,88,v,{w:700,s:14,c:i?C.t:C.o})});
 s+=T(28,120,"One may be inoperative provided that",{a:"start",s:13})+T(28,140,"(a) ... and (b) ... and (c) ...",{a:"start",s:13,c:C.a});
 s+=T(40,180,"RI C = fix within 10 days",{a:"start",s:13,c:C.o})+T(40,200,"2 installed, 1 needed",{a:"start",s:13})+T(40,220,"crew procedure applies (O)",{a:"start",s:13})+T(40,240,"every condition, a, b and c, must be true",{a:"start",s:13,c:C.a});
 return s})()));

/* 21 · weight and balance */
add(21,S(290,"The weight chain",(()=>{let s="";
 const r=[["OEW","aircraft + crew + kit",13.5,C.l],["+ payload","= ZFW ≤ 21,000",19.5,C.b],["+ fuel","= TOW ≤ 23,000",22.6,C.o],["− trip fuel","= LW ≤ 22,350",21.2,C.g]];
 const x=w=>100+(w/23.6)*280;
 r.forEach(([a,b,w,c],i)=>{const y=12+i*58;s+=T(92,y+18,a,{a:"end",w:700,s:13})+`<rect x="100" y="${y}" width="${x(w)-100}" height="26" rx="4" fill="${c}" opacity=".85"/>`+T(104,y+44,b,{a:"start",s:13})});
 s+=Ln(x(21),8,x(21),246,C.b,1.5,"4 4")+Ln(x(23),8,x(23),246,C.r,1.5,"4 4");
 s+=T(200,282,"bar lengths: an example flight, in tonnes",{s:13,c:C.m});return s})()));
add(21,S(240,"Where the loads sit (arm from the datum, m)",(()=>{let s="";const x=m=>18+m/27.5*364;
 s+=P(`M${x(2.4)} 110Q${x(2.4)} 84 ${x(5)} 80H${x(24)}L${x(27.2)} 60V90L${x(24)} 120H${x(4.6)}Q${x(2.4)} 120 ${x(2.4)} 110Z`,C.m,2,C.p);
 s+=`<rect x="${x(6.3)}" y="96" width="${x(6.8)-x(6.3)+6}" height="20" fill="${C.a}"/><rect x="${x(23.1)}" y="96" width="${x(24.4)-x(23.1)}" height="20" fill="${C.a}"/>`;
 s+=`<rect x="${x(8.5)}" y="86" width="${x(21.1)-x(8.5)}" height="10" fill="${C.b}" opacity=".7"/>`;
 s+=`<rect x="${x(13.604)}" y="70" width="${x(15.907)-x(13.604)}" height="6" fill="${C.g}"/>`+Dot(x(14.43),104,C.o,6)+Ln(x(14.848),62,x(14.848),136,C.r,2,"4 3");
 s+=Ln(x(0),150,x(27.5),150,C.l,2);[0,5,10,15,20,25].forEach(m=>{s+=Ln(x(m),146,x(m),154,C.m,2)+T(x(m),170,m,{s:13,c:C.m})});
 s+=T(x(0),52,"datum: 2.36 m ahead of nose",{a:"start",s:12,c:C.m});
 s+=lg([[C.a,"cargo"],[C.b,"seats"],[C.g,"MAC"],[C.o,"fuel"]],202,14)+T(200,230,"red line: tip-up point, 54 % MAC (14.85 m)",{s:13,c:C.r});return s})()));
add(21,S(226,"Why the tail prop",(()=>{let s="";
 s+=Ln(14,150,386,150,C.l,3);
 s+=P("M40 120Q40 96 70 94H300L370 70V104L300 128H70Q40 128 40 120Z",C.m,2,C.p);
 s+=`<rect x="84" y="128" width="8" height="18" fill="${C.m}"/><circle cx="88" cy="146" r="5" fill="${C.m}"/><rect x="218" y="128" width="10" height="16" fill="${C.m}"/><circle cx="223" cy="145" r="6" fill="${C.m}"/>`;
 s+=P("M223 160L211 176H235Z",C.r,2,C.r)+T(223,194,"main wheels = pivot",{s:13,c:C.r});
 s+=Ln(330,124,330,148,C.g,5)+T(330,176,"tail prop",{s:13,c:C.g,w:700});
 s+=Ln(150,52,150,88,C.b,3,0,1)+T(150,44,"weight ahead",{s:13,c:C.b})+Ln(290,52,290,88,C.a,3,0,1)+T(290,44,"weight behind",{s:13,c:C.a});
 s+=T(200,216,"CG behind the main wheels (54 % MAC) → the tail sits down",{s:13,c:C.m});return s})()));

/* 22 · technique */
add(22,S(232,"Approach speed",(()=>{let s="";
 s+=B(14,10,150,48,["VmHB","from the FMS"],C.b,{s:13})+T(182,40,"+",{w:700,s:22})+B(200,10,186,48,["wind factor","max 15 kt"],C.o,{s:13});
 s+=Ln(293,60,240,92,C.m,2,0,1)+Ln(293,60,346,92,C.m,2,0,1)+T(166,124,"the higher of →",{s:13,c:C.m,a:"end"});
 s+=B(176,96,120,48,["⅓ of the","headwind"],C.a,{s:13})+B(306,96,80,48,["full","gust"],C.a,{s:13});
 s+=B(14,166,372,54,["18 kt gusting 30 → gust part = 12 kt","No extra for crosswind"],C.l,{b:0,s:13});return s})()));
add(22,S(318,"From 13 NM to the runway",(()=>{let s=P("M14 30L380 180",C.o,4)+Ln(14,188,386,188,C.l,3);const y=x=>30+(x-14)*150/366;
 const pts=[[70,"13 NM: PLs to FI, start slowing down",C.b],[150,"8 NM key point: 170 kt, flaps 0 → flaps 15",C.a],[215,"VLO − 5 kt: gear down",C.o],[275,"VFE − 5 kt: flaps 30",C.o],[340,"1,000 ft: stable, or go around",C.g]];
 pts.forEach(([x,t,c],i)=>{const yy=y(x);s+=Ln(x,yy,x,188,c,1.2,"3 4")+`<circle cx="${x}" cy="${yy}" r="11" fill="${c}"/>`+T(x,yy+5,i+1,{w:700,s:13,c:"#0d1117"})+T(20,212+i*21,(i+1)+"  "+t,{a:"start",s:13})});
 return s})()));
add(22,S(250,"Crab, then decrab in the flare",(()=>{let s="";
 s+=`<rect x="170" y="30" width="60" height="210" fill="${C.p}" stroke="${C.l}"/>`+Ln(200,40,200,232,C.m,2,"10 10");
 const ac=(x,y,rot,c)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 -20L4 -4L22 4V9L4 5L3 16L9 20V23L0 21L-9 23V20L-3 16L-4 5L-22 9V4L-4 -4Z" fill="${c}"/></g>`;
 s+=ac(200,58,-14,C.b)+T(236,52,"final: crabbed",{a:"start",s:13,c:C.b})+T(236,68,"into wind, wings level",{a:"start",s:12.5,c:C.m});
 s+=ac(200,140,-10,C.a)+T(236,138,"flare: rudder",{a:"start",s:13,c:C.a})+T(236,154,"aligns the nose",{a:"start",s:12.5,c:C.m});
 s+=ac(200,212,0,C.g)+T(236,210,"touchdown: aligned",{a:"start",s:13,c:C.g})+T(236,226,"wheel into wind",{a:"start",s:12.5,c:C.m});
 s+=Ln(70,80,150,80,C.t,3,0,1)+T(110,70,"wind",{s:13});return s})()));

window.ATDG2=X;
})();
