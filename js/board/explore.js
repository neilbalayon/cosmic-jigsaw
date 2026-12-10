/* Case of the day, the timeline of when each idea began, and site stats */
(function(){
const openCase=i=>{if(window.openCasePage)window.openCasePage(i);else{go(i);scrollTo({top:0,behavior:'smooth'})}};

/* ---------- Case of the day: the same case for everyone on a given date ---------- */
const cod=document.getElementById('cod');
if(cod){const d=new Date(),key=d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
 let h=key;h=((h>>>16)^h)*0x45d9f3b;h=((h>>>16)^h)*0x45d9f3b;h=(h>>>16)^h;
 const i=Math.abs(h)%T.length,t=T[i],v=VOF(t),c=CATS[t.c];
 const day=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
 cod.innerHTML=`<div class="cod-k">Case of the day · ${day}</div><h3>${t.n}</h3><p>${t.claim}</p><div class="cod-m"><span style="color:${c.c}">${c.n}</span> · <b style="color:${v.c}">${v.n}</b></div><button type="button" class="cod-go">Read the case &rarr;</button>`;
 cod.hidden=false;cod.querySelector('.cod-go').addEventListener('click',()=>openCase(i))}

/* ---------- When each idea began ---------- */
function year(t){const w=String(t.w||'');let m;
 if(m=w.match(/(\d[\d,]*)\s*(BC|BCE)\b/i))return -parseInt(m[1].replace(/,/g,''));
 /* 'about 2,500 years ago' is rounded to the nearest century so it does not look falsely exact */
 const ago=n=>Math.round((new Date().getFullYear()-n)/100)*100;
 if(m=w.match(/about ([\d,]+) years ago/i))return ago(parseInt(m[1].replace(/,/g,'')));
 if(m=w.match(/over ([\d,]+) years old/i))return ago(parseInt(m[1].replace(/,/g,'')));
 if(m=w.match(/(\d{1,2})(st|nd|rd|th) century/i))return (parseInt(m[1])-1)*100+50;
 if(m=w.match(/\b(1[0-9]{3}|20[0-9]{2})s?\b/))return parseInt(m[1]);
 if(m=w.match(/\b(\d{3,4}) AD\b|\bAD (\d{3,4})\b/))return parseInt(m[1]||m[2]);
 if(/Ancient Egypt/i.test(w))return -2500;if(/ancient Greek|Ancient Greece/i.test(w))return -500;
 if(/Ancient Rome/i.test(w))return -100;if(/Darwin/i.test(w))return 1859;if(/WWII/i.test(w))return 1944;
 return null}
const ERAS=[[-1e9,-1000,'Before 1000 BC'],[-1000,1000,'1000 BC to AD 1000'],[1000,1800,'1000 to 1799'],[1800,1900,'The 1800s'],[1900,1946,'1900 to 1945'],[1946,1980,'1946 to 1979'],[1980,2000,'1980 to 1999'],[2000,2016,'2000 to 2015'],[2016,1e9,'2016 to today']];
const fmt=y=>y<0?`${-y} BC`:String(y);

/* ---------- Shared overlay ---------- */
const el=document.createElement('div');el.className='qz xp';el.hidden=true;
el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
el.innerHTML='<div class="qz-box xp-box"><div class="qz-top"><span class="qz-pos"></span><button class="qz-x" type="button" aria-label="Close">&times;</button></div><div class="xp-body"></div></div>';
document.body.appendChild(el);
const body=el.querySelector('.xp-body'),top=el.querySelector('.qz-pos');let lastFocus=null;
function show(title,html){lastFocus=document.activeElement;top.textContent=title;el.setAttribute('aria-label',title);body.innerHTML=html;el.hidden=false;
 document.documentElement.classList.add('cp-lock');el.querySelector('.qz-box').scrollTop=0;el.querySelector('.qz-x').focus({preventScroll:true})}
function close(){el.hidden=true;document.documentElement.classList.remove('cp-lock');if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})}
el.addEventListener('click',e=>{if(e.target===el||e.target.closest('.qz-x')){close();return}
 const b=e.target.closest('[data-i]');if(b){close();openCase(+b.dataset.i)}});
addEventListener('keydown',e=>{if(!el.hidden&&e.key==='Escape'){e.stopPropagation();close()}},true);
const item=(i,lab)=>{const t=T[i],v=VOF(t);return`<button type="button" class="xp-it" data-i="${i}"><span class="xp-y">${lab}</span><span class="xp-n">${t.n}</span><b style="color:${v.c}">${v.n}</b></button>`};

function timeline(){const rows=T.map((t,i)=>({i,y:year(t)}));const dated=rows.filter(r=>r.y!==null).sort((a,b)=>a.y-b.y),und=rows.filter(r=>r.y===null);
 let h=`<h2 class="xp-h">When each idea began</h2><p class="xp-sub">${dated.length} cases placed by the year the idea first appeared, from ancient sky-watchers to this year's headlines. Tap any case to read it.</p>`;
 for(const [a,b,lab] of ERAS){const g=dated.filter(r=>r.y>=a&&r.y<b);if(!g.length)continue;
  h+=`<section class="xp-era"><h3>${lab} <span>${g.length}</span></h3>${g.map(r=>item(r.i,fmt(r.y))).join('')}</section>`}
 if(und.length)h+=`<section class="xp-era"><h3>Folklore and undated <span>${und.length}</span></h3>${und.map(r=>item(r.i,'Undated')).join('')}</section>`;
 show('Timeline',h)}

function stats(){const n=T.length,links=LINKS.length,trails=(typeof TRAILS!=='undefined'?TRAILS.length:0);
 const ring=[...V.map((v,k)=>({v,c:T.filter(t=>!t.real&&t.v===k).length})),{v:REAL,c:T.filter(t=>t.real).length}];
 const theme=CATS.map((c,k)=>({c,n:T.filter(t=>t.c===k).length})).sort((a,b)=>b.n-a.n);
 const deg={};LINKS.forEach(l=>{deg[l[0]]=(deg[l[0]]||0)+1;deg[l[1]]=(deg[l[1]]||0)+1});
 const top=T.map((t,i)=>({i,d:deg[t.n]||0})).sort((a,b)=>b.d-a.d).slice(0,10);
 const mx=Math.max(...ring.map(r=>r.c)),mt=theme[0].n;
 const bar=(lab,val,max,col)=>`<div class="xp-bar"><span class="xp-bl">${lab}</span><span class="xp-bt"><i style="width:${Math.max(2,val/max*100)}%;background:${col}"></i></span><span class="xp-bv">${val}</span></div>`;
 const ph=T.filter(t=>t.tl).length;
 show('Stats',`<h2 class="xp-h">The map in numbers</h2>
 <div class="xp-tot"><div><b>${n}</b>cases</div><div><b>${links}</b>connections</div><div><b>${NODES.length}</b>people and checkers</div><div><b>${trails}</b>trails</div><div><b>${ph}</b>in Filipino</div></div>
 <h3 class="xp-s">By verdict</h3>${ring.map(r=>bar(r.v.n,r.c,mx,r.v.c)).join('')}
 <h3 class="xp-s">By theme</h3>${theme.map(r=>bar(r.c.n,r.n,mt,r.c.c)).join('')}
 <h3 class="xp-s">Most connected cases</h3>${top.map((r,k)=>item(r.i,`#${k+1} · ${r.d} links`)).join('')}`)}

const tb=document.getElementById('timego'),sb=document.getElementById('statsgo');
if(tb)tb.addEventListener('click',timeline);if(sb)sb.addEventListener('click',stats);
})();

/* Offline support: once the site has loaded over https, it keeps working without internet */
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})})}

/* "I've read this" ticks: remembered on this device only */
(function(){const KEY='cj-read';let read=new Set();try{read=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'))}catch(e){}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify([...read]))}catch(e){}};
 const prog=document.createElement('span');prog.className='readprog';
 const gc=document.getElementById('gcount');if(gc&&gc.parentNode)gc.parentNode.insertBefore(prog,gc.nextSibling);
 function paint(){document.querySelectorAll('.grid .t[data-i]').forEach(b=>{const t=T[+b.dataset.i];b.classList.toggle('seen',!!t&&read.has(t.n))});
  const n=T.filter(t=>read.has(t.n)).length;prog.innerHTML=n?`You've read <b>${n}</b> of ${T.length}`+(n?` <button type="button" class="readreset">Reset</button>`:''):'';}
 window.__markRead=name=>{if(!read.has(name)){read.add(name);save();paint()}};
 prog.addEventListener('click',e=>{if(e.target.closest('.readreset')&&confirm('Clear your reading progress on this device?')){read=new Set();save();paint()}});
 paint();
})();

/* Night sky mode: hide labels and panels on the 3D view for a clean picture */
(function(){const b=document.getElementById('nightsky'),w=document.getElementById('app')||document.querySelector('.stagewrap');if(!b||!w)return;
 const set=on=>{w.classList.toggle('night',on);b.setAttribute('aria-pressed',on);b.title=on?'Show labels (N)':'Night sky mode (N)'};
 b.addEventListener('click',()=>set(!w.classList.contains('night')));
 addEventListener('keydown',e=>{if((e.key==='n'||e.key==='N')&&!e.target.closest('input,textarea,select')&&document.getElementById('casepage').hidden&&!e.ctrlKey&&!e.metaKey)set(!w.classList.contains('night'))});
})();

/* Glossary of the words used across the site */
(function(){const G=[
['Open science','A real question that scientists are actively testing right now. The answer is not known yet.'],
['Untestable','A claim no one has found a way to check, for or against. It may be meaningful, but evidence cannot settle it.'],
['Misread science','A real finding or event that has been stretched into a claim it does not support.'],
['Debunked','A claim contradicted by evidence that anyone can check.'],
['Confirmed true','A conspiracy proven by documents, hearings or investigations.'],
['Evidence','Observations or records that can be checked by other people, not just believed.'],
['Peer review','Other experts checking a study before it is published, to catch errors.'],
['Double-blind test','A test where neither the people tested nor the testers know who got the real thing, so expectations cannot sway the result.'],
['Placebo and nocebo effect','Feeling better (placebo) or worse (nocebo) just because you expect to.'],
['Barnum effect','Believing a vague description that fits almost anyone was written just for you. Why horoscopes and readings feel accurate.'],
['Cold reading','Guessing things about a person from their looks and reactions, then presenting the hits as psychic knowledge.'],
['Confirmation bias','Noticing and remembering what fits what we already believe, and ignoring what does not.'],
['Pareidolia','Seeing faces or shapes in random things, like a face on Mars or animals in clouds.'],
['Ideomotor effect','Tiny movements we make without noticing, which move Ouija pointers and dowsing rods.'],
['Sleep paralysis','Waking up unable to move for a short time, often with a sense of a presence or weight on the chest.'],
['False memory','Remembering something differently from how it happened, or that never happened at all.'],
['Radiometric dating','Measuring age from the steady decay of elements in rocks and fossils.'],
['P waves','The first, faster and weaker waves from an earthquake, which arrive seconds before the strong shaking.'],
['Light-year','The distance light travels in a year, about 9.46 trillion kilometres.'],
['Folklore','Traditional stories, beliefs and customs passed down in a community.'],
['Forgery','A document or object made to look older or more important than it really is.'],
['Retraction','When a journal withdraws a published study because it is wrong or dishonest.'],
['Primary source','A first-hand record from the time, such as an eyewitness account or an original document.'],
['Correlation and causation','Two things happening together does not mean one causes the other.']];window.__GLOSS=G;
 const el=document.createElement('div');el.className='qz xp';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Glossary');
 el.innerHTML=`<div class="qz-box xp-box"><div class="qz-top"><span class="qz-pos">Glossary</span><button class="qz-x" type="button" aria-label="Close">&times;</button></div><h2 class="xp-h">Words to know</h2><p class="xp-sub">The terms this site uses to weigh each claim.</p><dl class="gl">${G.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></div>`;
 document.body.appendChild(el);let last=null,wasLocked=false;
 const close=()=>{el.hidden=true;if(!wasLocked)document.documentElement.classList.remove('cp-lock');if(last&&last.focus)last.focus({preventScroll:true})};
 window.openGlossary=()=>{last=document.activeElement;wasLocked=document.documentElement.classList.contains('cp-lock');el.hidden=false;document.documentElement.classList.add('cp-lock');el.querySelector('.qz-box').scrollTop=0;el.querySelector('.qz-x').focus({preventScroll:true})};
 el.addEventListener('click',e=>{if(e.target===el||e.target.closest('.qz-x'))close()});
 addEventListener('keydown',e=>{if(!el.hidden&&e.key==='Escape'){e.stopPropagation();close()}},true);
 const g=document.getElementById('glossgo');if(g)g.addEventListener('click',window.openGlossary);
})();

/* Trail autoplay: the map flies from step to step on its own */
(function(){const STEP=7000;let k=-1,i=0,timer=null,paused=false;
 const bar=document.createElement('div');bar.className='tourbar';bar.hidden=true;bar.setAttribute('role','status');
 bar.innerHTML='<span class="tb-t"></span><button type="button" class="tb-p" aria-label="Pause tour">Pause</button><button type="button" class="tb-n" aria-label="Next step">Next</button><button type="button" class="tb-s" aria-label="Stop tour">Stop</button><i class="tb-bar"></i>';
 document.body.appendChild(bar);const lab=bar.querySelector('.tb-t'),pb=bar.querySelector('.tb-p'),prog=bar.querySelector('.tb-bar');
 function show(){const tr=TRAILS[k],s=tr.steps[i];
  if(TI[s]!=null)go(TI[s]);else if(NI[s]!=null)goNode(NI[s]);
  lab.innerHTML=`<b>${tr.n}</b> · step ${i+1} of ${tr.steps.length}: ${s}`;
  prog.style.transition='none';prog.style.width='0';requestAnimationFrame(()=>{prog.style.transition=`width ${STEP}ms linear`;prog.style.width=paused?'0':'100%'})}
 function tick(){clearTimeout(timer);if(paused)return;timer=setTimeout(()=>{if(i<TRAILS[k].steps.length-1){i++;show();tick()}else stop(true)},STEP)}
 function start(n){k=n;i=0;paused=false;pb.textContent='Pause';bar.hidden=false;document.body.classList.add('touring');show();tick();
  const st=document.getElementById('stage');if(st&&st.getBoundingClientRect().top<-50)scrollTo({top:0,behavior:'smooth'})}
 function stop(done){clearTimeout(timer);bar.hidden=true;document.body.classList.remove('touring');if(done&&k>=0)showTrail(k);k=-1}
 document.addEventListener('click',e=>{const b=e.target.closest('.tourplay');if(b){start(+b.dataset.k)}});
 pb.addEventListener('click',()=>{paused=!paused;pb.textContent=paused?'Resume':'Pause';pb.setAttribute('aria-label',paused?'Resume tour':'Pause tour');if(paused){clearTimeout(timer);prog.style.transition='none';prog.style.width='0'}else{show();tick()}});
 bar.querySelector('.tb-n').addEventListener('click',()=>{if(i<TRAILS[k].steps.length-1){i++;show();tick()}else stop(true)});
 bar.querySelector('.tb-s').addEventListener('click',()=>stop(false));
 addEventListener('keydown',e=>{if(!bar.hidden&&e.key==='Escape'&&document.getElementById('casepage').hidden)stop(false)});
})();
