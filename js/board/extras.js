/* Evidence meter, compare two cases, Filipino interface and the case-of-the-day streak */
(function(){
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

/* ---------- Where the evidence points: a simple meter from each case's ring ---------- */
const POS={3:[8,'Strong evidence against','#ff4f8b'],2:[28,'The facts are real, the claim stretches them','#ffb36b'],1:[50,'Evidence cannot settle it','#a3a1b8'],0:[50,'Not known yet, still being tested','#2fd6c3']};
window.__meter=t=>{const [x,lab,col]=t.real?[92,'Strong evidence for','#9be15d']:POS[t.v];
 return `<div class="ev-meter" role="img" aria-label="Where the evidence points: ${esc(lab)}"><div class="ev-k">Where the evidence points</div><div class="ev-track"><span class="ev-dot" style="left:${x}%;background:${col}"></span></div><div class="ev-ends"><span>Against the claim</span><span>For the claim</span></div><div class="ev-lab" style="color:${col}">${lab}</div></div>`};

/* ---------- Compare two cases side by side ---------- */
const el=document.createElement('div');el.className='qz xp cmp';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Compare two cases');
const opts=T.map(t=>`<option value="${esc(t.n)}">`).join('');
el.innerHTML=`<div class="qz-box xp-box cmp-box"><div class="qz-top"><span class="qz-pos">Compare</span><button class="qz-x" type="button" aria-label="Close">&times;</button></div><h2 class="xp-h">Compare two cases</h2>
<div class="cmp-pick"><input id="cmpA" type="search" list="cmpL" placeholder="First case" autocomplete="off"><span>vs</span><input id="cmpB" type="search" list="cmpL" placeholder="Second case" autocomplete="off"><datalist id="cmpL">${opts}</datalist></div><div class="cmp-out"></div></div>`;
document.body.appendChild(el);
const A=el.querySelector('#cmpA'),B=el.querySelector('#cmpB'),out=el.querySelector('.cmp-out');let last=null,wasLocked=false;
const find=v=>{v=(v||'').trim().toLowerCase();if(!v)return -1;let i=T.findIndex(t=>t.n.toLowerCase()===v);if(i<0)i=T.findIndex(t=>t.n.toLowerCase().includes(v));return i};
function col(i){const t=T[i],v=VOF(t),c=CATS[t.c];return `<div class="cmp-col"><div class="cmp-kick" style="color:${c.c}">${c.n}</div><h3>${t.n}</h3><div class="cmp-v" style="color:${v.c}">${v.n}</div>${window.__meter(t)}<h4>The claim</h4><p>${t.claim}</p><h4>Key evidence</h4><ul>${t.ev.slice(0,3).map(e=>`<li>${e}</li>`).join('')}</ul><button type="button" class="cmp-open" data-i="${i}">Read the full case &rarr;</button></div>`}
function link(a,b){const na=T[a].n,nb=T[b].n,d=LINKS.find(l=>(l[0]===na&&l[1]===nb)||(l[0]===nb&&l[1]===na));
 if(d)return `<p class="cmp-link"><b>Direct connection:</b> ${d[3]}</p>`;
 const nbrs=n=>new Set(LINKS.filter(l=>l[0]===n||l[1]===n).map(l=>l[0]===n?l[1]:l[0]));const sa=nbrs(na),sb=nbrs(nb),both=[...sa].filter(x=>sb.has(x));
 const pa=NODES.filter(x=>x.to&&x.to.includes(na)&&x.to.includes(nb)).map(x=>x.n);
 const all=[...both,...pa];return all.length?`<p class="cmp-link"><b>Linked through:</b> ${all.slice(0,5).join(', ')}</p>`:`<p class="cmp-link">No direct connection on the map. Try the connection finder on the map to trace a longer path.</p>`}
function render(){const a=find(A.value),b=find(B.value);if(a<0||b<0){out.innerHTML=`<p class="xp-sub">Pick two cases to see them side by side.</p>`;return}
 out.innerHTML=link(a,b)+`<div class="cmp-cols">${col(a)}${col(b)}</div>`}
A.addEventListener('change',render);B.addEventListener('change',render);
[A,B].forEach(x=>x.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();render()}}));
const close=()=>{el.hidden=true;if(!wasLocked)document.documentElement.classList.remove('cp-lock');if(last&&last.focus)last.focus({preventScroll:true})};
window.openCompare=i=>{last=document.activeElement;wasLocked=document.documentElement.classList.contains('cp-lock');el.hidden=false;document.documentElement.classList.add('cp-lock');
 if(i!=null){A.value=T[i].n;B.value=''}render();(i!=null?B:A).focus({preventScroll:true})};
el.addEventListener('click',e=>{if(e.target===el||e.target.closest('.qz-x')){close();return}const o=e.target.closest('.cmp-open');if(o){const i=+o.dataset.i;el.hidden=true;if(!wasLocked)document.documentElement.classList.remove('cp-lock');if(window.__cpJump&&!document.getElementById('casepage').hidden)window.__cpJump('t',i);else window.openCasePage(i)}});
addEventListener('keydown',e=>{if(!el.hidden&&e.key==='Escape'){e.stopPropagation();close()}},true);
const cb=document.getElementById('cmpgo');if(cb)cb.addEventListener('click',()=>window.openCompare());

/* ---------- Filipino interface: swaps buttons and labels, not the case evidence ---------- */
const TL={'About':'Tungkol','All cases':'Lahat ng kaso','Cases':'Mga kaso','Surprise me':'Sorpresahin ako','Take the quiz':'Sumagot sa quiz','Timeline':'Takdang panahon','Stats':'Mga bilang','Glossary':'Glosaryo','Suggest a case':'Magmungkahi ng kaso','Compare':'Paghambingin','Theme maps':'Mapa ng tema','Badges':'Mga tsapa','Read next':'Susunod na basahin','Share image':'Ibahagi bilang larawan',
'Share':'Ibahagi','Print / PDF':'I-print / PDF','Link copied':'Nakopya ang link','What the evidence shows':'Ano ang ipinapakita ng ebidensya','Sources':'Mga pinagkunan','Try it yourself':'Subukan mo','The claim':'Ang sinasabi','Key evidence':'Pangunahing ebidensya',
'← Prev':'← Nakaraan','Prev':'Nakaraan','Next →':'Susunod →','Next':'Susunod','Map':'Mapa','Back':'Bumalik','Jump to another case':'Pumunta sa ibang kaso','Read the case →':'Basahin ang kaso →','Read the full case →':'Basahin ang buong kaso →',
'Debunked':'Pinabulaanan','Untestable':'Hindi masusubok','Misread science':'Maling basa sa agham','Open science':'Bukas pa sa agham','Confirmed true':'Napatunayang totoo',
'Where the evidence points':'Saan tumuturo ang ebidensya','Against the claim':'Laban sa sinasabi','For the claim':'Pabor sa sinasabi','Strong evidence against':'Matibay na ebidensya laban dito','Strong evidence for':'Matibay na ebidensya pabor dito','The facts are real, the claim stretches them':'Totoo ang mga detalye, pero pinalalabis ang sinasabi','Evidence cannot settle it':'Hindi ito mapagpapasyahan ng ebidensya','Not known yet, still being tested':'Hindi pa alam, sinusuri pa',
'Search':'Maghanap','Investigation trails':'Mga landas ng pagsisiyasat','Follow a trail…':'Sumunod sa isang landas…','Reset view':'Ibalik ang tanaw','Hide panels':'Itago ang mga panel','Connection finder':'Tagahanap ng koneksyon','Find the connection':'Hanapin ang koneksyon','How to read the map':'Paano basahin ang mapa','Controls':'Mga kontrol','Filters':'Mga salaan','Themes':'Mga tema','Rings':'Mga singsing','Legend and layers':'Alamat at mga layer','Theories':'Mga teorya','People':'Mga tao','Checkers':'Mga tagasuri','Connections':'Mga koneksyon',
'Browse all theories ↓':'Tingnan lahat ng teorya ↓','Get started →':'Magsimula →','Glossary of terms':'Glosaryo','Pause':'Ihinto','Resume':'Ituloy','Stop':'Itigil','▶ Play as a tour':'▶ I-play bilang paglilibot','Play as a tour':'I-play bilang paglilibot','Reset':'I-reset','Compare two cases':'Paghambingin ang dalawang kaso','Words to know':'Mga salitang dapat malaman','When each idea began':'Kailan nagsimula ang bawat ideya','The map in numbers':'Ang mapa sa mga bilang','By verdict':'Ayon sa hatol','By theme':'Ayon sa tema','Most connected cases':'Mga kasong may pinakamaraming koneksyon','cases':'kaso','All':'Lahat ng','Show on the':'Ipakita sa','map':'mapa','Map':'Mapa','Back':'Bumalik'};
const PH={'Type a name':'Mag-type ng pangalan','First case':'Unang kaso','Second case':'Ikalawang kaso','Search a theory, person or checker':'Maghanap ng teorya, tao o tagasuri'};
const orig=new Map();let ui='en';try{ui=localStorage.getItem('cj-ui')==='tl'?'tl':'en'}catch(e){}
const SKIP='script,style,textarea,.cp-claim,.cp-ev,.cp-note,.cp-body p,.cp-body li,.qz-claim,.cod p,.gl dd,.xp-sub,svg';
function apply(root){if(ui!=='tl')return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const list=[];
 while(n=w.nextNode())list.push(n);
 for(const t of list){const p=t.parentElement;if(!p||p.closest(SKIP))continue;const k=t.nodeValue.trim();if(!k||!TL[k])continue;if(!orig.has(t))orig.set(t,t.nodeValue);t.nodeValue=t.nodeValue.replace(k,TL[k])}
 root.querySelectorAll&&root.querySelectorAll('input[placeholder]').forEach(i=>{const k=i.getAttribute('placeholder');if(PH[k]){i.dataset.ph=k;i.setAttribute('placeholder',PH[k])}})}
/* Switching back to English puts the original words back, without reloading the page */
function restore(){orig.forEach((o,t)=>{if(t.isConnected&&TL[o.trim()]&&t.nodeValue.trim()===TL[o.trim()])t.nodeValue=o});orig.clear();
 document.querySelectorAll('input[data-ph]').forEach(i=>{i.setAttribute('placeholder',i.dataset.ph);delete i.dataset.ph})}
let busy=false;const mo=new MutationObserver(ms=>{if(busy||ui!=='tl')return;busy=true;ms.forEach(m=>m.addedNodes.forEach(x=>{if(x.nodeType===1)apply(x);else if(x.nodeType===3&&x.parentElement)apply(x.parentElement)}));busy=false});
function setUI(v){ui=v;try{localStorage.setItem('cj-ui',v)}catch(e){}window.__setCaseLang&&window.__setCaseLang(v);document.documentElement.lang=v==='tl'?'tl':'en';
 if(v==='tl'){apply(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:false})}else{mo.disconnect();restore()}
 const b=document.getElementById('uilang');if(b){b.textContent=v==='tl'?'English':'Filipino';b.setAttribute('aria-pressed',v==='tl')}}
const ub=document.getElementById('uilang');if(ub){ub.textContent=ui==='tl'?'English':'Filipino';ub.addEventListener('click',()=>setUI(ui==='tl'?'en':'tl'))}
if(ui==='tl')setUI('tl');

/* ---------- Case-of-the-day streak ---------- */
(function(){const cod=document.getElementById('cod');if(!cod||cod.hidden)return;const KEY='cj-streak';
 const day=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const today=day(new Date()),y=new Date();y.setDate(y.getDate()-1);const yest=day(y);
 let st={last:'',n:0};try{st=JSON.parse(localStorage.getItem(KEY))||st}catch(e){}
 const cur=()=>st.last===today||st.last===yest?st.n:0;
 const badge=document.createElement('div');badge.className='cod-streak';cod.querySelector('.cod-k').after(badge);
 const paint=()=>{const n=cur(),done=st.last===today;badge.innerHTML=n?`<b>${n}-day streak</b>${done?' · read today':' · read today to keep it going'}`:'Read today\'s case to start a streak'};
 cod.querySelector('.cod-go').addEventListener('click',()=>{if(st.last!==today){st={last:today,n:st.last===yest?st.n+1:1};try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}paint()});
 paint()})();
})();
