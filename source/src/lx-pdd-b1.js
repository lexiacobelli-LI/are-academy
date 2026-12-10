/* ============================================================
   PDD curriculum batch 1 (Claude, 2026-12-10): construction detail library and control-layer viewer.
   One coordinated wall type (brick veneer, drained cavity, exterior mineral wool, fluid- or sheet-applied
   air and water barrier on sheathing, steel studs, gypsum board) followed through four transitions:
   floor line with stand-off shelf angle, base of wall at the foundation, parapet at a low-slope roof,
   and a window sill. Drawn at about 8 px per inch (1:1.5 at screen scale), labelled as illustrative,
   not construction-ready and not an engineered or tested design.
   Colours are fixed for the whole app: water blue, air red, thermal yellow, vapour purple (dashed),
   structure grey, drainage cyan (arrows), fasteners black, fire protection orange.
   Building-science statements are general principles (internal review); vapour control is described
   as climate-dependent, never as a universal rule.
   ============================================================ */
(function () {
const L = (id) => (ARE.LESSONS || []).find(l => l.id === id);
const PD = ARE.PDD = ARE.PDD || {};
PD.CATS = [["water", "Water control"], ["air", "Air control"], ["thermal", "Thermal control"], ["vapour", "Vapour control"], ["struct", "Structure"], ["drain", "Drainage paths"], ["fast", "Fasteners and attachments"], ["fire", "Fire protection"]];
const ILL = `<text class="pd-ill" x="8" y="14">Illustrative detail: not construction-ready, not an engineered or tested assembly</text>`;
const pat = (p) => `<defs>
<pattern id="${p}br" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" class="pd-hl"/></pattern>
<pattern id="${p}co" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" class="pd-dot"/><circle cx="6.5" cy="6" r=".6" class="pd-dot"/><path d="M5,1 l2,2 -2,0z" class="pd-dot"/></pattern>
<pattern id="${p}in" width="12" height="8" patternUnits="userSpaceOnUse"><rect width="12" height="8" fill="#f6e39a"/><path d="M0,4 q3,-4 6,0 t6,0" class="pd-wave"/></pattern>
<pattern id="${p}gr" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" class="pd-dot"/><circle cx="6" cy="6" r="1.1" class="pd-dot"/></pattern>
<pattern id="${p}so" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0,14 L14,0" class="pd-hl"/><path d="M0,7 L7,0" class="pd-hl"/></pattern>
<marker id="${p}ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="currentColor"/></marker></defs>`;

/* element helpers: [category, svg, onlyWhenFailure?, hiddenWhenFailure?] */
const E = (c, s, only, not) => ({ c, s, only, not });
const lbl = (x1, y1, x2, y2, t, c, anchor) => ({ x1, y1, x2, y2, t, c: c || "base", a: anchor || (x2 < x1 ? "end" : "start") });

/* geometry shared by the wall details (x in px, 8 px ≈ 1 in) */
const G = { bL: 100, bR: 129, cav: 137, ciR: 153, mem: 153, shR: 159, stR: 207, gyR: 212 };

/* ---------- D1: floor line with stand-off shelf angle ---------- */
const D1 = (p) => { const s = [];
  s.push(E("base", `<rect x="${G.bL}" y="30" width="29" height="224" fill="url(#${p}br)" class="pd-mat"/>`));
  s.push(E("base", `<rect x="${G.bL}" y="266" width="29" height="174" fill="url(#${p}br)" class="pd-mat"/>`, null, "soft"));
  s.push(E("base", `<rect x="${G.bL}" y="258" width="29" height="182" fill="url(#${p}br)" class="pd-mat"/><path d="M104,262 l8,-3 m4,6 l8,-4" class="pd-crack"/>`, "soft"));
  s.push(E("thermal", `<rect x="${G.cav}" y="30" width="16" height="410" fill="url(#${p}in)" class="pd-ins"/>`, null, "therm"));
  s.push(E("thermal", `<rect x="${G.cav}" y="30" width="16" height="182" fill="url(#${p}in)" class="pd-ins"/><rect x="${G.cav}" y="262" width="16" height="178" fill="url(#${p}in)" class="pd-ins"/><path d="M300,236 L160,236" class="pd-heat" marker-end="url(#${p}ar)"/><text x="300" y="290" class="pd-warn">linear thermal bridge along the floor line</text>`, "therm"));
  s.push(E("base", `<rect x="154" y="30" width="5" height="166" class="pd-gyp"/><rect x="154" y="274" width="5" height="166" class="pd-gyp"/>`));
  s.push(E("struct", `<rect x="159" y="30" width="48" height="166" class="pd-stud"/><rect x="159" y="196" width="48" height="4" class="pd-steel"/><rect x="159" y="270" width="48" height="4" class="pd-steel"/><rect x="159" y="274" width="48" height="166" class="pd-stud"/>`));
  s.push(E("base", `<rect x="207" y="30" width="5" height="166" class="pd-gyp"/><rect x="207" y="274" width="5" height="166" class="pd-gyp"/>`));
  s.push(E("struct", `<rect x="154" y="200" width="486" height="64" fill="url(#${p}co)" class="pd-mat"/>`));
  s.push(E("struct", `<path d="M133,222 h4 v36 h-33 v-4 h29 z" class="pd-steel"/><rect x="137" y="238" width="17" height="4" class="pd-steel"/>`, null, "therm"));
  s.push(E("struct", `<path d="M150,214 h4 v44 h-50 v-4 h46 z" class="pd-steel"/>`, "therm"));
  s.push(E("fast", `<line x1="150" y1="240" x2="185" y2="240" class="pd-bolt"/>${[80, 150, 330, 400].map(y => `<line x1="114" y1="${y}" x2="162" y2="${y}" class="pd-tie"/>`).join("")}`));
  s.push(E("air", `<line x1="153" y1="30" x2="153" y2="440" class="pd-air"/>`, null, "air"));
  s.push(E("air", `<line x1="153" y1="30" x2="153" y2="190" class="pd-air"/><line x1="153" y1="280" x2="153" y2="440" class="pd-air"/><path d="M240,232 H170 M240,250 H170" class="pd-leak" marker-end="url(#${p}ar)"/>`, "air"));
  s.push(E("water", `<path d="M153,212 V230 L137,242 L131,252 H96 V261" class="pd-water"/>`, null, "flash"));
  s.push(E("water", `<path d="M153,212 V230 L137,242 L131,252 H112" class="pd-water"/><path d="M110,248 C112,258 126,262 140,268" class="pd-wet" marker-end="url(#${p}ar)"/>`, "flash"));
  s.push(E("base", `<rect x="103" y="243" width="5" height="9" class="pd-weep"/><rect x="121" y="243" width="5" height="9" class="pd-weep"/>`));
  s.push(E("base", `<rect x="129" y="228" width="8" height="24" fill="url(#${p}gr)" class="pd-mortar"/>`, "weep"));
  s.push(E("drain", `<path d="M133,60 V236" class="pd-drain" marker-end="url(#${p}ar)"/><path d="M128,248 H86" class="pd-drain" marker-end="url(#${p}ar)"/>`, null, "weep"));
  s.push(E("drain", `<path d="M133,60 V222" class="pd-drain" marker-end="url(#${p}ar)"/><text x="80" y="226" class="pd-warn" text-anchor="end">water trapped</text>`, "weep"));
  s.push(E("water", `<rect x="100" y="258" width="29" height="8" class="pd-sealant"/><circle cx="114" cy="262" r="2.5" class="pd-backer"/>`, null, "soft"));
  s.push(E("fire", `<rect x="159" y="264" width="48" height="6" class="pd-fire"/>`, null, "fire"));
  s.push(E("fire", `<path d="M240,267 H170" class="pd-leak smoke" marker-end="url(#${p}ar)"/>`, "fire"));
  s.push(E("vapour", `<line x1="212" y1="30" x2="212" y2="196" class="pd-vap"/><line x1="212" y1="274" x2="212" y2="440" class="pd-vap"/>`));
  const labels = [lbl(115, 120, 40, 110, "Brick veneer", "base"), lbl(133, 100, 40, 150, "Drained air space", "drain"), lbl(145, 330, 40, 340, "Mineral wool c.i.", "thermal"),
    lbl(153, 360, 260, 360, "Air and water barrier on sheathing", "air"), lbl(183, 360, 260, 380, "Steel stud", "struct"), lbl(212, 410, 260, 410, "Gypsum board; interior vapour control as climate requires", "vapour"),
    lbl(116, 256, 40, 258, "Shelf angle on stand-off bracket", "struct"), lbl(98, 258, 40, 232, "Through-wall flashing, drip", "water"), lbl(106, 248, 40, 206, "Weep vents", "base"),
    lbl(120, 264, 40, 288, "Soft joint: sealant + backer rod", "water"), lbl(420, 232, 420, 232, "Concrete floor slab", "struct"), lbl(183, 267, 260, 300, "Firestop at deflection gap", "fire"), lbl(170, 240, 260, 180, "Bracket anchor", "fast"), lbl(140, 80, 260, 80, "Brick tie", "fast")];
  return { s, labels }; };
/* ---------- D2: base of wall at the foundation ---------- */
const D2 = (p) => { const s = [];
  s.push(E("base", `<rect x="${G.bL}" y="30" width="29" height="198" fill="url(#${p}br)" class="pd-mat"/>`));
  s.push(E("thermal", `<rect x="${G.cav}" y="30" width="16" height="176" fill="url(#${p}in)" class="pd-ins"/><rect x="112" y="240" width="16" height="180" fill="url(#${p}in)" class="pd-ins"/>`));
  s.push(E("base", `<rect x="154" y="30" width="5" height="166" class="pd-gyp"/><rect x="207" y="30" width="5" height="166" class="pd-gyp"/>`));
  s.push(E("struct", `<rect x="159" y="30" width="48" height="166" class="pd-stud"/><rect x="159" y="196" width="48" height="4" class="pd-steel"/>`));
  s.push(E("struct", `<path d="M128,200 H224 V420 H128 V236 H100 V228 H128 Z" fill="url(#${p}co)" class="pd-mat"/><rect x="96" y="420" width="170" height="40" fill="url(#${p}co)" class="pd-mat"/>`));
  s.push(E("struct", `<rect x="236" y="200" width="404" height="32" fill="url(#${p}co)" class="pd-mat"/>`));
  s.push(E("thermal", `<rect x="224" y="200" width="12" height="70" fill="url(#${p}in)" class="pd-ins"/>`, null, "edge"));
  s.push(E("thermal", `<path d="M300,250 L230,250" class="pd-heat" marker-end="url(#${p}ar)"/><text x="300" y="262" class="pd-warn">cold slab edge</text>`, "edge"));
  s.push(E("base", `<rect x="236" y="234" width="404" height="36" fill="url(#${p}gr)" class="pd-mat"/>`, null, "cap"));
  s.push(E("vapour", `<line x1="236" y1="233" x2="640" y2="233" class="pd-vap"/>`, null, "cap"));
  s.push(E("vapour", `<path d="M400,270 V238" class="pd-wet" marker-end="url(#${p}ar)"/><text x="410" y="262" class="pd-warn">moisture wicks up into the slab</text>`, "cap"));
  s.push(E("water", `<line x1="128" y1="240" x2="128" y2="420" class="pd-water thin"/>`));
  s.push(E("water", `<path d="M153,190 V214 L131,222 H96 V230" class="pd-water"/>`, null, "flash"));
  s.push(E("water", `<path d="M153,190 V200" class="pd-water"/><path d="M133,170 V198 L155,205" class="pd-wet" marker-end="url(#${p}ar)"/><text x="80" y="214" class="pd-warn" text-anchor="end">water reaches the track</text>`, "flash"));
  s.push(E("base", `<rect x="103" y="214" width="5" height="9" class="pd-weep"/><rect x="121" y="214" width="5" height="9" class="pd-weep"/>`));
  s.push(E("drain", `<path d="M133,60 V206" class="pd-drain" marker-end="url(#${p}ar)"/><path d="M128,219 H86" class="pd-drain" marker-end="url(#${p}ar)"/>`, null, "flash"));
  s.push(E("air", `<path d="M153,30 V204 H130" class="pd-air"/>`, null, "air"));
  s.push(E("air", `<path d="M153,30 V192" class="pd-air"/><path d="M260,205 H170" class="pd-leak" marker-end="url(#${p}ar)"/>`, "air"));
  s.push(E("fast", `<line x1="183" y1="196" x2="183" y2="214" class="pd-bolt"/>${[80, 150].map(y => `<line x1="114" y1="${y}" x2="162" y2="${y}" class="pd-tie"/>`).join("")}`));
  s.push(E("base", `<line x1="20" y1="290" x2="112" y2="290" class="pd-grade"/><rect x="20" y="290" width="76" height="170" fill="url(#${p}so)" class="pd-mat"/>`));
  s.push(E("drain", `<rect x="40" y="380" width="56" height="80" fill="url(#${p}gr)" class="pd-mat"/><circle cx="66" cy="440" r="9" class="pd-pipe"/><path d="M90,320 V420" class="pd-drain" marker-end="url(#${p}ar)"/>`, null, "drain"));
  s.push(E("drain", `<path d="M80,330 H110" class="pd-wet" marker-end="url(#${p}ar)"/><text x="20" y="320" class="pd-warn">hydrostatic pressure on the wall</text>`, "drain"));
  s.push(E("vapour", `<line x1="212" y1="30" x2="212" y2="196" class="pd-vap"/>`));
  const labels = [lbl(115, 120, 40, 110, "Brick veneer", "base"), lbl(145, 100, 260, 60, "Mineral wool c.i.", "thermal"), lbl(153, 140, 260, 100, "Air and water barrier", "air"), lbl(183, 140, 260, 140, "Steel stud on slab edge", "struct"),
    lbl(110, 226, 40, 200, "Base flashing on brick ledge, weeps", "water"), lbl(120, 360, 260, 360, "Rigid insulation below grade", "thermal"), lbl(128, 320, 260, 330, "Dampproofing or waterproofing as conditions require", "water"),
    lbl(176, 380, 260, 400, "Concrete foundation wall", "struct"), lbl(230, 250, 260, 300, "Slab-edge insulation (thermal break)", "thermal"), lbl(420, 233, 500, 176, "Below-slab vapour retarder", "vapour"),
    lbl(560, 255, 740, 300, "Capillary break (clean gravel)", "base", "end"), lbl(66, 440, 40, 470, "Footing drain in clean stone", "drain"), lbl(180, 440, 260, 450, "Footing", "struct"), lbl(60, 290, 20, 282, "Grade", "base")];
  return { s, labels }; };
/* ---------- D3: parapet at a low-slope roof ---------- */
const D3 = (p) => { const s = [];
  s.push(E("base", `<rect x="${G.bL}" y="64" width="29" height="376" fill="url(#${p}br)" class="pd-mat"/>`));
  s.push(E("thermal", `<rect x="${G.cav}" y="60" width="16" height="380" fill="url(#${p}in)" class="pd-ins"/>`));
  s.push(E("base", `<rect x="154" y="60" width="5" height="380" class="pd-gyp"/><rect x="207" y="60" width="5" height="240" class="pd-gyp"/><rect x="207" y="318" width="5" height="122" class="pd-gyp"/>`));
  s.push(E("struct", `<rect x="159" y="60" width="48" height="380" class="pd-stud"/><rect x="212" y="300" width="428" height="8" class="pd-steel"/><rect x="300" y="308" width="10" height="40" class="pd-steel"/><rect x="480" y="308" width="10" height="40" class="pd-steel"/>`));
  s.push(E("thermal", `<rect x="212" y="232" width="428" height="68" fill="url(#${p}in)" class="pd-ins"/><rect x="214" y="120" width="16" height="112" fill="url(#${p}in)" class="pd-ins"/>`, null, "therm"));
  s.push(E("thermal", `<rect x="230" y="232" width="410" height="68" fill="url(#${p}in)" class="pd-ins"/><path d="M300,180 L216,180" class="pd-heat" marker-end="url(#${p}ar)"/><text x="304" y="184" class="pd-warn">heat bypasses at the roof edge</text>`, "therm"));
  s.push(E("base", `<rect x="214" y="226" width="426" height="6" class="pd-gyp"/>`));
  s.push(E("water", `<path d="M640,224 H232 V60 H212" class="pd-water"/>`, null, "term"));
  s.push(E("water", `<path d="M640,224 H232 V150" class="pd-water"/><path d="M250,90 C240,110 236,130 232,150" class="pd-wet" marker-end="url(#${p}ar)"/><text x="256" y="96" class="pd-warn">water behind the membrane</text>`, "term"));
  s.push(E("water", `<path d="M90,74 V58 L240,46 V62" class="pd-cope"/><line x1="100" y1="70" x2="100" y2="58" class="pd-bolt"/>`, null, "cope"));
  s.push(E("water", `<path d="M90,74 V52 H240 V62" class="pd-cope"/><path d="M150,40 C150,50 140,58 128,68" class="pd-wet" marker-end="url(#${p}ar)"/><text x="160" y="36" class="pd-warn">flat coping: water ponds and enters</text>`, "cope"));
  s.push(E("air", `<path d="M153,440 V60 H212 V298 H640" class="pd-air"/>`, null, "air"));
  s.push(E("air", `<path d="M153,440 V60" class="pd-air"/><path d="M212,298 H640" class="pd-air"/><path d="M320,320 C260,330 230,300 216,286" class="pd-leak" marker-end="url(#${p}ar)"/><text x="330" y="326" class="pd-warn">air leaks around the roof edge</text>`, "air"));
  s.push(E("vapour", `<line x1="212" y1="297" x2="640" y2="297" class="pd-vap"/>`));
  s.push(E("drain", `<path d="M600,216 H520" class="pd-drain" marker-end="url(#${p}ar)"/>`));
  s.push(E("fast", `${[150, 300].map(y => `<line x1="114" y1="${y}" x2="162" y2="${y}" class="pd-tie"/>`).join("")}<line x1="400" y1="226" x2="400" y2="306" class="pd-bolt"/>`));
  const labels = [lbl(160, 50, 260, 30, "Metal coping sloped to the roof, cleat, drip", "water"), lbl(115, 200, 40, 200, "Brick veneer", "base"), lbl(145, 220, 40, 250, "Mineral wool c.i.", "thermal"),
    lbl(153, 400, 40, 410, "Wall air barrier wraps the parapet", "air"), lbl(232, 110, 260, 130, "Roof membrane up and over, under the coping", "water"), lbl(222, 140, 260, 160, "Insulated inside face of parapet", "thermal"),
    lbl(500, 262, 500, 262, "Tapered roof insulation", "thermal"), lbl(600, 224, 640, 200, "Cover board and membrane", "water"), lbl(620, 297, 650, 296, "Roof air/vapour control on deck", "vapour"), lbl(560, 216, 560, 216, "Slope to drains", "drain"), lbl(400, 304, 400, 330, "Steel deck on joists", "struct"), lbl(183, 380, 260, 380, "Steel stud", "struct"), lbl(400, 280, 330, 280, "Insulation fasteners", "fast")];
  return { s, labels }; };
/* ---------- D4: window sill in the same wall ---------- */
const D4 = (p) => { const s = [];
  s.push(E("base", `<rect x="${G.bL}" y="248" width="29" height="192" fill="url(#${p}br)" class="pd-mat"/><path d="M92,226 L140,214 V242 H92 Z" fill="url(#${p}br)" class="pd-mat"/>`));
  s.push(E("thermal", `<rect x="${G.cav}" y="240" width="16" height="200" fill="url(#${p}in)" class="pd-ins"/>`));
  s.push(E("base", `<rect x="154" y="226" width="5" height="214" class="pd-gyp"/><rect x="207" y="226" width="5" height="214" class="pd-gyp"/><rect x="212" y="200" width="60" height="6" class="pd-wood"/>`));
  s.push(E("struct", `<rect x="159" y="220" width="48" height="6" class="pd-steel"/><rect x="159" y="226" width="48" height="214" class="pd-stud"/>`));
  s.push(E("base", `<rect x="148" y="80" width="56" height="122" class="pd-frame"/><rect x="156" y="88" width="40" height="104" class="pd-glass"/>`));
  s.push(E("thermal", `<rect x="172" y="88" width="8" height="114" class="pd-tb"/>`));
  s.push(E("water", `<path d="M205,196 V212 L150,220 L140,214 L86,228 V236" class="pd-water"/>`, null, "dam"));
  s.push(E("water", `<path d="M200,212 L150,220 L140,214 L86,228 V236" class="pd-water"/><path d="M180,206 C190,212 200,214 214,222" class="pd-wet" marker-end="url(#${p}ar)"/><text x="230" y="232" class="pd-warn">no back dam: water runs to the interior</text>`, "dam"));
  s.push(E("water", `<path d="M153,440 V228 L150,220" class="pd-water thin"/>`, null, "lap"));
  s.push(E("water", `<path d="M153,440 V214" class="pd-water thin"/><path d="M140,222 C146,230 150,236 156,246" class="pd-wet" marker-end="url(#${p}ar)"/><text x="40" y="270" class="pd-warn">reverse lap: pan drains behind the barrier</text>`, "lap"));
  s.push(E("air", `<path d="M153,440 V226 L204,218 V204" class="pd-air"/><circle cx="204" cy="206" r="3" class="pd-backer"/>`, null, "air"));
  s.push(E("air", `<path d="M153,440 V226 L180,222" class="pd-air"/><path d="M260,200 H210" class="pd-leak" marker-end="url(#${p}ar)"/><text x="264" y="196" class="pd-warn">no interior air seal: cold drafts, condensation on the frame</text>`, "air"));
  s.push(E("drain", `<path d="M190,214 L100,232" class="pd-drain" marker-end="url(#${p}ar)"/>`, null, "dam"));
  s.push(E("fast", `<line x1="176" y1="202" x2="176" y2="224" class="pd-bolt"/>`));
  s.push(E("water", `<rect x="144" y="198" width="6" height="6" class="pd-sealant"/>`));
  s.push(E("vapour", `<line x1="212" y1="226" x2="212" y2="440" class="pd-vap"/>`));
  const labels = [lbl(176, 140, 260, 120, "Window frame with thermal break", "thermal"), lbl(176, 216, 260, 150, "Sloped sill pan with back dam and end dams", "water"), lbl(110, 228, 40, 190, "Brick sill sloped out, drip", "base"),
    lbl(147, 201, 40, 160, "Exterior sealant (secondary)", "water"), lbl(204, 206, 290, 176, "Interior air seal: backer rod + sealant", "air"), lbl(153, 320, 260, 320, "Air and water barrier laps under the pan", "air"),
    lbl(183, 380, 260, 380, "Steel stud and sill track", "struct"), lbl(145, 360, 40, 360, "Mineral wool c.i.", "thermal"), lbl(240, 203, 260, 230, "Interior stool", "base"), lbl(176, 216, 260, 270, "Pan anchor through the back leg only", "fast")];
  return { s, labels }; };

PD.DETAILS = {
  floor: { t: "Floor line: brick veneer on steel stud with stand-off shelf angle", f: D1, lesson: "pdd-envelope", vb: "-200 0 950 460",
    fails: { flash: ["Flashing stops short of the face", "Water running down the cavity reaches the end of the flashing and runs back under the shelf angle into the soft joint and the wall below.", "Extend the flashing past the brick face and turn it down as a drip; lap and seal flashing joints and form end dams at ends."],
      soft: ["No soft joint under the shelf angle", "The frame shortens (creep, shrinkage) while the brick grows (moisture and thermal expansion). With no gap, the angle bears on the brick below and the brick cracks or spalls.", "Leave a horizontal movement joint under each shelf angle, filled with a compressible backer and sealant."],
      air: ["Air barrier broken at the slab edge", "Air leaks through the gap between the upper and lower wall membranes. In heating season warm moist air can condense in the cooler outer layers.", "Bridge the slab edge with a compatible membrane strip lapped and sealed onto both wall membranes."],
      therm: ["Shelf angle tight against the slab", "The angle interrupts the exterior insulation along the whole floor line: a linear thermal bridge that raises heat loss and lowers interior surface temperatures at the slab edge.", "Hold the angle off the slab on intermittent brackets so the insulation runs continuously behind it."],
      fire: ["Head-of-wall joint left open", "Smoke and fire can pass through the gap between the top of the wall and the slab above. Where the wall is fire-rated, this breaks the separation.", "Fill the deflection gap with a listed fire-resistant joint system matched to the wall rating and the movement expected."],
      weep: ["Mortar droppings block the weeps", "Mortar falling into the cavity collects on the flashing and blocks drainage, so water stays in the wall.", "Keep the cavity clean during construction (mesh or drainage mat at the flashing) and keep weeps open."] } },
  base: { t: "Base of wall: brick ledge, foundation and slab on grade", f: D2, lesson: "pdd-roofing", vb: "-200 0 950 480",
    fails: { flash: ["No base flashing at the brick ledge", "Cavity water reaches the base of the wall and the bottom track of the studs, with no way out.", "Install through-wall flashing on the ledge, lapped under the wall barrier, with weeps above grade."],
      air: ["Wall air barrier not sealed to the foundation", "Air passes between the bottom track and the concrete: drafts, heat loss and moisture at the floor line.", "Seal the wall membrane to the foundation, which with the slab and its retarder continues the air barrier."],
      edge: ["No slab-edge insulation", "Heat flows from the slab edge into the cold foundation wall; the floor edge stays cold and may reach condensation temperatures.", "Insulate between the slab edge and the foundation wall, and outside the foundation below grade."],
      cap: ["No capillary break or vapour retarder under the slab", "Ground moisture moves up into the slab by capillary action and diffusion and can damage flooring and adhesives.", "Place clean coarse gravel as a capillary break and a below-slab vapour retarder, lapped and sealed."],
      drain: ["No footing drain", "Water collects against the wall and builds hydrostatic pressure; dampproofing does not resist water under pressure.", "Provide a footing drain in clean stone to daylight or a sump, free-draining backfill, and waterproofing where water pressure is expected."] } },
  parapet: { t: "Parapet: wall to low-slope roof", f: D3, lesson: "pdd-roofing", vb: "-200 0 950 460",
    fails: { air: ["Roof and wall air barriers not connected", "The two air barriers stop at the roof edge, so air leaks through the parapet base. Warm moist air can condense inside the parapet.", "Turn the roof air/vapour control layer up the inside of the parapet and seal it to the wall air barrier over the top."],
      cope: ["Flat coping without a cleat", "Water ponds on the coping and runs through joints into the wall; wind can lift an unsecured coping.", "Slope the coping toward the roof, secure it with a continuous cleat, and lap or seal its joints."],
      therm: ["Parapet not insulated on the roof side", "Heat bypasses the roof insulation through the parapet framing: a thermal bridge along the whole roof edge.", "Insulate the inside face of the parapet (or wrap it), continuous with the roof and wall insulation."],
      term: ["Membrane stops partway up the parapet", "Water behind the membrane enters at the unprotected termination.", "Carry the membrane up and over the parapet under the coping, or terminate it under counterflashing."] } },
  sill: { t: "Window sill in the brick veneer wall", f: D4, lesson: "pdd-envelope", vb: "-200 0 950 460",
    fails: { dam: ["No back dam on the sill pan", "Water that gets past the frame runs off the back of the pan to the interior.", "Form a back dam (upturned leg) and end dams, and slope the pan to the exterior."],
      lap: ["Reverse lap at the sill", "The wall barrier below laps over the pan instead of under it, so water from the pan drains behind the barrier.", "Lap upper materials over lower ones like shingles: the pan over the barrier below."],
      air: ["No interior air seal around the frame", "Air leaks around the frame; cold air on the interior frame surfaces raises condensation risk.", "Seal the frame to the wall air barrier with backer rod and sealant (or a membrane) on the interior side."] } }
};

const vState = { d: "floor", off: new Set(), fail: null };
PD.detailSvg = (id, off, fail, p) => { const D = PD.DETAILS[id], g = D.f(p);
  const show = (e) => !off.has(e.c) && (!e.only || e.only === fail) && (!e.not || e.not !== fail);
  return `<svg viewBox="${D.vb}" class="pd-det" role="img" aria-label="${D.t}. ${fail ? "Failure shown: " + D.fails[fail][0] + ". " : ""}Layers shown: ${PD.CATS.filter(([c]) => !off.has(c)).map(([, t]) => t.toLowerCase()).join(", ")}."><g class="dg-text" font-size="11">${ILL}${pat(p)}
${g.s.filter(show).map(e => `<g class="pd-l pd-${e.c}">${e.s}</g>`).join("")}
${g.labels.filter(l => !off.has(l.c)).map(l => `<g class="pd-lbl">${l.x1 === l.x2 && l.y1 === l.y2 ? "" : `<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" class="pd-lead"/>`}<text x="${l.x2 + (l.a === "end" ? -3 : 3)}" y="${l.y2 + 4}" text-anchor="${l.a}">${l.t}</text></g>`).join("")}
</g></svg>`; };
PD.renderViewer = (el) => { const st = vState, D = PD.DETAILS[st.d];
  el.innerHTML = `<div class="ix-h"><span class="eyebrow">Interactive · control layers</span><h4>Construction detail viewer</h4><p class="muted">Turn layers on and off to trace each control layer through the transition, then show a failure to see what a discontinuity does. One material can serve several functions: here the sheathing membrane is both the air and the water control layer.</p></div>
<div class="row"><label class="ix-f"><span>Detail</span><select data-pdv="d">${Object.entries(PD.DETAILS).map(([k, v]) => `<option value="${k}" ${st.d === k ? "selected" : ""}>${v.t}</option>`).join("")}</select></label></div>
<fieldset class="pd-toggles"><legend>Layers</legend>${PD.CATS.map(([c, t]) => `<label class="pd-tg pd-k-${c}"><input type="checkbox" data-pdl="${c}" ${st.off.has(c) ? "" : "checked"}> <span class="pd-sw"></span>${t}</label>`).join("")}</fieldset>
<figure class="figure pd-fig" tabindex="0" role="region" aria-label="Detail drawing">${PD.detailSvg(st.d, st.off, st.fail, "pv")}</figure>
<div class="row pd-fails" role="group" aria-label="Show a failure"><button class="btn sm ${st.fail ? "ghost" : "primary"}" data-pdf="" aria-pressed="${!st.fail}">Intended detail</button>${Object.entries(D.fails).map(([k, [t]]) => `<button class="btn sm ${st.fail === k ? "primary" : "ghost"}" data-pdf="${k}" aria-pressed="${st.fail === k}">${t}</button>`).join("")}</div>
<p class="pd-expl">${st.fail ? `<b>${D.fails[st.fail][0]}.</b> ${D.fails[st.fail][1]} <b>Remedy:</b> ${D.fails[st.fail][2]}` : "Intended detail: each control layer is continuous through the transition. Choose a failure above to see what a discontinuity does."}</p>`; };
document.addEventListener("change", (e) => { const t = e.target; if (!t.dataset) return; const host = t.closest("[data-pdx]");
  if (t.dataset.pdv) { vState.d = t.value; vState.fail = null; PD.renderViewer(host); setTimeout(() => { const n = host.querySelector('[data-pdv="d"]'); if (n) n.focus(); }, 0); }
  else if (t.dataset.pdl) { if (t.checked) vState.off.delete(t.dataset.pdl); else vState.off.add(t.dataset.pdl); PD.renderViewer(host); setTimeout(() => { const n = host.querySelector(`[data-pdl="${t.dataset.pdl}"]`); if (n) n.focus(); }, 0); } });
document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-pdf]"); if (!b) return; const host = b.closest("[data-pdx]"); vState.fail = b.dataset.pdf || null; PD.renderViewer(host); setTimeout(() => { const n = host.querySelector(`[data-pdf="${b.dataset.pdf}"]`); if (n) n.focus(); }, 0); });
const prevAfter = ARE.AFTER; ARE.AFTER = (h) => { if (prevAfter) prevAfter(h);
  document.querySelectorAll('[data-pdx="viewer"]').forEach(el => { const want = el.dataset.detail; if (want && PD.DETAILS[want] && !el.dataset.init) { vState.d = want; vState.fail = null; el.dataset.init = "1"; } PD.renderViewer(el); }); };

/* ---------- static colour key ---------- */
const keySvg = `<svg viewBox="0 0 660 70" role="img" aria-label="Colour key used in every detail: water control blue, air control red, thermal control yellow, vapour control purple dashed, structure grey, drainage paths cyan arrows, fasteners black, fire protection orange."><g class="dg-text" font-size="11">
${PD.CATS.map(([c, t], i) => `<g transform="translate(${10 + (i % 4) * 162},${i < 4 ? 20 : 50})"><rect width="18" height="12" y="-10" class="pd-key pd-k-${c}"/><text x="24">${t}</text></g>`).join("")}</g></svg>`;

/* ---------- lesson sections ---------- */
const en = L("pdd-envelope");
if (en) { en.body += `
<h3 id="pde-trace">Tracing control layers through transitions</h3>
<p>A wall section through the middle of a wall is the easy part. Envelopes fail at transitions: floor lines, the base of the wall, the roof edge, windows and penetrations. At each one, ask four questions. Where does the water control layer go, and does each piece lap over the one below it? Is the air barrier connected across the joint? Is the insulation continuous, or does something conductive cross it? Where will vapour go, and can the assembly dry? Then add structure, movement and fire: what holds the cladding up, where do the materials move differently, and does a rated separation stay continuous?</p>
<figure class="figure lfig" id="pde-key">${keySvg}<figcaption>The same colours are used in every detail in the app.</figcaption></figure>
<div class="pdx ix" data-pdx="viewer" data-detail="floor"></div>
<p><b>One material, several jobs.</b> A fluid-applied membrane on sheathing can be the water control layer, the air control layer and, depending on its permeance, part of the vapour control strategy. Mineral wool outside the sheathing is the thermal layer but lets water through to that membrane. Concrete is an air barrier but not a water control layer. Identify functions, not just materials.</p>
<p><b>Vapour control depends on the climate and the assembly.</b> With enough insulation outside the sheathing, the sheathing stays warm and a vapour-open interior may be appropriate in many climates; with all the insulation in the stud cavity, a cold-climate assembly usually needs more interior vapour control. Hot-humid climates reverse the drive for much of the year. Decide placement from the climate, the interior humidity and the materials' permeance, and use hygrothermal analysis where the risk is high.</p>`;
  en.mistakes = (en.mistakes || []).concat(["Treating each control function as a separate material.", "Detailing the field of the wall and leaving the transitions to the contractor.", "Placing a vapour barrier by a universal rule instead of by climate and assembly."]);
  en.minutes = Math.max(en.minutes || 0, 60); }
const rf = L("pdd-roofing");
if (rf) { rf.body += `
<h3 id="pdr-trans">Roof edges and the base of the wall</h3>
<p>The roof-to-wall joint has to join two systems built by different trades: the wall air barrier and the roof air/vapour control layer, the wall insulation and the roof insulation, the cladding drainage and the roof membrane. At the base of the wall, the cavity must drain out above grade, the air barrier must seal to the foundation, the slab edge needs a thermal break, and below grade the strategy changes from shedding rain to resisting soil moisture and, where groundwater is present, hydrostatic pressure.</p>
<div class="pdx ix" data-pdx="viewer" data-detail="parapet"></div>
<p><b>Dampproofing or waterproofing?</b> Dampproofing resists soil moisture without water pressure. Waterproofing resists water under hydrostatic pressure, needed where the water table or perched water can stand against the wall. Drainage at the footing reduces pressure but does not make dampproofing equivalent to waterproofing.</p>`;
  rf.mistakes = (rf.mistakes || []).concat(["Ending the roof membrane partway up the parapet without counterflashing.", "Leaving the roof and wall air barriers unconnected at the parapet.", "Using dampproofing where water can stand against the wall."]);
  rf.minutes = Math.max(rf.minutes || 0, 50); }
})();
