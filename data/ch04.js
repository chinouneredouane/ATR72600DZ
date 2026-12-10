AT.ch({n:4,id:"autoflight",ata:"ATA 22",t:"Autoflight",ref:"AFM LIM.5.22 · SOP 2.5, 3.1 · QRH A22",qrh:["AUTOPILOT"],cp:[6],find:"autopilot",
lead:"The autopilot frees your capacity, but only if both pilots know which mode is active. The SOP is built around one habit: read the FMA, not the button.",
sections:[
{h:"Limits",b:["Earliest engagement after take-off: <b>100 ft</b>. The SOP prefers waiting until VmHB0.","AP bank authority: <b>27°</b> in high bank, <b>15°</b> in low bank.","Minimum height for AP or FD: <b>1,000 ft</b> in general, <b>160 ft</b> on approach in VS, IAS or CAT I APP mode.","Climb in <b>VS mode is prohibited</b>.","Do not use the AP with the stall warning inoperative."]},
{h:"Single-source configuration",p:["With one ADC failed, one AHRS failed or both DC generators lost, do not use AP or YD <b>below 1,000 ft AGL</b> or <b>below 160 kt</b>."]},
{h:"VOR approach in NAV mode",b:["Allowed with AP or FD only if a <b>collocated DME</b> is available and <b>DME HOLD is not selected</b>."]},
{h:"Using it, the SOP way",b:["CPL (coupling) is always on the PF side.","PF calls every FMA change. Armed modes are called with their colour (“LOC blue”); active modes without it (“LNAV”).","PM answers “CHECKED”. If the PF misses a change, the PM calls it after about 5 seconds.","AP on: the PF handles the AFCS. AP off: the PF orders, the PM sets.","AP off by <b>500 ft</b> at the latest in crosswind or turbulence."]},
{h:"Re-engaging after an upset",b:["Call the modes you want.","Check the aircraft follows the FD bars, is trimmed on all axes and needs no force on the column.","Engage, then check and call “AP ENGAGED”."]}],
keys:["AP after take-off: <b>100 ft</b> minimum","On approach: <b>160 ft</b> minimum","Climb in VS mode prohibited","Single source: no AP/YD below <b>1,000 ft AGL</b> or <b>160 kt</b>"],
quiz:[
{q:"Minimum height for AP engagement after take-off (AFM):",o:["100 ft","200 ft","400 ft","500 ft"],a:0,e:"100 ft. The SOP recommends waiting for VmHB0."},
{q:"Which vertical mode is prohibited in climb?",o:["IAS","VS","ALT","VNAV"],a:1,e:"Climb in VS mode is prohibited."},
{q:"One ADC has failed. The AP may be used:",o:["At any height","Above 1,000 ft AGL and at 160 kt or more","Only below FL100","Never again in that flight"],a:1,e:"The single-source limits are 1,000 ft AGL and 160 kt."},
{q:"Minimum height for AP use on a CAT I approach:",o:["100 ft","160 ft","200 ft","500 ft"],a:1,e:"160 ft."},
{q:"How does the PF call an armed LOC mode?",o:["“LOC”","“LOC armed green”","“LOC blue”","No call is needed"],a:2,e:"Armed modes are called with their colour."},
{q:"AP bank authority in LOW BANK:",o:["10°","15°","25°","27°"],a:1,e:"15° in low bank, 27° in high bank."}]});
