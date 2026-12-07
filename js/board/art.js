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
