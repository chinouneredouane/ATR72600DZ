/* FCTM guide: summary of the ATR 72-600 Flight Crew Training Manual (September 2025, standards 3 and 4), in our own words.
   g = group, r = FCTM section, c = related course chapter, d = schematic ("f:key" new, "x:n.i" from diagrams2). */
AT.fctm([
/* ---------- Crew and method ---------- */
{id:"rules",g:"Crew and method",t:"Golden rules and monitoring",r:"§16",c:15,b:[
"Fly, navigate, communicate, in that order. Never let anything pull you away from your role as PF or PM.",
"The PM <b>actively monitors</b> the flight parameters and calls any large deviation. Both pilots keep the same picture and clear up any doubt together.",
"Choose the level of automation that fits the situation, manual flight included. Know what that level will do, and check the aircraft does it.",
"When things go wrong, the PF can change the level of automation, and the PM monitors harder and helps."]},
{id:"tasks",g:"Crew and method",t:"Task sharing and controls",r:"§5–6",c:15,d:"f:tasks",b:[
"The captain always has the final decision.",
"The PF flies the path, sets the configuration and starts procedures. The PM monitors, talks on the radio and reads the checklists.",
"During an emergency or abnormal checklist, the <b>PF takes the radio</b> so that the PM can work the checklist.",
"Below 70 kt on the ground, CM1 is always PF. The pilot who is PF when a failure happens <b>stays PF</b> to the end of the procedure; he proposes a decision and the captain confirms it.",
"Handing over: \"YOU HAVE CONTROLS\" → \"I HAVE CONTROLS\". Let go only when the other pilot holds the controls, then move the AFCS coupling to the new PF and check the FMA."]},
{id:"sterile",g:"Crew and method",t:"Sterile cockpit, headsets, cabin",r:"§7",c:15,b:[
"From the ground to FL100: no paperwork, no chatting, only useful calls. A short FMS change is fine for the PF if the autopilot is on.",
"Both pilots keep a lookout outside and listen to ATC and TCAS inside.",
"Headset with boom microphone: on the ground with engines running and for the departure clearance; in flight below transition altitude or 10,000 ft, whichever is higher.",
"Seat belts always fastened at your seat; full harness for take-off and landing.",
"Tell the cabin crew at take-off, turbulence, descent, before landing, and for any technical problem that affects them."]},
{id:"cross",g:"Crew and method",t:"Cross-checks and callouts",r:"§8, §17.2",c:4,b:[
"Every action that changes the path, the FMA, the speed or a system is <b>called aloud</b> and checked by the other pilot.",
"Call the parameter first and the value second: \"heading 120\", \"speed 170 magenta\".",
"Call a setting once it is set, not while the knob is still turning.",
"Lateral mode first, vertical second; active modes first, armed modes second (\"LNAV green, VNAV ALT blue\").",
"The pilot who presses the button calls it; the other reads his own FMA and says \"check\". Captures (ALT*, LOC*, GS*) are called by the PF.",
"If the PM was busy, tell him every change he missed as soon as he is back."]},
{id:"dark",g:"Crew and method",t:"Dark cockpit and light colours",r:"§12",c:5,d:"f:lights",b:[
"In normal operation the overhead is dark: <b>no light = normal</b>.",
"Amber = caution. Red = emergency. White = a system switched off.",
"Blue = something the crew switched on for a while. Green = a backup the system switched on by itself.",
"The aim of the cockpit preparation is simple: put out every white light."]},
{id:"checklists",g:"Crew and method",t:"How checklists are used",r:"§13–14",c:15,d:"f:hier",b:[
"A procedure (flow, from memory) always comes before its checklist.",
"Normal checklists are <b>challenge and response</b>: the PM reads, the PF answers from what he sees, not from the screen. No correct answer → read the item again.",
"Interrupted checklist: start again one item before where you stopped.",
"On the ground CM1 calls for checklists; in flight the PF does.",
"If you have to choose without the alert system: <b>Emergency, then Normal, then Abnormal</b>."]},
{id:"memo",g:"Crew and method",t:"Memory items and preconditions",r:"§10–11",c:18,b:[
"Memory items are a flow known by heart. Once the aircraft is under control, the PF calls \"... MEMO ITEMS\".",
"Both pilots act and cross-check from memory, then the PF calls for the checklist and the boxed items are read back.",
"In the QRH and on the EWD, a <b>black square</b> is a condition (\"yes or no?\"), and a <b>black dot</b> tells you <i>when</i> to do the next actions.",
"The AFM is the certified manual and has the last word. The QRH is the in-flight tool; the FCOM explains, and can be read once the workload allows."]},
{id:"failure",g:"Crew and method",t:"Handling a failure",r:"§15",c:15,d:"f:failure",b:[
"<b>Never rush.</b> At take-off and go-around, only memory items until acceleration altitude.",
"PM: cancels the master light, reads the alert: \"MASTER CAUTION, ... ON FWS\". Then looks at the system page and the local light: \"... FAULT\".",
"PF: \"CHECK\", then when able, \"SYSTEM CHECK\". The PM checks the system page, breakers and reset rules, then: \"SYSTEM CHECKED, ... CONFIRMED\".",
"Abnormal checklists are <b>read and do</b>: the PM reads the line, points at the switch, waits for the PF's \"CONFIRMED\", acts, and calls the new state.",
"Exception: stopped on the ground with the parking brake set, CM1 does the actions alone, then calls the checklist.",
"Then assess, decide (T-FORDEC) and inform: ATC, company, cabin crew, passengers."]},
{id:"radio",g:"Crew and method",t:"MAYDAY and PAN PAN",r:"§4.3",c:18,b:[
"Emergency: \"MAYDAY\" three times. Urgency: \"PAN PAN\" three times.",
"Then the station, your callsign, aircraft type, the problem and your intentions. Squawk 7700 for a MAYDAY.",
"After that your callsign becomes \"... MAYDAY\" or \"... PAN PAN\"."]},
/* ---------- Policies ---------- */
{id:"afcs",g:"Policies",t:"Autopilot and FMS use",r:"§17",c:4,b:[
"The autopilot is there to free capacity and to fly precisely. When it is not needed, <b>flying by hand is encouraged</b>, with or without the flight director.",
"If you fly without the FD bars' guidance, remove them (FD standby) rather than ignore them.",
"Short-term changes (ATC heading, altitude, speed) go on the FGCP; long-term ones (route, next phase speeds) go in the FMS.",
"AP on: the PF sets the AFCS. AP off: the PF orders and the PM sets. After a go-around, the PM may set the modes once the gear is up.",
"No FMS EXEC without a cross-check. A mode change is boxed in green for 7 s; a triple click means a mode reversion: read the FMA at once."]},
{id:"config",g:"Policies",t:"Flaps and gear",r:"§18–19",c:7,b:[
"Flaps and gear are always <b>ordered by the PF and moved by the PM</b>.",
"The PM checks the speed before each change, moves the lever, and calls the new configuration only when the indicator confirms it.",
"When the target speed is set by hand, select the new speed only once the new configuration is reached."]},
{id:"alti",g:"Policies",t:"Altimeters and minima",r:"§20",c:12,b:[
"Both altimeters always show the same setting. Any change uses a call and a cross-check, and the captain also checks the standby.",
"Passing the transition level the PM calls \"PASSING ... FT, NOW\"; a difference of more than 50 ft means a wrong setting somewhere.",
"The PF sets DH or MDA. The FCTM flies 2D approaches as a continuous descent (CDFA) and adds 30 ft to the MDA. Follow your company rule."]},
{id:"bugs",g:"Policies",t:"Speed and torque bugs",r:"§21–22",c:19,b:[
"Speed bugs change with phase, configuration and icing. VMIN OPS is the lowest speed for the phase.",
"In icing the white VmLB0 bug is not shown. In a go-around, flaps 30 can be retracted at VmLB15, lower than VmHB15.",
"The FMS manages the target speed in AUTO; select MAN when needed. TGT IAS is on the VNAV page.",
"Torque bugs (take-off, reserve, cruise, go-around) come from the same tables as the QRH Ops Data."]},
{id:"torque",g:"Policies",t:"Torque and pitch presets",r:"§22.4",c:17,d:"f:torque",b:[
"With NP 82 %, these presets put you close to the right path straight away; then fine-tune.",
"Level, 170 kt, clean: about <b>45 % torque, +3°</b> (one engine: 75 %).",
"Level, 140 kt, flaps 15, gear down: about <b>45 %, +1°</b> (one engine: 75 %).",
"3° approach at VAPP, flaps 30: about <b>25 %, 0°</b> (one engine: 50 %, −1°).",
"Corrections: ±5 % torque ≈ ±1° of slope, or ±10 kt of wind. NP changes the torque for the same lever angle."]},
{id:"fms",g:"Policies",t:"FMS set-up order",r:"§23",c:16,b:[
"The PF programs the FMS during the final cockpit preparation, in this order:",
"1 WEIGHT (ZFW, fuel, reserve) · 2 PERF INIT (cruise level, alternate) · 3 FPLN INIT (route and a secondary plan) · 4 PROG (check total distance and fuel) · 5 PERF CRZ and APPROACH (winds) · 6 VNAV 2/2 (departure SAT and QNH).",
"Check the destination elevation for the pressurization."]},
{id:"brief",g:"Policies",t:"Briefings",r:"§24",c:15,b:[
"Everything is set <b>before</b> the briefing. Start with threats and how you will handle them.",
"Departure: runway and holding point, limitation, bleeds and power setting, weather threats, then the PF reads the SID from the FMS while the PM checks the chart; engine-out path from the performance software.",
"Clearance: same SID? altitude set and cross-checked? squawk set? \"NO CHANGE\", or change the FMS and brief again.",
"Take-off: runway, weight, V1, and what you will do if something fails before or after V1.",
"Arrival: weather and icing, aircraft status and MEL, NOTAMs, landing weight and limits, STAR, approach, stabilization point and missed approach.",
"Holding fuel = estimated fuel on board − reserve. Count about 600 kg/h."]},
{id:"stable",g:"Policies",t:"Stabilized approach",r:"§25",c:15,d:"m:15",b:[
"Half of public transport accidents happen in approach and landing, often after an unstable approach.",
"Stable means: on the path, landing configuration, power and speed right for the conditions, briefing and checklists done, trimmed if the AP is off.",
"Allowed: 1 dot lateral; 1 dot or ±100 ft vertical on 2D approaches; +50/−0 ft at DA or MDA.",
"Corrections stay small: ±300 ft/min from the target rate, bank 15° at most, pitch ±2° on the glide.",
"Whoever sees a deviation calls it; the PF answers \"CORRECTING\".",
"The FCTM sets the gate at 1,000 ft in IMC and 500 ft in VMC. <b>Your company SOP is stricter</b> (1,000 ft for every approach, 500 ft for a visual circuit, 400 ft for circling) and is the one you fly."]},
{id:"nav",g:"Policies",t:"Navigation and display policy",r:"§26–28",c:12,b:[
"Use the FMS and automation fully, but keep your hand-flying skills when the weather allows.",
"Set navaids by hand only to fly a navaid approach. With an FMS frequency shown on the arrival page, display the bearing.",
"As long as ANP stays below RNP, no action. UNABLE RNP: tell ATC and use the checklist; on an LNAV approach, go around.",
"VNAV only works with LNAV. Before leaving LNAV for a heading, choose another vertical mode first (IAS in climb, VS in descent).",
"Displays: PFDs on DU 1 and 5, EWD on DU 3. System page on the ground, navigation display from take-off to landing; system page again after landing for the hydraulics."]},
/* ---------- Flight phases ---------- */
{id:"prep",g:"Flight phases",t:"Preparation and hotel mode",r:"§31–38, §54",c:16,b:[
"Initial cockpit preparation, external inspection, cockpit preparation, then final preparation with the FMS: each step ends with its own check.",
"In the 2025 FCTM the external inspection is done by the PM. <b>Your company SOP gives it to the captain</b>: follow the SOP.",
"Hotel mode without ground power: engine 2 is started with the crew in the cockpit, then one pilot prepares the cockpit while the other inspects. While hotel mode runs, one pilot stays in the cockpit.",
"A tailwind above 10 kt in hotel mode can trigger NAC OVHT and even ENG FIRE. Point the aircraft into wind if you can.",
"Take-off data: if icing is expected below 1,500 ft or within 10 minutes, use icing speeds and anti-icing for take-off. Confirm the data, then check the torque and trim marks on the EWD."]},
{id:"taxi",g:"Flight phases",t:"Push-back, taxi and noise",r:"§41, §55–56",c:11,b:[
"Push-back with a tug: steering off, parking brake released, feet off the brakes (braking can sit the aircraft on its tail). Steering on only after the tow bar is off.",
"With more than 10 kt of tailwind, do not push back in hotel mode: push with propellers running and unfeathered.",
"Brake check on taxi: braking exists and is symmetrical; check the emergency brake too (it is weaker than the pedals).",
"Taxi speed with the power levers at ground idle or below. No full reverse while taxiing.",
"Noise procedures: NADP 1 keeps V2 + 5 kt to 3,000 ft; NADP 2 cleans up from 1,500 ft and climbs at VMIN OPS to 3,000 ft."]},
{id:"to",g:"Flight phases",t:"Take-off",r:"§43",c:16,d:"f:to",b:[
"Cleared: read the FMA (\"FMA CHECK\"). CM2 holds the wheel into wind; CM1 steers.",
"Levers to the notch: \"POWER LEVERS SET\". ATPCS ARM light steady: \"ARMED\". <b>No ARM light: reject.</b>",
"Check NP 100 %, ITT in limits and torque at the expected value: \"POWER SET\".",
"\"70 KTS\" → the captain cross-checks his speed, leaves the tiller and holds the wheel: \"I HAVE CONTROL\" (or hands over to the FO if FO is PF).",
"V1 → hands off the levers. VR → rotate smoothly to about <b>9°</b> and follow the FD.",
"Positive climb → gear up, yaw damper, lights off.",
"After a rejected take-off: full check of the aircraft, stay stopped about <b>10 minutes</b> watching for WHEELS BRK HOT, and if it comes on, back to the gate. A new attempt restarts from the before taxi checklist."]},
{id:"climb",g:"Flight phases",t:"Climb, and watching for ice",r:"§44–45, §62.3",c:10,d:"f:climb",b:[
"Acceleration altitude: levers in the notch, PWR MGT CLB, NP 82 %, speed 170 kt (or a lower manual speed for a high-rate climb).",
"Expecting icing? Increase the climb speed and switch anti-icing on <b>before</b> you enter it.",
"In icing, climb in <b>IAS mode only</b>: pitch hold and V/S are not allowed. As soon as ice forms, the minimum climb speed is the icing bug + 10 kt.",
"Ice first shows as drag: the climb rate falls (or the speed in cruise). 100 ft/min of climb is worth about 10 kt of speed.",
"Below <b>300 ft/min</b> you are at the ceiling: level off. At <b>100 ft/min</b> or less, a level-off will not save the speed: apply SEVERE ICING."]},
{id:"desc",g:"Flight phases",t:"Descent",r:"§46, §60",c:17,b:[
"Prepare the arrival, landing data and briefing before the top of descent; then the descent checklist.",
"VNAV follows the FMS path. It will not go steeper than 5.5°; at high weight it may need overspeed protection. Watch the constraints and the TOO STEEP PATH AHEAD message.",
"Speed is controlled with the power levers. Rejoining the path from above or below gives no VPCA warning: watch closely.",
"In VS mode, keep the VDEV centred using the PFD or the VNAV page."]},
{id:"appr",g:"Flight phases",t:"Approach and energy",r:"§47–48",c:17,d:"x:22.1",b:[
"Key point: <b>8 NM from touchdown, 170 kt, flaps 0</b>. From 240 kt on a 3° path, start slowing down by 13 NM.",
"Approach speed comes on by itself 6 NM before the FAF, or by hand: \"ACTIVATE APPROACH SPEED\".",
"At the key point flaps 15; gear down at VLO − 5 kt with PWR MGT to TO; flaps 30 at VFE − 5 kt; then the before landing checklist.",
"Once the PF calls \"CONTINUE\" with the runway in sight, the PM stops the minima calls.",
"On a navaid approach, a large deviation from the radial means a go-around."]},
{id:"circle",g:"Flight phases",t:"Circle-to-land",r:"§47.5",c:17,d:"f:circle",b:[
"Fly the instrument approach with <b>flaps 15</b> and 135 kt (137 kt with icing speeds above 22 t).",
"If the approach is an ILS, use LOC and VS, not the glide slope, to avoid the FD freezing below 500 ft.",
"Before MDA: heading 45° off the runway. At MDA: ALT, adjust torque, HDG SEL and start timing.",
"After 30 s turn downwind, corrected for wind. Abeam the threshold, start timing again, then turn base and final visually.",
"Start the before landing checklist at flaps 15 and finish it at flaps 30."]},
{id:"pattern",g:"Flight phases",t:"Visual circuit at 1,500 ft",r:"§47.6",c:17,d:"f:pattern",b:[
"AP off, FD on. Level at 1,500 ft AAL, 170 kt.",
"Downwind: activate approach speed, flaps 15 (140 kt), gear down, PWR MGT TO.",
"Abeam the threshold: start timing. Outbound time is corrected by 1 s per kt of head- or tailwind, but always stay visual.",
"End of time: turn base, V/S −700 ft/min. Base turn done: FD standby, flaps 30, before landing checklist.",
"500 ft: \"STABILIZED\" → continue, or go around.",
"Below 1,500 ft for the circuit, keep flaps 15 after take-off."]},
{id:"landing",g:"Flight phases",t:"Landing",r:"§49",c:17,b:[
"Visual references: \"CONTINUE\". AP off and announced, yaw damper off on order, check the yaw trim.",
"No references at minima: \"GO-AROUND, SET POWER, FLAPS ONE NOTCH\".",
"50 ft and 20 ft calls (automatic or by the PM). At 20 ft levers to FI and flare.",
"On the ground: idle gate retracts by itself (pull it if not), levers to GI, check LO PITCH. Two lights: normal reverse. Only one on a two-engine landing: no reverse. On a single-engine landing, its LO PITCH light: reverse with care.",
"\"70 KTS\": the captain takes the tiller; the FO holds the wheel into wind: \"MY YOKE\"."]},
{id:"ga",g:"Flight phases",t:"Go-around and rejected landing",r:"§50, §63.3–63.4",c:17,b:[
"\"GO-AROUND, SET POWER, FLAPS ONE NOTCH\": GA button, levers to the ramp, rotate to the go-around pitch on the FD. The PM retracts one notch and checks the power.",
"Positive climb → gear up, yaw damper, lights off. Set the lateral mode (LNAV or heading) and IAS; check the FMA.",
"At acceleration altitude follow the after take-off procedure; flaps at the retraction speed.",
"Once a go-around or rejected landing has started, <b>commit to it</b>. Pulling the levers back for a late landing causes overruns."]},
{id:"after",g:"Flight phases",t:"After landing and parking",r:"§51–53",c:17,b:[
"Runway vacated: CM1 calls the after landing procedure. Lights, flaps 0, gust lock, start a 2-minute timer for engine 1, trims, radar, FGCP, ice protection off.",
"Engine 1 runs at least 2 minutes below FI before shut-down.",
"Parking procedure when the marshaller is in sight, then the parking checklist."]},
/* ---------- Abnormal handling ---------- */
{id:"upset",g:"Abnormal handling",t:"Upsets and energy",r:"§62",c:18,b:[
"An upset is any state the crew did not intend: attitude, bank or speed going away from what you want.",
"<b>Active monitoring</b> is the best defence: know what the aircraft should be doing, see what it is doing, say the difference, and act.",
"You have three kinds of energy: speed, height and fuel (thrust). Speed can be traded for height and the other way round; thrust can add either.",
"Icing upsets usually follow flying at or below the icing speeds without reacting to the falling performance.",
"After any unusual attitude or TAWS warning, report it to ATC and file a safety report."]},
{id:"stall",g:"Abnormal handling",t:"Stall recovery",r:"§62.5",c:18,b:[
"The ATR gives no clear natural warning near the stall: the shaker and pusher are your alarms.",
"Clues: softer roll control, height or descent rate you cannot hold, buffet, shaker, pusher, low speed warnings.",
"At the first sign (except at lift-off): \"STALL MEMO ITEMS\". Push until the shaker stops, add power, flaps 15 if they were up, wings level.",
"Avoid a second stall: recover height gently once the speed is back. No rudder during the recovery."]},
{id:"bounce",g:"Abnormal handling",t:"Bounced landing",r:"§63",c:22,d:"f:bounce",b:[
"Causes: too fast, power still on at touchdown, late flare or a poor flare. Thermals and windshear help.",
"Prevention: VAPP = VmHB + wind factor, stable approach, levers to FI at 20 ft.",
"Big bounce: <b>keep the landing attitude</b>, levers to the ramp, do not change flaps or gear, accept a possible second touchdown (it will be soft), then a normal go-around once climbing."]},
{id:"incap",g:"Abnormal handling",t:"Crew incapacitation",r:"§64",c:22,b:[
"Look for it: no answer to two calls, or to one call during a big deviation. Also strange speech or behaviour, odd breathing, a pale fixed face, jerky movements.",
"If you feel unwell, say so and give the controls.",
"Fly first: \"MY CONTROL\", autopilot, headset. Then a cabin crew member secures the sick pilot in the seat and gives first aid. Then land."]},
{id:"rudder",g:"Abnormal handling",t:"Rudder use",r:"§65",c:22,b:[
"Large, fast, alternating control inputs, especially with big sideslip, can break the structure <b>even below VA</b>.",
"Use the rudder to steer on the ground, to decrab in the flare, to coordinate, and against asymmetric thrust.",
"Also: runaway rudder trim, aileron jam (gently, for roll), unsafe gear (sideslip to lock it), gear not locked on the ground.",
"Never to roll the aircraft (except aileron jam), never against turbulence, never in a stall recovery."]},
{id:"taws",g:"Abnormal handling",t:"Terrain warnings",r:"§66",c:12,b:[
"Crews in terrain accidents often did not believe the warning. React at once.",
"Only in daylight VMC, with the terrain and obstacles in sight, may a warning be treated as a caution.",
"At night, in IMC, or if you do not know where the obstacles are: <b>go around immediately</b>."]},
{id:"tcas",g:"Abnormal handling",t:"TCAS",r:"§67",c:12,d:"f:tcas",b:[
"TCAS only sees aircraft with a working transponder.",
"Traffic advisory: no manoeuvre, stay on the route, AP on, even if you see the traffic. It may become an RA within 15 s. Do not spend all your attention looking for it.",
"Resolution advisory: within <b>5 seconds</b>, AP off, fly the pitch to keep the vertical speed out of the red. Do not follow the FD and do not change the selected altitude.",
"Typical pitch changes: about 5° for climb or descend, 8° for increase, 1° for adjust.",
"Stall warning comes before the RA. After \"clear of conflict\", go back to the clearance and tell ATC."]},
{id:"apm",g:"Abnormal handling",t:"APM alerts",r:"§68",c:10,b:[
"The APM compares the real drag with the expected drag to spot ice the eye cannot see.",
"It works in icing conditions (ICING AOA on, airframe de-icing on, or ice detected). It is off with gear and flaps out, with one engine failed, or at warm temperatures.",
"Three levels: CRUISE SPEED LOW (a checklist on the EWD), DEGRADED PERF and INCREASE SPEED (cautions with their checklists)."]},
/* ---------- Emergency handling ---------- */
{id:"gfire",g:"Emergency handling",t:"Engine fire on the ground",r:"§69",c:6,b:[
"\"ENGINE FIRE\" → captain: \"STOP!\". Levers to GI or reverse, brake. If you can, stop so that the wind blows the fire away from the fuselage.",
"FO: cancels the master warning, holds the column, MAYDAY on VHF 1, and asks passengers to stay seated with cabin crew at their stations.",
"Stopped: parking brake, then the memory items: both condition levers to feather then fuel off, fire handle, bottle 1; bottle 2 after another 30 s if needed.",
"Then the checklist, which ends with the question: evacuation, yes or no?"]},
{id:"tofire",g:"Emergency handling",t:"Engine failure or fire at take-off",r:"§70–71",c:18,d:"m:18",b:[
"The first pilot to notice calls \"ENGINE FAILURE\" (or \"ENGINE FIRE\"). The PF feels it as roll and asymmetry; the PM sees torque and ITT falling.",
"Keep straight, rotate, gear up on positive climb, then nothing but memory items until acceleration altitude.",
"Fire: with a high acceleration altitude the captain may start earlier, but never below 400 ft.",
"Shut down step by step: hold the condition lever <b>1 s in FTR</b> before fuel off. Call \"FIRE STOPPED\" as soon as the red light goes out.",
"If the yaw damper will not engage, trim the rudder first."]},
{id:"se",g:"Emergency handling",t:"One engine: approach and go-around",r:"§72–73",c:18,b:[
"VAPP on one engine: the higher of VREF + wind effect and VGA.",
"Do not reduce below FI before the nosewheel is down.",
"Single-engine go-around: same calls, GA power on the live engine; follow the FD and watch the speed. Then LNAV or heading as for the missed approach or ATC."]},
{id:"edesc",g:"Emergency handling",t:"Emergency descent",r:"§74",c:18,b:[
"Captain: \"EMERGENCY DESCENT MEMO ITEMS\". <b>The autopilot stays on.</b>",
"Masks, goggles if needed, \"OXYGEN ON\" both sides. Pure oxygen for a long time can cloud judgement: go back to normal (diluted) if there is no smoke.",
"PF: lowest altitude in ALT SEL, IAS mode, heading mode and turn 45°, levers FI, condition levers 100 % OVRD. Lower speed if structural damage is suspected.",
"PM: passenger oxygen, seat belts, 7700, PA \"EMERGENCY DESCENT, REMAIN SEATED\", MAYDAY and confirm the safe altitude; set it.",
"Passing FL100: masks off, oxygen boxes closed, then cabin report and situation assessment."]},
/* ---------- Differences ---------- */
{id:"diff",g:"Crew and method",t:"Standard 3, standard 4 and the SOP",r:"FCTM std 3 / std 4",c:1,b:[
"Standard 3 aircraft use the <b>standard 3</b> FCTM. Standard 4 aircraft use the <b>standard 4</b> FCTM: it adds the vertical situation display (VSD) to the checks and briefings, and FMS bearings on the displays.",
"Where the FCTM and your company SOP differ, <b>the SOP applies</b>. Examples: who does the external inspection, and the stabilization heights.",
"The FCTM is a training manual. On the aircraft, the AFM, QRH and FCOM are the references."]}
]);
