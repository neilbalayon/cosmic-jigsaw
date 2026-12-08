/* Original SVG illustrations for cases with no real photo. Keyed by name, used by media() */
/* controls, legend, grid */
/* Original illustrations (inline SVG) for theories with no real photo */
const ART=(()=>{
const st=(n,seed)=>{let s=seed,o='';for(let i=0;i<n;i++){s=s*16807%2147483647;const x=s%400;s=s*16807%2147483647;const y=s%160;o+=`<circle cx="${x}" cy="${y}" r="${(s%3)/3+.4}" fill="#fff" opacity=".55"/>`}return o};
const W=(bg,inner,seed=3)=>`<svg viewBox="0 0 400 225" role="img" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif"><rect width="400" height="225" fill="${bg}"/>${seed?st(45,seed):''}${inner}</svg>`;
const T=(x,y,t,a='middle',c='#d8d6ea',s=11)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}">${t}</text>`;
const glow=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r*2.2}" fill="${c}" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r*1.5}" fill="${c}" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
return{
wars:W('#0a0a14',`<g transform="translate(100,95)"><rect x="-46" y="-30" width="92" height="66" rx="6" fill="#2a2440" stroke="#a98bff" stroke-width="2"/><path d="M-22 -30 v-18 a22 22 0 0 1 44 0 v18" fill="none" stroke="#a98bff" stroke-width="5"/>${T(0,16,'?','middle','#ffcf6b',40)}</g>
<g transform="translate(300,92)"><path d="M-70 0 H70" stroke="#c8cbe0" stroke-width="3"/><path d="M0 0 V60 M-20 60 h40" stroke="#c8cbe0" stroke-width="3"/><path d="M0 -8 L-6 0 h12z" fill="#c8cbe0"/>
<g transform="translate(-55,-6) rotate(-8)"><rect x="-22" y="-22" width="44" height="22" rx="3" fill="#ffcf6b"/>${T(0,-7,'leaders','middle','#1a1a2a',9)}</g>
<g transform="translate(52,20)"><rect x="-40" y="-28" width="80" height="28" rx="3" fill="#ff4f8b"/>${T(0,-16,'soldiers','middle','#1a1a2a',9)}${T(0,-5,'and citizens','middle','#1a1a2a',9)}</g></g>
${T(100,206,'The claim: a hidden secret')}${T(300,206,'The research: costs fall on others')}`,11),
idim:W('#07061a',`<g transform="translate(105,105)"><ellipse rx="44" ry="70" fill="none" stroke="#a98bff" stroke-width="3"/><ellipse rx="34" ry="58" fill="#a98bff" opacity=".18"/><ellipse rx="22" ry="42" fill="#c9b8ff" opacity=".22"/>
<g fill="#d8d6ea" opacity=".85"><circle cx="0" cy="-26" r="8"/><path d="M-9 -16 h18 l4 34 h-26z"/><path d="M-8 18 l-4 26 M8 18 l4 26" stroke="#d8d6ea" stroke-width="4"/></g></g>
<g transform="translate(295,100)" fill="none" stroke="#2fd6c3" stroke-width="1.4"><path d="M-80 -20 H80 M-80 0 H80 M-80 20 H80 M-60 -40 V40 M-20 -40 V40 M20 -40 V40 M60 -40 V40" opacity=".5"/>
${[-60,-20,20,60].map(x=>[-20,0,20].map(y=>`<circle cx="${x}" cy="${y}" r="4" stroke="#ffcf6b"/>`).join('')).join('')}</g>
${T(105,200,'The claim: a doorway')}${T(105,214,'to another dimension')}${T(295,200,'Physics: extra dimensions,')}${T(295,214,'if real, are tiny')}`,13),
ghost:W('#0a0a16',`<g transform="translate(105,110)"><path d="M-34 50 V-10 a34 34 0 0 1 68 0 V50 l-11 -10 l-11 10 l-12 -10 l-12 10 l-11 -10z" fill="#e8e6f5" opacity=".35"/><circle cx="-11" cy="-10" r="5" fill="#0a0a16"/><circle cx="11" cy="-10" r="5" fill="#0a0a16"/></g>
<g transform="translate(300,105)"><circle r="30" fill="none" stroke="#8a8fa8" stroke-width="3"/><path d="M0 0 L0 -26 M0 0 L23 13 M0 0 L-23 13" stroke="#8a8fa8" stroke-width="7" stroke-linecap="round"/>
<path d="M44 -22 q10 22 0 44 M58 -32 q15 32 0 64 M72 -42 q20 42 0 84" fill="none" stroke="#f0a8ff" stroke-width="2" opacity=".8"/></g>
${T(105,206,'The experience: a presence')}${T(300,206,'Measured: 19 Hz from a fan')}`,17),
demon:W('#08081a',`${glow(200,70,10,'#fff1c4')}
<g transform="translate(95,150)" fill="#2a2340" stroke="#f0a8ff" stroke-width="1.5"><path d="M0 -40 C-30 -60 -70 -50 -80 -20 C-55 -32 -30 -28 -12 -10Z"/><path d="M0 -40 C30 -60 70 -50 80 -20 C55 -32 30 -28 12 -10Z"/><ellipse cx="0" cy="-20" rx="10" ry="24"/></g>
<g transform="translate(305,150)"><ellipse cx="0" cy="-30" rx="22" ry="26" fill="#d8d6ea" opacity=".85"/><path d="M0 -4 V30" stroke="#d8d6ea" stroke-width="1.5"/><rect x="-6" y="28" width="12" height="10" fill="#9aa3b5"/></g>
<path d="M200 82 L120 120 M200 82 L290 120" stroke="#4a4a66" stroke-dasharray="3 4"/>
${T(95,212,'Read as: a spiritual being')}${T(305,212,'Usually found: a balloon')}`,19),
nde:W('#0b0d14',`<rect x="40" y="185" width="320" height="6" fill="#3a3f55"/><rect x="150" y="150" width="100" height="22" rx="4" fill="#4a5068"/><rect x="160" y="140" width="80" height="12" rx="6" fill="#c8cbe0"/>
<rect x="70" y="60" width="70" height="6" fill="#8a8fa8"/><rect x="260" y="60" width="70" height="6" fill="#8a8fa8"/><rect x="90" y="52" width="30" height="8" fill="#ffcf6b"/><rect x="280" y="52" width="30" height="8" fill="#2fd6c3"/>
<path d="M105 50 V22 M295 50 V22" stroke="#f0a8ff" stroke-dasharray="3 4"/>${T(200,24,'Images face the ceiling','middle','#f0a8ff')}
<path d="M40 120 h40 l8 -20 l10 40 l8 -30 l6 10 h40" fill="none" stroke="#9be15d" stroke-width="2"/>${T(200,212,'AWARE II: no patient named a hidden image')}`,0),
quantum:W('#070914',`${glow(40,112,7,'#ffcf6b')}<path d="M48 112 H130" stroke="#ffcf6b" stroke-width="2" stroke-dasharray="4 4"/>
<rect x="130" y="40" width="8" height="58" fill="#8a8fa8"/><rect x="130" y="106" width="8" height="12" fill="#8a8fa8"/><rect x="130" y="126" width="8" height="58" fill="#8a8fa8"/>
<rect x="142" y="84" width="22" height="16" rx="3" fill="#2fd6c3"/>${T(153,78,'detector','middle','#2fd6c3',9)}
<rect x="330" y="40" width="8" height="145" fill="#3a3f55"/>${[60,85,112,139,164].map((y,i)=>`<rect x="322" y="${y-5}" width="8" height="10" fill="#ffcf6b" opacity="${[.3,.6,1,.6,.3][i]}"/>`).join('')}
${T(200,212,"The 'observer' is a measuring device, not a mind")}`,23),
hangar:W('#0d0a12',`<path d="M0 170 L400 170 L400 225 L0 225Z" fill="#3a2a1e"/><path d="M60 170 V120 Q140 80 220 120 V170Z" fill="#4a4f63"/><rect x="110" y="135" width="60" height="35" fill="#1a1c28"/>
<ellipse cx="300" cy="80" rx="50" ry="12" fill="#9aa3b5"/><ellipse cx="300" cy="72" rx="22" ry="12" fill="#c9d2e3"/>${T(140,200,'Real: a secret test base')}${T(300,120,'Claimed: alien craft')}`,29),
docs:W('#0d0d14',`<g transform="rotate(-4 200 110)"><rect x="110" y="30" width="180" height="160" fill="#e9e3cf"/><rect x="130" y="52" width="140" height="6" fill="#9a927c"/><rect x="130" y="70" width="120" height="5" fill="#b8b09a"/><rect x="130" y="84" width="130" height="5" fill="#b8b09a"/><rect x="130" y="98" width="100" height="5" fill="#b8b09a"/>
<rect x="150" y="125" width="100" height="26" fill="none" stroke="#c0392b" stroke-width="3"/>${T(200,143,'TOP SECRET','middle','#c0392b',13)}</g>${T(200,214,'Unverifiable source, copied signature')}`,0),
hearing:W('#0c0c16',`<rect x="40" y="60" width="320" height="30" rx="4" fill="#3a2f28"/>${[80,140,200,260,320].map(x=>`<circle cx="${x}" cy="48" r="11" fill="#6b6f86"/>`).join('')}
<rect x="170" y="140" width="60" height="22" rx="3" fill="#3a2f28"/><circle cx="200" cy="126" r="12" fill="#c8cbe0"/><path d="M200 140 v-6" stroke="#c8cbe0"/>
<rect x="290" y="130" width="70" height="50" fill="#222536" stroke="#c0392b"/>${T(325,160,'CLASSIFIED','middle','#c0392b',9)}${T(200,210,'Sworn testimony, evidence out of sight')}`,0),
flares:W('#0a0a1a',`<path d="M0 200 L70 150 L130 175 L200 135 L270 170 L330 145 L400 190 L400 225 L0 225Z" fill="#1c1a26"/>${[70,120,170,220,270,320].map((x,i)=>glow(x,70+i*4,4,'#ffcf6b')).join('')}
${T(200,214,'Flares sink and vanish behind the ridge')}`,31),
lighthouse:W('#070a14',`<rect x="300" y="90" width="22" height="80" fill="#c8cbe0"/><rect x="296" y="80" width="30" height="12" fill="#3a3f55"/>${glow(311,86,6,'#fff1c4')}<path d="M311 86 L150 60 L150 112Z" fill="#fff1c4" opacity=".12"/>
${[40,70,100,130,170,200].map((x,i)=>`<path d="M${x} 190 L${x+14} 120 L${x+28} 190Z" fill="#14301f"/>`).join('')}${T(200,214,'A flashing light seen through the trees')}`,37),
web:W('#141014',`<rect x="30" y="25" width="340" height="170" fill="#5a4128"/>${[[70,60],[190,50],[310,70],[110,150],[250,140],[330,160]].map(p=>`<rect x="${p[0]-24}" y="${p[1]-16}" width="48" height="32" fill="#e9e3cf"/><circle cx="${p[0]}" cy="${p[1]-16}" r="4" fill="#c0392b"/>`).join('')}
<path d="M70 44 L190 34 L310 54 M70 44 L110 134 L250 124 L330 144 M190 34 L250 124" stroke="#c0392b" stroke-width="1.5" fill="none"/>${T(200,214,'Separate events, joined by string')}`,0),
podcast:W('#0c0b14',`<rect x="80" y="50" width="40" height="80" rx="20" fill="#3a3f55" stroke="#9aa3b5"/><path d="M64 110 a36 36 0 0 0 72 0 M100 146 v24 M80 170 h40" stroke="#9aa3b5" stroke-width="3" fill="none"/>
${[220,265,310,355].map((x,i)=>`<g opacity=".7"><circle cx="${x}" cy="${80-i*4}" r="${12+i*2}" fill="none" stroke="#a98bff" stroke-dasharray="3 3"/><path d="M${x-10} ${100} h20 l4 ${50+i*8} h-28z" fill="none" stroke="#a98bff" stroke-dasharray="3 3"/></g>`).join('')}${T(200,212,'Described on air, never shown')}`,41),
starseed:W('#060718',`<path d="M0 225 Q200 160 400 225Z" fill="#1d4f8a"/><circle cx="120" cy="170" r="6" fill="#ffcf6b"/><path d="M120 164 L320 50" stroke="#ffcf6b" stroke-width="1.5" stroke-dasharray="4 4"/>
${[[310,45],[325,55],[318,62],[330,40],[300,58],[322,48],[312,70]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2.4" fill="#cfe3ff"/>`).join('')}${T(320,90,'a far star cluster','middle','#cfe3ff',10)}${T(200,214,'A story of origin that cannot be checked')}`,43),
fleet:W('#05060f',`${glow(330,60,22,'#cfcfcf')}${[[90,120],[140,100],[190,130],[240,110]].map(p=>`<path d="M${p[0]} ${p[1]} l30 6 l-30 6 l6 -6z" fill="none" stroke="#5b8cff" stroke-dasharray="3 3"/>`).join('')}${T(200,212,'A fleet no telescope has recorded')}`,47),
projector:W('#070812',`<rect x="40" y="170" width="60" height="30" fill="#3a3f55"/><path d="M100 178 L330 40 L350 90 L100 190Z" fill="#5b8cff" opacity=".12"/>
<ellipse cx="335" cy="64" rx="34" ry="10" fill="none" stroke="#9aa3b5" stroke-dasharray="4 3"/>${T(200,214,'Light in clear air needs a screen to show')}`,53),
ship:W('#081018',`<path d="M0 160 H400 V225 H0Z" fill="#0f2a3d"/><g opacity=".85"><path d="M60 150 L320 150 L300 170 L80 170Z" fill="#6b7280"/><rect x="140" y="120" width="70" height="30" fill="#6b7280"/><rect x="170" y="100" width="12" height="20" fill="#6b7280"/></g>
<rect x="220" y="95" width="120" height="80" fill="#081018" opacity=".7"/>${T(200,212,'Legend: made invisible. Record: demagnetised')}`,59),
bell:W('#0b0d16',`<path d="M120 60 Q120 40 140 40 L160 40 Q180 40 180 60 L195 150 H105Z" fill="#7a6a4f" stroke="#c9b48a"/><rect x="100" y="150" width="100" height="10" fill="#c9b48a"/>
<path d="M240 160 L270 120 L300 140 L330 110 L380 160Z" fill="#dfe8f5"/><path d="M230 170 H390" stroke="#9fc7ff"/>${T(150,190,'The legend')}${T(310,190,'Antarctica: mapped, not besieged')}`,61),
radar:W('#0a0d14',`<circle cx="200" cy="110" r="80" fill="none" stroke="#2fd6c3" opacity=".35"/><circle cx="200" cy="110" r="50" fill="none" stroke="#2fd6c3" opacity=".35"/><path d="M200 110 L270 70" stroke="#2fd6c3"/>
<path d="M120 60 h16 M128 52 v16" stroke="#ff4f8b" stroke-width="3"/><path d="M60 190 L128 60" stroke="#ff4f8b" stroke-dasharray="4 3"/><rect x="40" y="185" width="40" height="14" fill="#3a3f55"/>${T(200,214,'Airspace closed: a drone and a laser dispute')}`,67),
contrail:W('#4a7bb0',`<path d="M40 60 L330 100" stroke="#fff" stroke-width="7" opacity=".85" stroke-linecap="round"/><path d="M330 100 l26 4 l-8 -10 z M330 100 l-4 12 l10 -6z" fill="#e6edf5"/>
${T(200,170,'Water vapour from engines freezing into ice crystals','middle','#0a1a2a',12)}`,0),
antenna:W('#0b1020',`<path d="M0 190 H400 V225 H0Z" fill="#2a3a2a"/>${[...Array(12)].map((_,i)=>`<g transform="translate(${40+i*28},150)"><path d="M0 40 V0 M-8 6 L8 6 M-8 16 L8 16" stroke="#9aa3b5" stroke-width="2"/></g>`).join('')}
<path d="M80 140 Q200 20 320 140" fill="none" stroke="#a98bff" stroke-dasharray="4 4"/>${T(200,40,'ionosphere, 80 km and up','middle','#a98bff',10)}${T(200,214,'Research antennas in Alaska')}`,71),
ring:W('#06080f',`<ellipse cx="140" cy="110" rx="100" ry="60" fill="none" stroke="#2fd6c3" stroke-width="5"/>${glow(140,50,5,'#ffcf6b')}
<g transform="translate(320,100)"><circle r="34" fill="#ffcf6b"/><circle cx="-10" cy="-6" r="5" fill="#0b0b1a"/><circle cx="10" cy="-6" r="5" fill="#0b0b1a"/><path d="M-14 10 q14 12 28 0" stroke="#0b0b1a" stroke-width="3" fill="none"/></g>${T(140,200,'A particle collider')}${T(320,160,'Memory fills gaps')}`,73),
atlantis:W('#06192b',`<path d="M0 70 H400" stroke="#5aa0d8" opacity=".5"/><g fill="#2f5a7a">${[90,130,170,210,250,290].map((x,i)=>`<rect x="${x}" y="${120-(i%3)*14}" width="26" height="${60+(i%3)*14}"/>`).join('')}<path d="M180 106 l20 -24 l20 24z"/></g>
<path d="M0 185 Q100 170 200 188 T400 180 V225 H0Z" fill="#0d2a1a"/>${T(200,214,'A story from Plato; the sea floor is mapped')}`,0),
orion:W('#060716',`${glow(150,40,4,'#cfe3ff')}${glow(200,55,4,'#cfe3ff')}${glow(250,64,4,'#cfe3ff')}<path d="M0 225 V170 H400 V225Z" fill="#c9a36a"/>
<path d="M120 170 l40 -46 l40 46z M190 170 l34 -40 l34 40z M260 170 l20 -24 l20 24z" fill="#a8844c"/>${T(200,212,'Three kings, about 70 years, no single plan')}`,79),
nazca:W('#b98a5c',`<g fill="none" stroke="#f2dcc0" stroke-width="3" stroke-linecap="round"><path d="M120 120 l-40 -40 M120 120 l60 -10 l20 -30 l10 40 l50 10 l-40 20 l10 50 l-40 -30 l-30 20z"/><path d="M20 200 L380 150"/></g>${T(200,214,'Made by moving dark stones off pale ground','middle','#2a1a0a')}`,0),
dome:W('#0e0e18',`<path d="M120 170 V110 H280 V170Z" fill="#c8cbe0"/><path d="M150 110 a50 50 0 0 1 100 0Z" fill="#9aa3b5"/><rect x="196" y="40" width="8" height="22" fill="#9aa3b5"/>${[135,165,195,225,255].map(x=>`<rect x="${x}" y="125" width="10" height="45" fill="#3a3f55"/>`).join('')}
${T(200,200,'Every one has a known architect')}`,83),
triangle:W('#08223a',`<path d="M80 60 L330 90 L180 190Z" fill="none" stroke="#ffcf6b" stroke-dasharray="6 5" stroke-width="2"/>${[[150,100],[200,120],[240,110],[180,150],[270,100],[130,80]].map(p=>`<path d="M${p[0]} ${p[1]} l10 0 l-2 4 h-6z" fill="#c8cbe0"/>`).join('')}
${T(80,52,'Miami','middle','#c8cbe0',10)}${T(330,82,'Bermuda','middle','#c8cbe0',10)}${T(180,206,'Puerto Rico','middle','#c8cbe0',10)}`,0),
crystal:W('#0c0816',`<circle cx="200" cy="100" r="62" fill="#a98bff" opacity=".18" stroke="#c9b8ff"/><ellipse cx="200" cy="92" rx="30" ry="8" fill="#9aa3b5"/><ellipse cx="200" cy="86" rx="14" ry="8" fill="#c9d2e3"/>
<path d="M160 162 h80 l-10 18 h-60z" fill="#5a4128"/>${T(200,208,'Prophecies are matched to events afterwards')}`,89),
calendar:W('#14100a',`<circle cx="200" cy="100" r="70" fill="none" stroke="#d9a066" stroke-width="6"/><circle cx="200" cy="100" r="50" fill="none" stroke="#d9a066" stroke-dasharray="6 6"/>
${T(200,96,'13.0.0.0.0','middle','#ffcf6b',16)}${T(200,116,'a new count begins','middle','#d9a066',10)}${T(200,206,'21 December 2012: a rollover, not an end')}`,0),
moth:W('#05050b',`${[150,250].map(x=>glow(x,100,7,'#ff3b3b')).join('')}<path d="M60 150 Q200 90 340 150" fill="none" stroke="#2a2a3a" stroke-width="10"/>${T(200,200,'Red eye-shine in the headlights')}`,0),
ranch:W('#0c0f1c',`<path d="M0 180 H400 V225 H0Z" fill="#3a2f1e"/><path d="M150 180 V140 L190 115 L230 140 V180Z" fill="#5a4128"/><path d="M290 180 V120 M290 120 h20" stroke="#9aa3b5" stroke-width="3"/><rect x="304" y="114" width="12" height="10" fill="#9aa3b5"/>
${T(200,212,'Years of cameras, no clear evidence')}`,97),
eye:W('#0c0c16',`<rect x="40" y="40" width="140" height="130" fill="#e9e3cf"/><path d="M70 140 l30 -60 l30 60 M60 140 h90" stroke="#3a3f55" stroke-width="2" fill="none"/>
<rect x="220" y="40" width="140" height="130" fill="#1d3a52"/><rect x="250" y="100" width="80" height="50" fill="#9aa3b5"/><rect x="270" y="70" width="10" height="30" fill="#9aa3b5"/>${T(110,190,'The sketch')}${T(290,190,'The target')}`,0),
book:W('#0b0a14',`${[...Array(6)].map((_,i)=>`<rect x="${60+i*48}" y="${50+(i%2)*10}" width="36" height="${110-(i%2)*10}" fill="${['#a98bff','#2fd6c3','#ffcf6b','#ff8a3d','#9be15d','#f0a8ff'][i]}" opacity=".55"/>`).join('')}${T(200,200,'A cosmic library: beautiful, but never searchable')}`,101),
cycle:W('#0c0b16',`<circle cx="200" cy="100" r="62" fill="none" stroke="#f0a8ff" stroke-width="3" stroke-dasharray="10 8"/>${[0,1,2,3].map(i=>{const a=i*Math.PI/2;return `<circle cx="${200+62*Math.cos(a)}" cy="${100+62*Math.sin(a)}" r="9" fill="#c8cbe0"/>`}).join('')}${T(200,200,'Statements need dating before the search')}`,103),
rng:W('#080a12',`${[60,140,220,300].map(x=>`<rect x="${x}" y="40" width="44" height="30" rx="4" fill="#3a3f55"/>${T(x+22,60,'0101','middle','#2fd6c3',9)}`).join('')}<path d="M30 150 ${[...Array(36)].map((_,i)=>`L${30+i*10} ${150+((i*37)%23)-11}`).join(' ')}" fill="none" stroke="#ffcf6b"/>
${T(200,206,'Random data: patterns depend on where you look')}`,107),
multi:W('#05060f',`${[[90,90,48,'#2fd6c3'],[200,70,36,'#a98bff'],[300,110,56,'#ffcf6b'],[160,150,28,'#ff8a3d'],[250,170,22,'#9be15d']].map(b=>`<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="${b[3]}" opacity=".14" stroke="${b[3]}"/>`).join('')}${T(200,212,'Other universes, if they exist, are out of reach')}`,113),
forest:W('#03050a',`${[...Array(14)].map((_,i)=>`<path d="M${i*30} 200 l14 -${60+(i*29)%50} l14 ${60+(i*29)%50}z" fill="#0d1a12"/>`).join('')}${[[70,120],[180,95],[300,130],[350,90]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#ffcf6b" opacity=".6"/>`).join('')}
${T(200,30,'Everyone hides, no one calls out','middle','#9aa3b5')}${T(200,215,'A story-born answer to the Fermi paradox')}`,127),
bakunawa:W('#04101c',`<circle cx="290" cy="60" r="26" fill="#e9e3cf"/><path d="M0 190 Q100 170 200 190 T400 185 V225 H0Z" fill="#0b2a44"/>
<path d="M60 195 C90 120 160 110 210 140 C250 165 250 95 270 80" fill="none" stroke="#2fd6c3" stroke-width="14" stroke-linecap="round"/><circle cx="272" cy="78" r="4" fill="#ffcf6b"/>${T(200,214,'The serpent rises; the eclipse ends on schedule')}`,0),
atlasmyth:W('#0a0a16',`<circle cx="200" cy="72" r="46" fill="#1d2a52" stroke="#a98bff"/>${[[180,55],[205,48],[220,80],[190,92],[230,62]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#ffcf6b"/>`).join('')}<path d="M180 70 L205 48 L230 62" stroke="#ffcf6b" stroke-width=".8" fill="none"/>
<g fill="#c8b48a"><circle cx="200" cy="138" r="12"/><path d="M180 152 h40 l6 40 h-52z"/><path d="M176 156 L160 112 M224 156 L240 112" stroke="#c8b48a" stroke-width="8"/></g>${T(200,214,'He holds the heavens, not the Earth')}`,0),
turtle:W('#071222',`<ellipse cx="200" cy="150" rx="110" ry="38" fill="#2f5a3a"/><path d="M110 150 h180" stroke="#1d3a26" stroke-width="2"/><circle cx="318" cy="146" r="14" fill="#3f6b48"/>
<circle cx="200" cy="80" r="44" fill="#1d4f8a"/><path d="M175 70 q20 -14 40 4 q-10 16 -30 10z" fill="#3a7a4a"/>${T(200,214,'Orbit, not support, holds the world')}`,0),
tree:W('#060914',`<path d="M200 200 V70" stroke="#8a6a4a" stroke-width="12"/><path d="M200 120 Q140 90 90 60 M200 110 Q260 80 310 55 M200 200 Q150 210 110 222 M200 200 Q250 210 290 222" stroke="#8a6a4a" stroke-width="5" fill="none"/>
${[[90,55],[150,40],[200,30],[250,40],[310,50],[110,215],[290,215],[200,120],[60,100]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#9be15d" opacity=".35" stroke="#9be15d"/>`).join('')}`,0),
sunboat:W('#140c04',`${glow(200,70,20,'#ffcf6b')}<path d="M110 130 Q200 160 290 130 L280 120 Q200 140 120 120Z" fill="#c9a36a"/><path d="M110 130 L96 108 M290 130 L304 108" stroke="#c9a36a" stroke-width="5"/>
<path d="M0 170 Q100 160 200 172 T400 168 V225 H0Z" fill="#2a4a6a"/>${T(200,212,'Day and night come from Earth turning')}`,0),
cometomen:W('#05060f',`${glow(300,60,6,'#e6f4ff')}<path d="M300 60 L60 140" stroke="#bfe3ff" stroke-width="10" opacity=".25" stroke-linecap="round"/><path d="M300 60 L90 120" stroke="#e6f4ff" stroke-width="3" opacity=".6"/>
<path d="M0 200 h400 v25 H0Z" fill="#1a1a26"/>${[40,80,120].map(x=>`<rect x="${x}" y="175" width="28" height="25" fill="#2a2a3a"/>`).join('')}${T(200,214,'1910: the tail passed, nothing happened')}`,0),
bloodmoon:W('#07050c',`<circle cx="200" cy="100" r="58" fill="#8a2a1a"/><circle cx="182" cy="86" r="10" fill="#6b1f14"/><circle cx="220" cy="118" r="14" fill="#6b1f14"/>${T(200,200,"Red light: Earth's sunsets on the Moon")}`,0),
skyhigh:W('#0d2a4a',`<path d="M0 40 Q200 10 400 40" stroke="#9fc7ff" stroke-width="3" fill="none" stroke-dasharray="6 5"/><path d="M200 170 L215 44" stroke="#c8b48a" stroke-width="7" stroke-linecap="round"/>
<g fill="#e8d2b0"><circle cx="190" cy="150" r="10"/><path d="M178 162 h24 l6 40 h-36z"/></g><path d="M220 200 l12 -14 h24 l12 14z" fill="#8a6a4a"/>${T(200,215,'The sky lifted, then the stars appeared')}`,0),
rabbit:W('#060814',`<circle cx="200" cy="100" r="80" fill="#e9e6da"/><g fill="#a9a597"><ellipse cx="175" cy="70" rx="14" ry="26"/><ellipse cx="200" cy="66" rx="10" ry="22"/><ellipse cx="200" cy="120" rx="34" ry="24"/><circle cx="232" cy="134" r="12"/></g>${T(200,206,'Lava plains seen as a rabbit')}`,0),
sisters:W('#03040c',`${[[150,70],[180,60],[205,80],[230,65],[190,100],[220,105]].map(p=>glow(p[0],p[1],4,'#cfe3ff')).join('')}<circle cx="246" cy="92" r="1.6" fill="#cfe3ff" opacity=".6"/>${T(200,160,'Six easy to see; the seventh is the mystery','middle','#cfe3ff')}`,113),
vimana:W('#100a06',`<g transform="translate(200,95)"><path d="M-70 30 h140 l-14 18 h-112z" fill="#c9a36a"/><path d="M-50 30 V-6 h100 V30Z" fill="#a8844c"/><path d="M-30 -6 L0 -50 L30 -6Z" fill="#d9a066"/><path d="M-90 40 q-20 -10 -10 -30 M90 40 q20 -10 10 -30" stroke="#ffcf6b" fill="none"/></g>${T(200,206,'Flying chariots of the epics')}`,0),
wheels:W('#07070f',`<circle cx="200" cy="100" r="60" fill="none" stroke="#ffcf6b" stroke-width="3"/><ellipse cx="200" cy="100" rx="60" ry="22" fill="none" stroke="#ffcf6b" stroke-width="3"/>${[[150,60],[250,60],[150,140],[250,140]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#fff1c4"/>`).join('')}${T(200,206,'A wheel within a wheel')}`,0),
tunguska:W('#0e140c',`${[...Array(24)].map((_,i)=>{const a=i*Math.PI/12;return `<path d="M${200+30*Math.cos(a)} ${120+18*Math.sin(a)} L${200+110*Math.cos(a)} ${120+60*Math.sin(a)}" stroke="#5a4128" stroke-width="3"/>`}).join('')}${glow(200,40,10,'#ffcf6b')}${T(200,210,'Trees blown outward from one point in the air')}`,0),
cosmonaut:W('#07080f',`<circle cx="200" cy="96" r="54" fill="#d8d6ea"/><rect x="166" y="76" width="68" height="40" rx="16" fill="#1a1c28"/><text x="200" y="68" text-anchor="middle" fill="#c0392b" font-size="12" font-weight="700">CCCP</text>
<path d="M40 180 ${[...Array(32)].map((_,i)=>`L${40+i*10} ${180+((i*29)%13)-6}`).join(' ')}" stroke="#4a4a66" fill="none"/>`,0),
zodiac:W('#07070f',`<circle cx="200" cy="105" r="80" fill="none" stroke="#a98bff"/><circle cx="200" cy="105" r="56" fill="none" stroke="#a98bff" opacity=".5"/>${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return `<path d="M${200+56*Math.cos(a)} ${105+56*Math.sin(a)} L${200+80*Math.cos(a)} ${105+80*Math.sin(a)}" stroke="#a98bff"/>`}).join('')}${glow(200,105,8,'#ffcf6b')}`,0),
fullmoon:W('#05060e',`<circle cx="290" cy="60" r="30" fill="#e9e6da"/><rect x="60" y="110" width="160" height="90" fill="#2a2f45"/><path d="M130 130 h20 M140 120 v20" stroke="#ff4f8b" stroke-width="5"/>${[80,170,190].map(x=>`<rect x="${x}" y="160" width="14" height="14" fill="#ffcf6b" opacity=".6"/>`).join('')}${T(290,120,'Tides yes, people no','middle','#c8cbe0')}`,0),
wall:W('#0a1a12',`<path d="M0 0 H400 V225 H0Z" fill="#4a5a3a"/><path d="M20 160 Q80 120 140 140 T260 100 T380 120" stroke="#6b6b5a" stroke-width="2" fill="none"/>${T(200,200,'Long, but only metres wide','middle','#f0f0e0')}`,0),
freefall:W('#03050c',`<circle cx="200" cy="230" r="150" fill="#1d4f8a"/><path d="M60 120 Q200 30 340 120" stroke="#9aa3b5" stroke-dasharray="5 5" fill="none"/><g transform="translate(270,70)"><rect x="-14" y="-4" width="28" height="8" fill="#c8cbe0"/><rect x="-30" y="-10" width="12" height="20" fill="#5b8cff"/><rect x="18" y="-10" width="12" height="20" fill="#5b8cff"/></g>${T(200,40,'Orbiting = falling around Earth','middle','#c8cbe0')}`,0),
seasons:W('#05060f',`${glow(200,105,18,'#ffcf6b')}<ellipse cx="200" cy="105" rx="150" ry="50" fill="none" stroke="#4a4a66"/>${[[50,105,'Jun'],[350,105,'Dec']].map(p=>`<g transform="translate(${p[0]},${p[1]}) rotate(-23.5)"><circle r="14" fill="#1d4f8a"/><path d="M0 -22 V22" stroke="#c8cbe0"/></g>`).join('')}${T(200,200,'Tilt, not distance, makes the seasons')}`,0),
meteor:W('#04050c',`<path d="M330 40 L120 150" stroke="#fff1c4" stroke-width="2" opacity=".8"/>${glow(120,150,4,'#fff1c4')}<path d="M0 190 Q200 175 400 190 V225 H0Z" fill="#0b1a2a"/>${T(200,214,'A grain of dust burning up')}`,0),
icewall:W('#06101c',`<circle cx="200" cy="112" r="90" fill="#1d4f8a"/><circle cx="200" cy="112" r="90" fill="none" stroke="#eaf4ff" stroke-width="10"/><path d="M180 100 q20 -20 40 0 q-10 20 -30 12z" fill="#3a7a4a"/>
${[[30,40],[370,50],[40,190],[360,180]].map(p=>`<path d="M${p[0]-14} ${p[1]} q14 -12 28 0 q-14 10 -28 0z" fill="#3a5a3a" opacity=".6" stroke="#9be15d" stroke-dasharray="3 3"/>`).join('')}${T(200,218,'The claim: other lands beyond the wall')}`,0),
polarmap:W('#0b0f18',`<circle cx="200" cy="105" r="88" fill="#1d3a52" stroke="#c9b48a"/>${[0,1,2,3].map(i=>{const a=i*Math.PI/2+Math.PI/4;return `<path d="M200 105 L${200+80*Math.cos(a)} ${105+80*Math.sin(a)}" stroke="#1d3a52" stroke-width="0"/><ellipse cx="${200+44*Math.cos(a)}" cy="${105+44*Math.sin(a)}" rx="30" ry="24" fill="#c9b48a" opacity=".85"/>`}).join('')}
<path d="M200 15 V195 M110 105 H290" stroke="#0b2a44" stroke-width="5"/><circle cx="200" cy="105" r="9" fill="#111"/>${T(200,214,'Rupes Nigra: a black rock at the pole')}`,0),
byrdplane:W('#0a1220',`<path d="M0 170 L400 170 V225 H0Z" fill="#eaf4ff"/><path d="M260 60 h70 l10 6 h-90z M290 52 l8 14 M300 66 l-20 14" stroke="#9aa3b5" stroke-width="4" fill="#9aa3b5"/>
<path d="M30 170 q40 -30 80 0" fill="#3a7a4a" opacity=".45" stroke="#9be15d" stroke-dasharray="3 3"/>${T(200,214,'Feb 1947: Byrd was actually in Antarctica','middle','#1a1c28')}`,0),
adamu:W('#0b0a14',`<g transform="translate(120,110)">${[...Array(13)].map((_,i)=>{const y=-80+i*13,x=Math.sin(i*.75)*26;return `<line x1="${-x}" y1="${y}" x2="${x}" y2="${y}" stroke="#2fd6c3" stroke-width="2" opacity=".6"/><circle cx="${x}" cy="${y}" r="3.5" fill="#2fd6c3"/><circle cx="${-x}" cy="${y}" r="3.5" fill="#a98bff"/>`}).join('')}</g>
<g transform="translate(290,105)"><rect x="-58" y="-70" width="116" height="140" rx="14" fill="#a8844c"/>${[...Array(7)].map((_,i)=>`<path d="M${-44} ${-50+i*17} h12 l3 -5 l3 5 h10 l3 -5 l3 5 h14 l3 -5 l3 5 h10" stroke="#5a4128" stroke-width="2" fill="none"/>`).join('')}</g>${T(200,212,'Genes and myths: two different kinds of record')}`,0),
mteve:W('#08090f',`${[...Array(12)].map((_,i)=>`<circle cx="${40+i*29}" cy="40" r="5" fill="${i===5?'#f0a8ff':'#4a4a66'}"/>`).join('')}
<path d="M185 40 C185 90 120 110 100 170 M185 40 C185 100 200 120 200 170 M185 40 C190 90 300 120 300 170" stroke="#f0a8ff" stroke-width="2" fill="none"/>
${[...Array(12)].map((_,i)=>i===5?'':`<path d="M${40+i*29} 45 v${20+(i*7)%30}" stroke="#4a4a66" stroke-dasharray="3 3"/>`).join('')}${[100,200,300].map(x=>`<circle cx="${x}" cy="176" r="6" fill="#ffcf6b"/>`).join('')}${T(200,214,'One surviving maternal line, among many people')}`,0),
eden:W('#06140c',`<circle cx="200" cy="70" r="16" fill="#2fd6c3" opacity=".6"/><path d="M200 86 V110 M200 110 Q150 130 60 200 M200 110 Q180 150 150 210 M200 110 Q220 150 250 210 M200 110 Q250 130 340 200" stroke="#2fd6c3" stroke-width="4" fill="none" opacity=".8"/>
${[[90,80],[310,80],[60,130],[340,140],[130,60],[270,60]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="18" fill="#2f6b3a"/><rect x="${p[0]-2}" y="${p[1]+14}" width="4" height="14" fill="#5a4128"/>`).join('')}${T(200,216,'One river, four heads: two still unidentified')}`,0),
oneroot:W('#07100c',`<path d="M200 200 V120" stroke="#8a6a4a" stroke-width="8"/>${[[-90,40],[-50,20],[0,10],[50,20],[90,40]].map(p=>`<path d="M200 120 Q${200+p[0]*.5} ${90} ${200+p[0]} ${p[1]+20}" stroke="#8a6a4a" stroke-width="4" fill="none"/><circle cx="${200+p[0]}" cy="${p[1]+18}" r="14" fill="#2f6b3a"/>`).join('')}<path d="M200 200 q-30 10 -50 20 M200 200 q30 10 50 20" stroke="#8a6a4a" stroke-width="3"/>${T(200,218,'One tree, one root: a shared human origin')}`,0),
aryanmyth:W('#0f0c08',`<rect x="60" y="40" width="280" height="140" fill="#c9b48a" opacity=".85"/><path d="M80 150 Q140 90 200 120 T320 90" stroke="#8a6a4a" fill="none"/>${T(200,105,'ARYA','middle','#3a2a1e',30)}<path d="M60 40 L340 180" stroke="#c0392b" stroke-width="3" opacity=".8"/>${T(200,206,'A word for a language, twisted into a myth')}`,0),
bloodline:W('#0a0a12',`<g stroke="#9aa3b5" stroke-width="2" fill="none"><path d="M200 40 V80 M120 80 H280 M120 80 V120 M200 80 V120 M280 80 V120"/></g>${[[200,36],[120,126],[200,126],[280,126]].map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="12" fill="${i===3?'none':'#c8cbe0'}" stroke="${i===3?'#9be15d':'none'}" stroke-dasharray="3 3"/>`).join('')}${T(280,160,'claimed','middle','#9be15d',10)}${T(200,206,'No non-human DNA has ever been found')}`,0),
onefamily:W('#0b0a12',`${['#3b2219','#6b4430','#8d5a3b','#b27a55','#d6a37c','#f1c9a5'].map((c,i)=>`<circle cx="${70+i*52}" cy="70" r="18" fill="${c}"/><path d="M${70+i*52} 90 L200 160" stroke="#4a4a66"/>`).join('')}<circle cx="200" cy="166" r="9" fill="#ffcf6b"/>${T(200,206,'One species, 99.9% the same DNA')}`,0),
enoch:W('#120e08',`<path d="M70 50 h230 l30 20 v100 l-25 10 h-235 l-15 -15 v-100z" fill="#c9b48a"/><path d="M300 50 l-10 30 l40 -10" fill="#a8844c"/>${[...Array(7)].map((_,i)=>`<path d="M90 ${78+i*14} h${180-(i%3)*30}" stroke="#5a4128" stroke-width="3" stroke-dasharray="${6+i%3} 4"/>`).join('')}${T(200,212,'Read in the Dead Sea Scrolls, kept in Ethiopia')}`,0),
canon:W('#0e0b10',`${['#7a3b2e','#2f5a7a','#5a4128','#3a6a4a','#6b4f8a','#8a6a2a','#2a4a6a','#7a2e4a','#4a6a2a'].map((c,i)=>`<rect x="${60+i*31}" y="${60+(i%3)*6}" width="26" height="${110-(i%3)*6}" rx="2" fill="${c}"/><rect x="${64+i*31}" y="${80+(i%3)*6}" width="18" height="3" fill="#e8d2b0" opacity=".6"/>`).join('')}<path d="M50 172 h300" stroke="#8a6a4a" stroke-width="5"/>${T(200,208,'Churches still keep slightly different shelves')}`,0),
giants:W('#0c0b08',`<path d="M0 150 H400 V225 H0Z" fill="#4a3a28"/><g stroke="#e8e0cc" stroke-width="7" stroke-linecap="round" opacity=".85"><path d="M90 160 L300 160"/><path d="M140 145 v30 M170 145 v30 M200 145 v30"/></g><circle cx="320" cy="158" r="22" fill="#e8e0cc" opacity=".85"/>
<g fill="#c8cbe0"><circle cx="60" cy="120" r="7"/><rect x="55" y="128" width="10" height="22"/></g><path d="M20 40 L380 40" stroke="#c0392b" stroke-dasharray="6 6"/>${T(200,30,'Photoshop contest entry, shared as real','middle','#ff9f9f')}`,0),
vault:W('#0c0a08',`${[0,1,2,3,4].map(i=>`<path d="M${40+i*16} ${30+i*10} V${200-i*10} M${360-i*16} ${30+i*10} V${200-i*10}" stroke="#6b4f2a" stroke-width="10"/>`).join('')}${[...Array(8)].map((_,r)=>`<path d="M40 ${44+r*20} L120 ${70+r*12} M360 ${44+r*20} L280 ${70+r*12}" stroke="#c9b48a" stroke-width="3" opacity=".5"/>`).join('')}<rect x="180" y="90" width="40" height="80" fill="#ffcf6b" opacity=".2"/>${T(200,214,"'Secret' here meant private: open since 1881")}`,0),
voynich:W('#e9e1cc',`<g stroke="#3a6a2a" stroke-width="2" fill="#7aa35a" opacity=".85"><path d="M110 190 V110" fill="none"/><ellipse cx="90" cy="120" rx="22" ry="10"/><ellipse cx="130" cy="110" rx="22" ry="10"/><circle cx="110" cy="80" r="18" fill="#c46a5a"/><path d="M100 190 q-20 10 -30 20 M120 190 q20 10 30 20" fill="none" stroke="#8a6a4a"/></g>
${[...Array(8)].map((_,i)=>`<path d="M200 ${50+i*18} ${[...Array(9)].map((__,j)=>`q5 -8 10 0 t8 0`).join(' ')}" stroke="#4a3a28" stroke-width="1.6" fill="none"/>`).join('')}`,0),
library:W('#0f0b06',`${[0,1,2].map(r=>[...Array(10)].map((_,i)=>`<circle cx="${70+i*29}" cy="${60+r*50}" r="11" fill="#c9b48a" stroke="#8a6a4a"/>`).join('')).join('')}${[0,1,2].map(r=>`<path d="M50 ${74+r*50} H350" stroke="#6b4f2a" stroke-width="5"/>`).join('')}${T(200,214,'Lost slowly, over centuries')}`,0),
necro:W('#0b0808',`<rect x="130" y="40" width="140" height="150" rx="6" fill="#4a2a20" stroke="#8a5a3a" stroke-width="3"/><circle cx="200" cy="115" r="30" fill="none" stroke="#c9b48a" stroke-width="2"/><path d="M200 85 V145 M170 115 H230" stroke="#c9b48a"/>${T(200,212,'Invented by a horror writer in 1922','middle','#c8cbe0')}`,0),
ark:W('#0a1424',`<path d="M0 160 Q50 150 100 160 T200 160 T300 160 T400 160 V225 H0Z" fill="#1e4a7a"/><path d="M140 150 H260 L245 172 H155Z" fill="#7a5230"/><rect x="170" y="128" width="60" height="22" fill="#9a6a3a"/><path d="M165 128 L200 112 L235 128Z" fill="#6b4422"/>${T(200,212,'To cover Everest: over 3 times all the ocean water')}`,2),
floodmyths:W('#08121e',`${[[80,90,'Noah'],[160,70,'Utnapishtim'],[250,95,'Manu'],[320,70,'Yu the Great'],[120,140,'Deucalion']].map(([x,y,t])=>`<circle cx="${x}" cy="${y}" r="5" fill="#ffcf6b"/>${T(x,y-10,t,'middle','#e8e6f5',10)}`).join('')}<path d="M0 175 Q100 165 200 175 T400 175 V225 H0Z" fill="#1e4a7a" opacity=".85"/>${T(200,212,'Sea level rose 120 m as the ice age ended')}`,4),
arkrock:W('#1a1612',`<path d="M0 150 L120 60 L220 120 L330 40 L400 110 V225 H0Z" fill="#3a3028"/><ellipse cx="200" cy="168" rx="90" ry="22" fill="#6b5640" stroke="#8a7050" stroke-width="2"/><path d="M118 168 Q200 150 282 168" stroke="#8a7050" fill="none"/>${T(200,212,'Mudflow and erosion can shape a "boat"')}`,0),
blacksea:W('#081626',`<rect x="0" y="120" width="170" height="105" fill="#2a6aa8"/><rect x="230" y="160" width="170" height="65" fill="#3a7a5a"/><path d="M170 120 L230 160 V225 H170Z" fill="#5a4a38"/><path d="M168 122 Q200 130 232 162" stroke="#9fd0ff" stroke-width="6" fill="none"/>${T(85,110,'Mediterranean')}${T(315,150,'Black Sea lake')}${T(200,212,'How far below? 30 m or 80 m: still debated')}`,2),
cometflood:W('#060a18',`${glow(320,45,7,'#cfe8ff')}<path d="M320 45 L200 5" stroke="#cfe8ff" stroke-width="3" opacity=".4"/><path d="M0 140 H400" stroke="#dfeaf5" stroke-width="16" opacity=".7"/><path d="M0 170 Q100 160 200 170 T400 170 V225 H0Z" fill="#1e4a7a"/>${T(200,212,'Younger Dryas cold snap: real. The comet: debated.')}`,5),
thirdeye:W('#0b0814',`<ellipse cx="200" cy="110" rx="120" ry="80" fill="#2a1e3a" stroke="#7a5aa8" stroke-width="2"/><path d="M200 32 V188" stroke="#7a5aa8" opacity=".5"/>${glow(200,118,9,'#f0a8ff')}<path d="M80 60 Q200 -10 320 60" stroke="#f0a8ff" fill="none" opacity=".25"/>${T(200,212,'Pea-sized, deep in the brain: makes melatonin')}`,6),
fluoride:W('#0a1018',`<path d="M90 60 H150 L142 180 H98Z" fill="#9fd0ff" opacity=".35" stroke="#cfe8ff"/><ellipse cx="270" cy="115" rx="80" ry="58" fill="#2a2a3a" stroke="#6a6a8a"/><circle cx="272" cy="120" r="5" fill="#f2f2f2"/>${T(272,100,'"brain sand"','middle','#e8e6f5',10)}${T(200,212,'Pineal calcification is common with age')}`,0),
dmt:W('#0a0612',`<ellipse cx="200" cy="105" rx="120" ry="78" fill="#1e1430" stroke="#5a3a7a"/>${[[170,90],[200,75],[230,90],[230,120],[200,135],[170,120]].map(([x,y],i,a)=>{const[n,m]=a[(i+1)%6];return`<line x1="${x}" y1="${y}" x2="${n}" y2="${m}" stroke="#f0a8ff" stroke-width="2"/>`}).join('')}<line x1="230" y1="120" x2="270" y2="140" stroke="#f0a8ff" stroke-width="2"/>${glow(270,140,4,'#ffcf6b')}${T(200,212,'Found in rat brains: its role is unknown')}`,8),
stonetape:W('#0d0c0b',`${[...Array(6)].map((_,r)=>[...Array(8)].map((_,i)=>`<rect x="${(r%2?-25:0)+i*50+2}" y="${20+r*28}" width="46" height="24" fill="#3a352e" stroke="#2a2620"/>`).join('')).join('')}<ellipse cx="200" cy="110" rx="26" ry="60" fill="#e8f0ff" opacity=".18"/><circle cx="200" cy="66" r="13" fill="#e8f0ff" opacity=".22"/>${T(200,212,'Named after a 1972 BBC ghost story')}`,0),
energyghost:W('#0a0d10',`<path d="M170 170 Q200 120 230 170" stroke="#ff8a5a" stroke-width="3" fill="none" opacity=".6"/>${[0,1,2,3].map(i=>`<path d="M${160+i*28} 140 q-8 -20 0 -40 t0 -40" stroke="#ff8a5a" fill="none" opacity=".35"/>`).join('')}<path d="M0 180 H400" stroke="#3a5a2a" stroke-width="10"/>${[60,110,300,350].map(x=>`<path d="M${x} 180 v-30 m0 10 l-10 -8 m10 0 l10 -10" stroke="#5aa35a" stroke-width="3"/>`).join('')}${T(200,212,'Energy disperses: heat, soil, plants')}`,0),
emf:W('#0b0b0f',`<rect x="140" y="50" width="70" height="120" rx="10" fill="#2a2a34" stroke="#6a6a8a"/>${[0,1,2,3,4].map(i=>`<circle cx="${155+i*10}" cy="70" r="4" fill="${i<4?'#ff5a5a':'#3a3a44'}"/>`).join('')}<rect x="250" y="90" width="50" height="70" rx="6" fill="#e6e2d6"/><rect x="265" y="105" width="6" height="16" fill="#222"/><rect x="280" y="105" width="6" height="16" fill="#222"/>${T(200,212,'Wall sockets spike the meter every time')}`,0),
hollow:W('#0b0b1a',`<g transform="translate(110,105)"><circle r="76" fill="#5a4128"/><circle r="64" fill="#0b0b1a"/>${glow(0,0,11,'#ffcf6b')}<rect x="-11" y="-80" width="22" height="20" fill="#0b0b1a"/><rect x="-11" y="60" width="22" height="20" fill="#0b0b1a"/></g>
<g transform="translate(290,105)"><circle r="76" fill="#7a5530"/><circle r="66" fill="#c0612b"/><circle r="48" fill="#e8892f"/><circle r="27" fill="#f2c14e"/><circle r="14" fill="#fff1b8"/></g>
${T(110,206,'The claim: hollow')}${T(290,206,'Measured: layered core')}`,5),
geo:W('#0b0b1a',`<g transform="translate(105,100)" fill="none" stroke="#4a4a66" stroke-dasharray="4 4"><circle r="72"/><circle r="38"/></g>
<g transform="translate(105,100)">${glow(0,0,8,'#4a90e2')}${glow(72,0,9,'#ffcf6b')}<circle cx="-27" cy="27" r="4" fill="#cfcfcf"/></g>
<g transform="translate(295,100)" fill="none" stroke="#4a4a66" stroke-dasharray="4 4"><circle r="26"/><circle r="46"/><circle r="72"/></g>
<g transform="translate(295,100)">${glow(0,0,11,'#ffcf6b')}<circle cx="18" cy="-18" r="3.5" fill="#d9a066"/><circle cx="-46" r="6" fill="#4a90e2"/><circle cx="51" cy="51" r="5" fill="#d1553b"/></g>
${T(105,206,'The claim: Earth-centred')}${T(295,206,'Measured: Sun-centred')}`,7),
knight:W('#05060f',`<path d="M-20 225 Q200 120 420 225Z" fill="#1d4f8a"/><path d="M-20 225 Q200 120 420 225" fill="none" stroke="#7fc3ff" stroke-width="3" opacity=".6"/>
<path d="M170 55 l46 -10 l30 20 l-12 26 l-40 7 l-26 -18z" fill="#1c1c22" stroke="#9a9aa8" stroke-width="1.5"/><path d="M190 60 l24 -4 l14 10 M188 78 l30 -3" stroke="#e0c26b" stroke-width="2" fill="none"/>
${T(200,120,'A lost thermal blanket, drifting in orbit after a 1998 spacewalk')}`,9),
nibiru:W('#0a0712',`${glow(300,120,14,'#4a90e2')}<path d="M300 106 a14 14 0 0 1 0 28" fill="#2f6b3a" opacity=".6"/>
<circle cx="95" cy="105" r="62" fill="#7a1f2a"/><circle cx="80" cy="90" r="62" fill="#a33a3a" opacity=".5"/>
<path d="M165 110 L270 118" stroke="#ff4f8b" stroke-width="2" stroke-dasharray="6 5"/><path d="M262 112 l12 6 l-12 6" fill="none" stroke="#ff4f8b" stroke-width="2"/>
${T(220,195,'Predicted for 2003, 2012, 2017 and more. It never came.','middle','#ffb6c9')}`,11),
nine:W('#06070f',`${glow(55,112,9,'#ffcf6b')}<ellipse cx="55" cy="112" rx="40" ry="34" fill="none" stroke="#4a90e2" stroke-width="1.5"/>
<ellipse cx="225" cy="112" rx="180" ry="58" fill="none" stroke="#2fd6c3" stroke-width="1.5" stroke-dasharray="6 5" transform="rotate(-8 225 112)"/>
<circle cx="392" cy="88" r="7" fill="#2fd6c3" opacity=".8"/>${T(370,70,'?','middle','#2fd6c3',16)}
${T(60,170,'Neptune\'s orbit','middle','#9cc4ff')}${T(240,200,'A possible distant planet. Testable, and still unconfirmed.')}`,13),
atlas:W('#05060d',`${glow(40,40,14,'#ffcf6b')}<path d="M10 120 Q220 170 400 80" fill="none" stroke="#4a4a66" stroke-dasharray="5 5"/>
<path d="M238 140 L400 175 L400 205 Z" fill="#7fd8ff" opacity=".18"/><path d="M238 140 L400 186 L400 194 Z" fill="#bfefff" opacity=".35"/>${glow(238,140,6,'#d9fbff')}
${T(250,60,'A comet from another star, 2025')}`,15),
pyramid:W('#f0b867',`<rect y="150" width="400" height="75" fill="#d79b4e"/>${glow(330,45,16,'#fff4cf')}
<path d="M40 150 L120 60 L200 150Z" fill="#c78a45"/><path d="M120 60 L200 150 L150 150Z" fill="#a8743a"/>
<path d="M170 150 L235 80 L300 150Z" fill="#cf9550"/><path d="M235 80 L300 150 L262 150Z" fill="#ae7a3e"/>
<path d="M290 150 L330 108 L370 150Z" fill="#c78a45"/><path d="M310 150 L60 205" stroke="#8a5a2a" stroke-width="3"/>
${[0,1,2,3,4].map(i=>`<circle cx="${120+i*18}" cy="${188-i*4}" r="3" fill="#5a3a1a"/>`).join('')}<rect x="98" y="186" width="16" height="9" fill="#8a5a2a"/>
${T(200,218,'Quarries, ramps, tools and workers\' towns survive at Giza','middle','#4a2c0e')}`,0),
roswell:W('#2b2d4a',`<rect y="170" width="400" height="55" fill="#8a6a45"/>
${[0,1,2].map(i=>`<ellipse cx="${200+i*14-14}" cy="${30+i*8}" rx="12" ry="15" fill="#e8e3d4"/>`).join('')}<path d="M200 50 L200 170" stroke="#ccc" stroke-width="1"/>
${[0,1,2].map(i=>`<path d="M200 ${80+i*32} l14 10 l-14 10 l-14 -10z" fill="#c7cbd6" stroke="#fff" stroke-width=".8"/>`).join('')}
${T(200,200,'Project Mogul: balloons trailing foil radar reflectors, 1947','middle','#fff3d6')}`,17),
electric:W('#08060f',`<g transform="translate(110,110)"><circle r="70" fill="#ff8a3d"/><circle r="52" fill="#ffb347"/><circle r="26" fill="#fff1b8"/></g>${T(110,114,'fusion core','middle','#7a3a00')}
${[0,1,2].map(i=>`<path d="M185 ${92+i*12} L300 ${92+i*12}" stroke="#2fd6c3" stroke-dasharray="3 6" stroke-width="2"/>`).join('')}
<rect x="305" y="80" width="70" height="56" rx="8" fill="#1b3a4a" stroke="#2fd6c3"/>${T(340,112,'detector','middle','#bff')}
${T(200,205,'Neutrinos from the Sun\'s core arrive at the rate fusion predicts')}`,19),
sim:W('#020a06',`${[...Array(9)].map((_,i)=>`<path d="M${i*50} 225 L200 110" stroke="#1f8a4c" stroke-width="1"/>`).join('')}${[0,1,2,3,4].map(i=>`<path d="M0 ${130+i*i*5+i*10} H400" stroke="#1f8a4c" stroke-width="1"/>`).join('')}
${[0,1,2,3,4,5].map(i=>T(20+i*64,30+((i*37)%60),'01101','start','#3ddc84',12)).join('')}<rect x="175" y="60" width="50" height="50" fill="none" stroke="#3ddc84" stroke-width="1.5"/><path d="M175 60 l14 -12 h50 l-14 12 M239 48 v50 l-14 12" fill="none" stroke="#3ddc84" stroke-width="1.5"/>`,0),
anyone:W('#060814',`<path d="M0 225 L0 185 Q200 165 400 185 L400 225Z" fill="#11131f"/>
<g transform="translate(90,170)"><path d="M-40 -60 Q0 -10 40 -60" fill="none" stroke="#c8cbe0" stroke-width="5"/><path d="M0 -38 L0 15 M-15 15 h30" stroke="#c8cbe0" stroke-width="4"/><path d="M0 -38 L20 -85" stroke="#c8cbe0" stroke-width="2"/></g>
<path d="M115 80 Q220 40 300 70" fill="none" stroke="#2fd6c3" stroke-dasharray="4 6" stroke-width="2"/>${glow(320,70,16,'#4a7bd8')}<circle cx="320" cy="70" r="16" fill="none" stroke="#9be15d" stroke-width="2" opacity=".6"/>
${T(200,212,'Listening, and reading planet atmospheres. No answer yet.')}`,21),
anunnaki:W('#6b5236',`<rect x="20" y="15" width="360" height="195" rx="6" fill="#8a6c48" stroke="#5a4428" stroke-width="3"/>
<g fill="#a9875c" stroke="#5a4428" stroke-width="2"><path d="M200 70 L100 60 L110 75 L95 85 L112 95 L100 108 L185 110Z"/><path d="M200 70 L300 60 L290 75 L305 85 L288 95 L300 108 L215 110Z"/>
<rect x="180" y="62" width="40" height="110" rx="6"/><circle cx="200" cy="48" r="16"/><path d="M186 40 L200 14 L214 40Z"/><path d="M190 58 Q200 82 210 58" fill="#7a5c38"/><rect x="186" y="172" width="10" height="26"/><rect x="204" y="172" width="10" height="26"/></g>
${[0,1,2,3].map(i=>`<path d="M100 ${70+i*10} h80 M220 ${70+i*10} h80" stroke="#5a4428" stroke-width="1"/>`).join('')}
${T(200,206,'Styled after Mesopotamian reliefs','middle','#2e2010',11)}`,0),
reptile:W('#0c0f0c',`<path d="M110 225 L135 150 Q200 128 265 150 L290 225Z" fill="#15161c"/><path d="M190 150 L200 225 L210 150Z" fill="#e8e8e8"/><path d="M196 152 L200 200 L204 152Z" fill="#7a1f2a"/>
<ellipse cx="200" cy="95" rx="42" ry="52" fill="#4f7a3a"/><path d="M168 120 Q200 160 232 120" fill="#3f6a2f"/>
${[...Array(14)].map((_,i)=>`<circle cx="${170+(i*23)%60}" cy="${60+(i*17)%70}" r="2.5" fill="#3a5a2a"/>`).join('')}
<ellipse cx="183" cy="88" rx="10" ry="7" fill="#ffd23f"/><ellipse cx="183" cy="88" rx="2" ry="7" fill="#111"/><ellipse cx="217" cy="88" rx="10" ry="7" fill="#ffd23f"/><ellipse cx="217" cy="88" rx="2" ry="7" fill="#111"/>`,0),
grey:W('#0a0b12',`<path d="M120 225 Q130 170 200 165 Q270 170 280 225Z" fill="#6e7480"/><rect x="190" y="140" width="20" height="30" fill="#8a909c"/>
<path d="M200 25 C140 25 120 80 140 120 C155 150 185 165 200 168 C215 165 245 150 260 120 C280 80 260 25 200 25Z" fill="#9aa1ad"/>
<path d="M150 92 C160 72 185 78 190 100 C185 112 160 112 150 92Z" fill="#050507"/><path d="M250 92 C240 72 215 78 210 100 C215 112 240 112 250 92Z" fill="#050507"/>
<ellipse cx="168" cy="88" rx="5" ry="3" fill="#fff" opacity=".35"/><ellipse cx="232" cy="88" rx="5" ry="3" fill="#fff" opacity=".35"/><path d="M194 135 h12" stroke="#6e7480" stroke-width="2"/>`,23),
abduct:W('#0d0f1f',`<rect x="250" y="25" width="90" height="80" fill="#1a2040" stroke="#3a4170" stroke-width="4"/>${glow(295,55,10,'#e8ecff')}<path d="M295 25 v80 M250 65 h90" stroke="#3a4170" stroke-width="3"/>
<rect x="30" y="20" width="70" height="150" fill="#05060c" stroke="#2a2f50" stroke-width="3"/>${[0,1].map(i=>`<ellipse cx="${55+i*22}" cy="70" rx="10" ry="13" fill="#262a40"/><path d="M${45+i*22} 165 L${55+i*22} 84 L${65+i*22} 165Z" fill="#262a40"/>`).join('')}
<rect x="120" y="140" width="250" height="40" rx="6" fill="#2a2f50"/><path d="M140 140 Q250 110 360 140Z" fill="#3a4170"/><circle cx="345" cy="130" r="12" fill="#c9a98a"/>
${T(200,207,'Sleep paralysis often brings a sense of presences in the room','middle','#c8cbe0')}`,0),
nordic:W('#070a16',`<ellipse cx="290" cy="80" rx="85" ry="20" fill="#9aa3b5"/><ellipse cx="290" cy="70" rx="38" ry="22" fill="#c9d2e3"/><ellipse cx="290" cy="90" rx="70" ry="6" fill="#ffe9a8" opacity=".5"/>
<g transform="translate(130,0)"><path d="M-28 225 L-22 110 Q0 98 22 110 L28 225Z" fill="#d8dce8"/><rect x="-6" y="88" width="12" height="16" fill="#e9c8a8"/><ellipse cx="0" cy="70" rx="17" ry="21" fill="#e9c8a8"/><path d="M-18 70 Q-20 40 0 44 Q20 40 18 70 L22 100 L14 76 L-14 76 L-22 100Z" fill="#f2d675"/><path d="M-22 150 h44" stroke="#9aa3b5" stroke-width="3"/></g>`,25),
sirius:W('#04050c',`${glow(170,105,30,'#cfe3ff')}<path d="M170 35 L170 175 M100 105 L240 105" stroke="#e8f2ff" stroke-width="1.5" opacity=".7"/>
<ellipse cx="200" cy="105" rx="150" ry="45" fill="none" stroke="#4a4a66" stroke-dasharray="4 5" transform="rotate(-12 200 105)"/><circle cx="345" cy="72" r="4" fill="#fff"/>
${T(345,60,'Sirius B','middle','#fff')}${T(170,200,'Sirius A, a young hot star, with its white dwarf companion')}`,27),
arct:W('#0a0714',`${glow(320,85,48,'#ff8a3d')}<g transform="translate(120,0)" opacity=".85"><ellipse cx="0" cy="70" rx="20" ry="25" fill="#6fd3ff"/><path d="M-30 225 L-22 105 Q0 92 22 105 L30 225Z" fill="#6fd3ff"/><ellipse cx="0" cy="140" rx="70" ry="110" fill="#6fd3ff" opacity=".08"/></g>
${T(320,170,'Arcturus: an old red giant','middle','#ffcf9c')}${T(200,215,'Channeled beings: described, never observed','middle','#bdeeff')}`,29),
tallman:W('#0b0c10',`<rect y="190" width="400" height="35" fill="#1a1c22"/><g transform="translate(120,0)"><ellipse cx="0" cy="45" rx="15" ry="20" fill="#eef0f5"/><path d="M-16 190 L-14 70 Q0 62 14 70 L16 190Z" fill="#eef0f5"/><path d="M-14 75 L-30 150 M14 75 L30 150" stroke="#eef0f5" stroke-width="6"/><ellipse cx="-6" cy="42" rx="4" ry="6" fill="#222"/><ellipse cx="6" cy="42" rx="4" ry="6" fill="#222"/></g>
<g transform="translate(285,0)" fill="#6fae4a"><path d="M-18 60 L18 60 L0 92Z"/><ellipse cx="-11" cy="66" rx="6" ry="8" fill="#1d3a12"/><ellipse cx="11" cy="66" rx="6" ry="8" fill="#1d3a12"/><path d="M-8 92 L-12 190 L12 190 L8 92Z"/><path d="M-8 100 L-45 125 L-30 85 M8 100 L45 125 L30 85" fill="none" stroke="#6fae4a" stroke-width="5"/></g>`,31),
vrillon:W('#1a1410',`<rect x="80" y="30" width="240" height="160" rx="16" fill="#6b4a2a"/><rect x="100" y="45" width="165" height="125" rx="20" fill="#0d1a12"/>
${[...Array(60)].map((_,i)=>`<rect x="${105+(i*37)%155}" y="${52+(i*53)%110}" width="6" height="2" fill="#9fd" opacity=".35"/>`).join('')}
<path d="M110 108 ${[...Array(15)].map((_,i)=>`L${118+i*10} ${108+((i%2)?-1:1)*(6+(i*7)%22)}`).join(' ')}" fill="none" stroke="#ffcf6b" stroke-width="2"/>
<circle cx="292" cy="80" r="10" fill="#3a2a1a"/><circle cx="292" cy="115" r="10" fill="#3a2a1a"/><path d="M160 30 L130 0 M240 30 L270 0" stroke="#999" stroke-width="2"/>
${T(200,213,'5:10 pm, 26 November 1977: the sound was hijacked, the picture was not','middle','#f0e0c8')}`,0),
star:W('#060818',`<path d="M0 225 L0 175 Q90 150 170 172 Q260 140 400 170 L400 225Z" fill="#141a2e"/><ellipse cx="300" cy="120" rx="50" ry="10" fill="#b8c2e0" opacity=".2"/>
${glow(200,60,6,'#fff6d8')}<path d="M200 10 L200 150 M150 60 L250 60" stroke="#fff6d8" stroke-width="1.5" opacity=".8"/>
${T(200,205,'Explained as a planetary conjunction, a comet, or a symbol','middle','#c8cbe0',11)}`,33),
orbs:W('#070a1c',`<path d="M0 225 L0 190 Q120 175 220 188 Q320 170 400 186 L400 225Z" fill="#0e1124"/>
${glow(70,60,6,'#ffe6a8')}${glow(150,95,5,'#ff9c6b')}${glow(250,50,7,'#d8f0ff')}${glow(330,110,5,'#ffd27a')}
${[0,1,2,3,4,5].map(i=>`<circle cx="${200+i*14}" cy="${150-i*6}" r="1.8" fill="#fff"/>`).join('')}
${T(70,40,'balloon','middle','#ffe6a8',10)}${T(150,78,'lantern','middle','#ffb89c',10)}${T(250,30,'Venus','middle','#d8f0ff',10)}${T(330,92,'drone','middle','#ffd27a',10)}${T(300,160,'Starlink train','middle','#fff',10)}
${T(200,212,'Common sources of reported orbs','middle','#c8cbe0')}`,37),
gods:W('#2a2117',`<rect x="18" y="16" width="200" height="190" rx="6" fill="#8a6c48" stroke="#5a4428" stroke-width="3"/>
<g fill="#a9875c" stroke="#5a4428" stroke-width="2"><circle cx="118" cy="70" r="16"/><path d="M102 70 L40 58 L50 70 L38 80 L102 78Z"/><path d="M134 70 L196 58 L186 70 L198 80 L134 78Z"/>
<circle cx="118" cy="148" r="34" fill="none"/><circle cx="118" cy="148" r="20" fill="none"/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return`<path d="M${118+Math.cos(a)*20} ${148+Math.sin(a)*20} L${118+Math.cos(a)*34} ${148+Math.sin(a)*34}"/>`}).join('')}</g>
<path d="M232 110 h36" stroke="#e0c26b" stroke-width="2" stroke-dasharray="5 4"/><path d="M262 104 l8 6 l-8 6" fill="none" stroke="#e0c26b" stroke-width="2"/>
<g fill="none" stroke="#bcd4ff" stroke-width="2" stroke-dasharray="6 4"><ellipse cx="330" cy="112" rx="52" ry="14"/><path d="M300 106 Q330 70 360 106"/></g>
${T(118,222,'Ancient sacred symbols','middle','#f0e0c8')}${T(330,160,'The modern alien reading','middle','#bcd4ff')}`,0),
octo:W('#0a0d1e',`<path d="M0 225 L0 192 Q120 182 230 194 Q320 180 400 190 L400 225Z" fill="#0e1122"/>
${[...Array(9)].map((_,i)=>`<path d="M${150+i*6} 210 l2 -22 l3 22" fill="#141a2c"/>`).join('')}
<path d="M300 205 Q250 140 222 92" stroke="#8a90a8" stroke-width="1" stroke-dasharray="3 4" fill="none"/>
<ellipse cx="210" cy="70" rx="38" ry="30" fill="#1b1d2a" stroke="#5a5f78" stroke-width="1.5"/>
${[...Array(8)].map((_,i)=>{const x=182+i*8;return`<path d="M${x} 92 Q${x-10+(i%3)*8} 120 ${x+(i%2?6:-6)} 150" stroke="#2a2d40" stroke-width="5" fill="none" stroke-linecap="round"/>`}).join('')}
<circle cx="198" cy="64" r="5" fill="#c8cbe0" opacity=".8"/><circle cx="222" cy="64" r="5" fill="#c8cbe0" opacity=".8"/>
<circle cx="300" cy="205" r="3" fill="#ffd27a"/>${T(318,176,'tether?','start','#c8cbe0',10)}
${T(200,218,'A tethered inflatable octopus kite','middle','#c8cbe0')}`,41),
timespace:W('#06070f',`${glow(200,112,12,'#ffcf6b')}<ellipse cx="200" cy="112" rx="150" ry="62" fill="none" stroke="#4a4a66" stroke-dasharray="5 5"/>
${glow(60,130,7,'#4a90e2')}${T(60,160,'Earth, months ago','middle','#9cc4ff',10)}
${glow(300,60,7,'#4a90e2')}${T(318,42,'Earth, now','middle','#9cc4ff',10)}
<path d="M308 68 Q280 120 300 175" fill="none" stroke="#ff4f8b" stroke-width="2" stroke-dasharray="6 4"/>
<circle cx="300" cy="66" r="3" fill="#fff"/><path d="M294 172 l6 8 l6 -8" fill="none" stroke="#ff4f8b" stroke-width="2"/>
${T(300,195,'jump back in time, stay "still"','middle','#ffb6c9',10)}${T(220,214,'You would land where Earth used to be, or rather, nowhere fixed','middle','#c8cbe0',10)}`,43),
files:W('#14110d',`${[0,1,2].map(i=>`<g transform="translate(${70+i*22},${40+i*16}) rotate(${-6+i*5})"><rect width="190" height="130" rx="4" fill="${['#c9a86a','#d8b878','#e6c88a'][i]}" stroke="#8a6c3a"/><rect x="0" y="-12" width="70" height="14" rx="3" fill="${['#c9a86a','#d8b878','#e6c88a'][i]}" stroke="#8a6c3a"/></g>`).join('')}
<g transform="translate(118,78) rotate(4)"><rect x="20" y="20" width="150" height="10" fill="#8a6c3a" opacity=".5"/><rect x="20" y="40" width="120" height="8" fill="#8a6c3a" opacity=".4"/><rect x="20" y="56" width="135" height="8" fill="#8a6c3a" opacity=".4"/><rect x="20" y="72" width="90" height="8" fill="#111" opacity=".85"/>
<g transform="translate(60,105) rotate(-12)"><rect x="-6" y="-16" width="130" height="26" fill="none" stroke="#c0392b" stroke-width="3"/>${T(59,3,'DECLASSIFIED','middle','#c0392b',14)}</g></g>
${T(200,216,'Unanalysed files, many with renderings rather than photos','middle','#e8dcc4')}`,0),
epstein:W('#1a140e',`<rect x="10" y="10" width="380" height="185" rx="6" fill="#6b4e32"/>${[...Array(40)].map((_,i)=>`<circle cx="${20+(i*53)%360}" cy="${20+(i*37)%170}" r="1.2" fill="#4a3522"/>`).join('')}
<g transform="translate(40,40) rotate(-4)"><rect width="110" height="78" fill="#e6c88a" stroke="#8a6c3a"/>${T(55,32,'EPSTEIN','middle','#2a1d10',12)}${T(55,48,'FILES','middle','#2a1d10',12)}${T(55,66,'released 2025-26','middle','#5a4428',9)}</g>
<g transform="translate(250,36) rotate(5)"><rect width="110" height="78" fill="#e6c88a" stroke="#8a6c3a"/>${T(55,32,'UFO','middle','#2a1d10',12)}${T(55,48,'FILES','middle','#2a1d10',12)}${T(55,66,'from May 2026','middle','#5a4428',9)}</g>
<path d="M150 78 Q200 100 250 76" stroke="#c0392b" stroke-width="2" fill="none"/>${T(200,112,'timing','middle','#ffd8c8',10)}
<g transform="translate(150,128) rotate(-3)"><rect width="100" height="52" fill="#f5e27a"/>${T(50,22,'reptilian','middle','#3a2a00',11)}${T(50,36,'cult deal?','middle','#3a2a00',11)}</g>
<path d="M146 126 L254 184 M254 126 L146 184" stroke="#c0392b" stroke-width="3"/>${[[95,40],[305,36],[200,128]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#c0392b"/>`).join('')}
${T(200,214,'Real files, real timing, no evidence for the rumour','middle','#e8dcc4')}`,0),
megalith:W('#c9a26b',`<rect y="120" width="400" height="105" fill="#a67c4a"/><path d="M0 120 L120 120 L150 150 L400 150 L400 225 L0 225Z" fill="#8a6338"/>
<g><path d="M30 92 L250 92 L262 140 L42 140Z" fill="#d8b98a" stroke="#6b4e2a" stroke-width="2"/><path d="M250 92 L272 84 L284 132 L262 140Z" fill="#b8956a" stroke="#6b4e2a" stroke-width="2"/><path d="M30 92 L52 84 L272 84 L250 92Z" fill="#e8cfa4" stroke="#6b4e2a" stroke-width="2"/></g>
${[0,1,2].map(i=>`<g transform="translate(${70+i*14},${78})"><circle r="2.5" fill="#3a2a1a"/><path d="M0 2 v7" stroke="#3a2a1a" stroke-width="2"/></g>`).join('')}
${T(156,120,'1,650 tonnes, still in the quarry','middle','#3a2a1a',11)}
${[0,1,2].map(i=>`<path transform="translate(${300+i*30},170)" d="M0 0 h22 v8 h-7 v10 h7 v8 h-22 v-8 h7 v-10 h-7z" fill="#9aa0a6" stroke="#4a4f55"/>`).join('')}
${T(342,212,'identical modular blocks','middle','#2a1d10',10)}${T(156,212,'Baalbek-style quarry block','middle','#2a1d10',10)}`,0),
chariots:W('#16120c',`<path d="M60 40 Q130 28 200 44 L200 190 Q130 174 60 186Z" fill="#efe3c6" stroke="#8a7650" stroke-width="2"/><path d="M340 40 Q270 28 200 44 L200 190 Q270 174 340 186Z" fill="#f5ebd2" stroke="#8a7650" stroke-width="2"/>
<path d="M200 44 V190" stroke="#8a7650" stroke-width="2"/>
${[...Array(9)].map((_,i)=>`<rect x="78" y="${60+i*13}" width="${100-(i*17)%30}" height="4" fill="#b9a884"/><rect x="222" y="${60+i*13}" width="${96-(i*13)%28}" height="4" fill="#b9a884"/>`).join('')}
${[...Array(16)].map((_,i)=>T(70+(i*47)%270,58+(i*29)%120,'?','middle','#c0392b',14+(i%3)*4)).join('')}
${T(200,214,'"I had 238 question marks"','middle','#e8dcc4')}`,0),
moonin:W('#05080c',`<g transform="translate(110,105)"><circle r="76" fill="#8e8e94"/><circle r="64" fill="#05080c"/>
<g fill="none" stroke="#22d3d0" stroke-width="1.5" opacity=".8"><rect x="-34" y="-18" width="68" height="36" rx="4"/><path d="M-34 0 H34 M0 -18 V18 M-50 -40 L-34 -18 M50 -40 L34 -18 M-50 40 L-34 18 M50 40 L34 18"/></g>${T(0,4,'?','middle','#22d3d0',16)}</g>
<g transform="translate(290,105)"><circle r="76" fill="#9a9aa0"/><circle r="70" fill="#7a6a5e"/><circle r="30" fill="#c25a2e"/><circle r="24" fill="#e0782f"/><circle r="15" fill="#f2c14e"/></g>
<path d="M290 105 L360 80" stroke="#e6f4f5" stroke-width=".8"/>${T(362,78,'crust','start','#e6f4f5',9)}
<path d="M290 105 L352 120" stroke="#e6f4f5" stroke-width=".8" opacity=".7"/>${T(352,132,'mantle','start','#e6f4f5',9)}
${T(290,186,'core: solid inner, fluid outer','middle','#e6f4f5',9)}
${T(110,206,'The claim: a hollow spaceship','middle','#c8cbe0')}${T(290,206,'Measured (2011): a layered Moon','middle','#c8cbe0')}`,47),
mib:W('#101014',`<rect y="175" width="400" height="50" fill="#1e1f26"/><path d="M250 175 L262 140 L300 128 L360 128 L385 150 L395 175Z" fill="#050506"/><circle cx="280" cy="178" r="12" fill="#2a2a30"/><circle cx="365" cy="178" r="12" fill="#2a2a30"/>
${[0,1].map(i=>{const x=95+i*70;return`<g><path d="M${x-26} 200 L${x-22} 95 Q${x} 85 ${x+22} 95 L${x+26} 200Z" fill="#050506"/><path d="M${x-4} 95 L${x} 130 L${x+4} 95Z" fill="#eee"/><ellipse cx="${x}" cy="70" rx="15" ry="18" fill="#c9a98a"/><rect x="${x-24}" y="50" width="48" height="5" fill="#050506"/><rect x="${x-14}" y="34" width="28" height="18" fill="#050506"/><rect x="${x-12}" y="66" width="24" height="7" rx="2" fill="#050506"/></g>`}).join('')}`,35)
};})();
