/* Share links: each case, person, checker, trail and connection gets its own address, e.g. #bakunawa-and-the-seven-moons */
{const slug=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 const bySlug={};T.forEach((t,i)=>bySlug[slug(t.n)]=['t',i]);NODES.forEach((x,j)=>{const k=slug(x.n);if(!bySlug[k])bySlug[k]=['n',j]});
 const nameOf=k=>{const h=bySlug[k];return h?(h[0]==='t'?T[h[1]].n:NODES[h[1]].n):null};
 let quiet=false;const setHash=h=>{if(quiet)return;try{history.replaceState(null,'',h?'#'+h:location.pathname+location.search)}catch(e){}};
 const g0=go,n0=goNode,t0=goTrail,p0=goPath,r0=resetFn;
 go=i=>{g0(i);setHash(slug(T[i].n))};
 goNode=j=>{n0(j);setHash(slug(NODES[j].n))};
 goTrail=k=>{t0(k);setHash('trail/'+slug(TRAILS[k].n))};
 goPath=steps=>{p0(steps);setHash('connect/'+slug(steps[0])+'/'+slug(steps[steps.length-1]))};
 resetFn=()=>{r0();setHash('')};
 const open=()=>{const h=decodeURIComponent(location.hash.slice(1));if(!h)return false;quiet=true;let ok=false;
  try{if(h.startsWith('trail/')){const k=TRAILS.findIndex(t=>slug(t.n)===h.slice(6));if(k>=0){t0(k);ok=true}}
   else if(h.startsWith('connect/')){const[a,b]=h.slice(8).split('/').map(nameOf);const p=a&&b&&findPath(a,b);if(p){p0(p);ok=true}}
   else if(bySlug[h]){const[k,v]=bySlug[h];k==='t'?g0(v):n0(v);ok=true}}finally{quiet=false}
  return ok};
 addEventListener('hashchange',open);
 if(location.hash&&open()){const w=document.getElementById('welcome');if(w)w.hidden=true}}
