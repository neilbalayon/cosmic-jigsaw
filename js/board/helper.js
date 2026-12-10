/* Ask the Jigsaw: a free, built-in helper that answers from the site's own cases.
   It runs entirely in the browser: no AI service, no key, nothing sent anywhere. */
(function(){
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const STOP=new Set('a an the is are was were be been do does did of to in on at for and or but if it its this that these those with about from by as i me my you your we our they them he she his her what whats which who whom whose why how when where can could would should will shall tell show give find any some there here than then so not no yes really true false real fake believe say says said think anyone people thing things case cases theory theories myth myths legend legends please hi hello hey explain mean means meaning ba ang ng sa mga si ni kay totoo ba po'.split(' '));
const SYN={ufo:'alien',ufos:'alien',aliens:'alien',et:'alien',extraterrestrial:'alien',ghosts:'ghost',spirit:'ghost',spirits:'ghost',multo:'ghost',aswang:'aswang',moon:'moon',landing:'landing',flat:'flat',globe:'flat',vaccine:'vaccine',vaccines:'vaccine',phones:'phone',cellphone:'phone',mobile:'phone',pyramid:'pyramid',pyramids:'pyramid',dinosaur:'dinosaur',dinosaurs:'dinosaur',bigfoot:'bigfoot',sasquatch:'bigfoot',ph:'philippine',pinoy:'philippine',filipino:'philippine',philippines:'philippine',pilipinas:'philippine'};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’']/g,'');
const toks=s=>norm(s).split(/[^a-z0-9]+/).filter(w=>w&&!STOP.has(w)).map(w=>SYN[w]||w.replace(/(ies)$/,'y').replace(/([^s])s$/,'$1'));
/* index every case and person once */
const DOCS=T.map((t,i)=>({k:'t',i,f:[[toks(t.n),6],[toks(t.tl?t.tl.n:''),4],[toks(t.w),2],[toks(t.claim),2],[toks(t.ev.join(' ')),1],[toks(CATS[t.c].n),1.5],[toks((t.src||[]).map(x=>x.t.replace(/^Wikipedia:\s*/,'')).join(' ')),3]]}))
 .concat(NODES.map((x,j)=>({k:'n',i:j,f:[[toks(x.n),6],[toks(x.d||''),1.5],[toks(x.w||''),1]]})));
function search(q,kind){const qt=[...new Set(toks(q))];if(!qt.length)return[];
 return DOCS.filter(d=>!kind||d.k===kind).map(d=>{let s=0,hit=0;qt.forEach(w=>{let best=0;d.f.forEach(([ws,wt])=>{if(ws.includes(w))best=Math.max(best,wt);else if(w.length>3&&ws.some(x=>x.startsWith(w)||(x.length>3&&w.startsWith(x))))best=Math.max(best,wt*.6)});if(best){hit++;s+=best}});
  return{d,s:s*(hit/qt.length),full:hit===qt.length}}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).map(x=>Object.assign({},x.d,{full:x.full,s:x.s}))}
const RINGS={debunk:3,debunked:3,'misread':2,untestable:1,open:0,confirmed:'r',real:'r',proven:'r'};
const short=s=>{const m=String(s).match(/^.{30,220}?[.!?](\s|$)/);return m?m[0].trim():String(s).slice(0,200)+'…'};
function caseCard(i,full){const t=T[i],v=VOF(t),c=CATS[t.c];
 return `<div class="hp-card"><div class="hp-kick" style="color:${c.c}">${esc(c.n)}</div><b>${esc(t.n)}</b><div class="hp-v" style="color:${v.c}">${esc(v.n)}</div>${full?`<p>${esc(short(t.claim))}</p><p class="hp-ev"><b>What the evidence shows:</b> ${esc(short(t.ev[0]))}</p>`:''}<button type="button" class="hp-go" data-t="${i}">Open the case &rarr;</button></div>`}
function nodeCard(j){const x=NODES[j];return `<div class="hp-card"><div class="hp-kick">${x.k==='chk'?'Fact-checker':x.k==='rel'?'Related':'Person'}</div><b>${esc(x.n)}</b><p>${esc(short(x.d||''))}</p><button type="button" class="hp-go" data-n="${j}">Open their page &rarr;</button></div>`}
const chips=a=>`<div class="hp-chips">${a.map(x=>`<button type="button" class="hp-chip">${esc(x)}</button>`).join('')}</div>`;
const btn=(id,label)=>`<button type="button" class="hp-act" data-click="${id}">${label}</button>`;
const HELLO=`Hi! I'm the Cosmic Jigsaw helper. Ask me about any theory, myth or legend on the map and I'll tell you what the evidence shows. I can also explain the rings, define terms and open features for you.`+chips(['Is the Earth flat?','What does Debunked mean?','Show Philippine legends','Surprise me','Take the quiz']);
let last=null;
/* follow-up questions about the case we just talked about */
function followUp(n){if(last==null)return null;const t=T[last],w=n.split(' ').length;if(w>8)return null;
 const ev=t.ev.map(x=>`<li>${esc(x)}</li>`).join('');
 if(/^(why|how so|how come|how do (we|you) know|explain|bakit|really\??$)/.test(n))return `Here's the full evidence for <b>${esc(t.n)}</b>:<ul class="hp-ul">${ev}</ul>`+chips(['Sources?','How can I check it?','Related cases']);
 if(/(tell me more|more about (it|this|that)|go on|continue|^more\??$|show me more|ano pa)/.test(n))return `More on <b>${esc(t.n)}</b>:<ul class="hp-ul">${t.ev.slice(1).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${t.note?`<p>${esc(t.note)}</p>`:''}`+chips(['Sources?','Related cases']);
 if(/(source|reference|where.*(from|learn|read)|proof|citation)/.test(n))return `Sources for <b>${esc(t.n)}</b>:<ul class="hp-ul">${(t.src||[]).map(x=>`<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a></li>`).join('')}</ul>`;
 if(/(check|test|try|verify|myself|sarili)/.test(n))return t.test?`<b>Try it yourself:</b> ${esc(t.test)}`:`There's no simple home test for this one, but the sources explain how experts checked it.`;
 if(/(related|similar|like (this|that|it)|connected|other cases)/.test(n)){const nb=LINKS.filter(l=>l[0]===t.n||l[1]===t.n).slice(0,3);if(!nb.length)return `<b>${esc(t.n)}</b> has no direct connections yet.`;
  return `Cases connected to <b>${esc(t.n)}</b>:`+nb.map(l=>{const o=l[0]===t.n?l[1]:l[0],i=T.findIndex(x=>x.n===o);return i<0?'':`<p class="hp-more">${esc(l[3])}</p>`+caseCard(i)}).join('')}
 if(/^(is (it|that|this)|so (is )?it|totoo ba (ito|yan|iyan))\b/.test(n)){const v=VOF(t);return `On the map, <b>${esc(t.n)}</b> is marked <b style="color:${v.c}">${esc(v.n)}</b>. ${esc(v.d||'')}`}
 return null}
function answer(q){const n=norm(q).trim();if(!n)return HELLO;
 const f=followUp(n);if(f)return f;
 if(/^(hi|hello|hey|help|kumusta|musta|start|menu)\b/.test(n)||/what can you do/.test(n))return HELLO;
 if(/\b(thanks|thank you|salamat|ty)\b/.test(n))return `You're welcome! Ask me anything else about the map.`;
 /* features */
 const feat=[[/surprise|random/,'rnd','Opening a random case for you.'],[/quiz/,'quizgo','Starting the quiz: guess which ring 10 cases sit on.'],[/timeline/,'timego','Opening the timeline of when each idea began.'],[/\bstats?\b|statistic/,'statsgo','Here are the map\'s numbers.'],[/badge/,'badgego','Here are your badges.'],[/theme map|map of (a |the )?theme/,'mapgo','Opening the theme maps.'],[/glossary|terms/,'glossgo','Opening the glossary.']];
 for(const [re,id,msg] of feat)if(re.test(n)&&n.split(' ').length<=6){setTimeout(()=>{const b=document.getElementById(id);if(b){close();b.click()}},350);return msg}
 if(/case of the day|today'?s case/.test(n)){const c=document.querySelector('#cod .cod-go');if(c){setTimeout(()=>{close();c.click()},350);return 'Opening today\'s case.'}}
 /* how many */
 if(/how many|number of|count/.test(n)){const by=[3,2,1,0].map(v=>`${T.filter(t=>t.v===v&&!t.real).length} ${V[v].n.toLowerCase()}`).join(', ');
  return `The map has <b>${T.length} cases</b>, ${LINKS.length} connections, ${NODES.length} people and fact-checkers and ${TRAILS.length} investigation trails. By ring: ${by}, and ${T.filter(t=>t.real).length} confirmed true.`+btn('statsgo','See all the stats')}
 /* rings and glossary */
 const G=window.__GLOSS||[];
 const gm=n.match(/(?:what(?: is| does| are)?|meaning of|define|ano ang)\s+(?:a |an |the )?["']?([a-z0-9 \-]+?)["']?(?:\s+mean)?\??$/);
 if(gm){const term=gm[1].trim();const g=G.find(x=>norm(x[0])===term)||G.find(x=>norm(x[0]).startsWith(term)&&term.length>3);
  if(g){const rk=Object.keys(RINGS).find(k=>norm(g[0]).startsWith(k));const ex=rk!=null?T.filter(t=>RINGS[rk]==='r'?t.real:(t.v===RINGS[rk]&&!t.real)):[];
   return `<b>${esc(g[0])}:</b> ${esc(g[1])}`+(ex.length?`<p>There are ${ex.length} cases like this. For example:</p>`+caseCard(T.indexOf(ex[Math.floor(Math.random()*ex.length)])):'')+btn('glossgo','Open the glossary')}}
 /* lists by ring or theme */
 const ringQ=Object.keys(RINGS).find(k=>new RegExp('\\b'+k).test(n)&&/\b(list|show|which|cases|examples?)\b/.test(n));
 if(ringQ){const r=RINGS[ringQ],ex=T.map((t,i)=>i).filter(i=>r==='r'?T[i].real:(T[i].v===r&&!T[i].real));
  return `Here are some ${esc(r==='r'?'confirmed true':V[r].n.toLowerCase())} cases (${ex.length} in all):`+ex.sort(()=>Math.random()-.5).slice(0,3).map(i=>caseCard(i)).join('')}
 if(/philippine/.test(toks(q).join(' '))&&/\b(show|list|legend|myth|cases?|all|stories)\b/.test(n)){const ex=T.map((t,i)=>i).filter(i=>T[i].tl);
  return `There are ${ex.length} Philippine cases, each also readable in Filipino. Here are three:`+ex.sort(()=>Math.random()-.5).slice(0,3).map(i=>caseCard(i)).join('')+chips(['Show Philippine legends'])}
 const th=CATS.findIndex(c=>c&&n.includes(norm(c.n)));
 if(th>=0&&n.split(' ').length<=7){const ex=T.map((t,i)=>i).filter(i=>T[i].c===th);
  return `<b>${esc(CATS[th].n)}</b> has ${ex.length} cases. A few to start with:`+ex.sort(()=>Math.random()-.5).slice(0,3).map(i=>caseCard(i)).join('')+`<button type="button" class="hp-act" data-theme="${th}">See this theme as a map</button>`}
 /* connection between two things */
 let cm=n.match(/between\s+(.+?)\s+and\s+(.+?)\??$/)||n.match(/^(?:how|what|why)?\s*(?:is|are|does|do)?\s*(.+?)\s+(?:connected|linked|related)\s+(?:to|with)\s+(.+?)\??$/);
 if(cm){const a=search(cm[1],'t')[0],b=search(cm[2],'t')[0];if(a&&b&&a.i!==b.i){const na=T[a.i].n,nb=T[b.i].n,d=LINKS.find(l=>(l[0]===na&&l[1]===nb)||(l[0]===nb&&l[1]===na));
  return (d?`<b>Yes, they're directly connected.</b> ${esc(d[3])}`:`They aren't directly connected on the map. The compare view shows what links them.`)+caseCard(a.i)+caseCard(b.i)+`<button type="button" class="hp-act" data-cmp="${a.i},${b.i}">Compare them side by side</button>`}}
 /* people */
 if(/^(who (is|was)|sino si)/.test(n)){const r=search(q,'n');if(r.length&&r[0].full)return nodeCard(r[0].i);return `I don't have a page for that person yet. The people on the map are figures and fact-checkers linked to the cases.`+chips(['Surprise me','What can you do?'])}
 /* default: search cases */
 const r=search(q,'t'),p=search(q,'n');
 if(!r.length&&!p.length)return `I couldn't find that on the map yet. Try other words, or suggest it as a new case.`+`<a class="hp-act" href="mailto:ncbalayon@gmail.com?subject=Case%20suggestion%20for%20The%20Cosmic%20Jigsaw&amp;body=${encodeURIComponent(q)}">Suggest this as a case</a>`+chips(['Surprise me','What can you do?']);
 if(!r.length)return nodeCard(p[0].i);
 if(!r[0].full&&!(p.length&&p[0].full)){last=r[0].i;return `I'm not sure I found exactly that. The closest case on the map is:`+caseCard(r[0].i,true)+(r.length>1?r.slice(1,3).map(x=>caseCard(x.i)).join(''):'')}
 if(!r[0].full&&p.length&&p[0].full)return nodeCard(p[0].i);
 const top=T[r[0].i],v=VOF(top);
 const lead=top.real?`This one is <b>confirmed true</b>.`:top.v===3?`The evidence is <b>against</b> this one.`:top.v===2?`This is <b>misread science</b>: the facts are real, but the claim stretches them.`:top.v===1?`This one is <b>untestable</b>: evidence can't settle it either way.`:`This is an <b>open question</b> that scientists are still testing.`;
 last=r[0].i;
 return lead+caseCard(r[0].i,true)+chips(['Why?','Tell me more','Sources?','Related cases'])+(r.length>1?`<p class="hp-more">Related cases:</p>`+r.slice(1,3).map(x=>caseCard(x.i)).join(''):'')}
/* ---------- the panel ---------- */
const fab=document.createElement('button');fab.type='button';fab.className='hp-fab';fab.setAttribute('aria-label','Ask the helper');fab.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M9 9.5h.01M12 9.5h.01M15 9.5h.01" stroke-width="2.4" stroke-linecap="round"/></svg><span>Ask</span>`;
const panel=document.createElement('div');panel.className='hp';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Ask the Cosmic Jigsaw');
panel.innerHTML=`<div class="hp-top"><div><b>Ask the Jigsaw</b><span>Answers come from the cases on this site</span></div><button type="button" class="hp-x" aria-label="Close">&times;</button></div><div class="hp-log" aria-live="polite"></div><form class="hp-form"><input class="hp-in" type="text" placeholder="Ask about a theory, myth or term…" autocomplete="off" aria-label="Your question"><button type="submit" class="hp-send" aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2-7z"/></svg></button></form>`;
document.body.append(fab,panel);
/* On wider screens the Ask button sits in the top bar; on phones it floats at the bottom left */
const navb=document.createElement('button');navb.type='button';navb.className='hp-nav';navb.setAttribute('aria-label','Ask the helper');navb.innerHTML=fab.innerHTML;
const ul=document.getElementById('uilang');if(ul&&ul.parentNode)ul.parentNode.insertBefore(navb,ul);
const log=panel.querySelector('.hp-log'),inp=panel.querySelector('.hp-in');let started=false;
const add=(who,html)=>{const m=document.createElement('div');m.className='hp-msg '+who;m.innerHTML=html;log.appendChild(m);log.scrollTop=log.scrollHeight;return m};
function ask(q){q=q.trim();if(!q)return;add('me',esc(q));const t=add('bot','<span class="hp-dots"><i></i><i></i><i></i></span>');
 setTimeout(()=>{let h;try{h=answer(q)}catch(e){h='Sorry, something went wrong. Try asking another way.'}t.innerHTML=h;log.scrollTop=log.scrollHeight},380)}
function open(){panel.hidden=false;fab.classList.add('on');navb.classList.add('on');if(!started){started=true;add('bot',HELLO)}setTimeout(()=>inp.focus({preventScroll:true}),50)}
function close(){panel.hidden=true;fab.classList.remove('on');navb.classList.remove('on')}
window.openHelper=q=>{open();if(q)ask(q)};
[fab,navb].forEach(b=>b.addEventListener('click',()=>panel.hidden?open():close()));
const opener=()=>getComputedStyle(navb).display!=='none'?navb:fab;
panel.querySelector('.hp-x').addEventListener('click',()=>{close();opener().focus()});
panel.querySelector('.hp-form').addEventListener('submit',e=>{e.preventDefault();ask(inp.value);inp.value=''});
inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){close();opener().focus()}});
panel.addEventListener('click',e=>{const c=e.target.closest('.hp-chip');if(c){ask(c.textContent);return}
 const g=e.target.closest('.hp-go');if(g){close();if(g.dataset.t!=null){const i=+g.dataset.t;if(window.__cpJump&&!document.getElementById('casepage').hidden)window.__cpJump('t',i);else window.openCasePage(i)}else{const j=+g.dataset.n;if(window.__cpJump&&!document.getElementById('casepage').hidden)window.__cpJump('n',j);else window.openNodePage(j)}return}
 const a=e.target.closest('.hp-act');if(!a||a.tagName==='A')return;close();
 if(a.dataset.click){const b=document.getElementById(a.dataset.click);b&&b.click()}else if(a.dataset.theme!=null)window.openThemeMap(+a.dataset.theme);else if(a.dataset.cmp){const [x,y]=a.dataset.cmp.split(',').map(Number);window.openCompare(x);const B=document.getElementById('cmpB');if(B){B.value=T[y].n;B.dispatchEvent(new Event('change'))}}});
window.__helperAnswer=answer;
})();
