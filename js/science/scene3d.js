/* The 3D expanding-universe model and camera */
/* 3D */
const stage=document.getElementById('stage'),card=document.getElementById('card');
if(!window.THREE){document.getElementById('loading').textContent='3D view could not load. The rest of the page still works.';}
else{
const T=THREE,ren=new T.WebGLRenderer({antialias:true,alpha:true});
ren.setPixelRatio(Math.min(devicePixelRatio,2));stage.prepend(ren.domElement);
document.getElementById('loading').remove();
const scene=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,200);
let rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);

/* soft round sprite */
const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);
gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.6)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
const tex=new T.CanvasTexture(cv);

function cloud(pos,col,size,op=1){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
 const m=new T.PointsMaterial({size,map:tex,vertexColors:true,transparent:true,opacity:op,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:true});const o=new T.Points(geo,m);scene.add(o);return o}
const c=new T.Color();
function colAt(u){if(u<.05)return c.setHSL(.08-.06*u/.05,1,.8-u*4);if(u<.09)return c.setHSL(.06,1,.55);if(u<.19)return c.setHSL(.02,.5,.12+rnd()*.06);
 const h=rnd()<.25?.08:.6;return c.setHSL(h,.5+rnd()*.3,.55+rnd()*.35)}

/* main body: shell + interior, clustered later */
const P=[],C=[];const N=innerWidth<600?9000:16000;
for(let i=0;i<N;i++){let u=Math.pow(rnd(),.9);if(u>.1&&u<.19&&rnd()<.7)continue;
 const a=rnd()*Math.PI*2,sh=rnd()<.55,r=R(u)*(sh?.92+rnd()*.08:Math.sqrt(rnd()));
 P.push(X(u),Math.cos(a)*r,Math.sin(a)*r);const k=colAt(u);C.push(k.r,k.g,k.b)}
cloud(P,C,.09);
/* galaxy clumps / cosmic web */
const GP=[],GC=[];
for(let j=0;j<240;j++){const u=.22+rnd()*.78,a=rnd()*Math.PI*2,r=R(u)*Math.sqrt(rnd())*.95,cx=X(u),cy=Math.cos(a)*r,cz=Math.sin(a)*r,n=8+rnd()*22|0,s=.05+u*.18;
 for(let q=0;q<n;q++){GP.push(cx+(rnd()-.5)*s,cy+(rnd()-.5)*s,cz+(rnd()-.5)*s);c.setHSL(rnd()<.3?.1:.62,.6,.75);GC.push(c.r,c.g,c.b)}}
cloud(GP,GC,.13);
/* CMB disc, mottled */
const CP=[],CC=[],uc=E[2].u;
for(let i=0;i<2600;i++){const a=rnd()*Math.PI*2,r=R(uc)*Math.sqrt(rnd());CP.push(X(uc)+(rnd()-.5)*.06,Math.cos(a)*r,Math.sin(a)*r);
 const t=Math.sin(a*5+r*9)*.5+.5;c.setHSL(.03+t*.08,1,.45+t*.2);CC.push(c.r,c.g,c.b)}
cloud(CP,CC,.12,.9);
/* Big Bang flash */
cloud([X(0),0,0],[1,.95,.85],1.4);

/* wireframe outlines */
function outline(k,color,op,from){const grp=new T.Group(),mat=new T.LineBasicMaterial({color,transparent:true,opacity:op});
 for(let u=from;u<=1.0001;u+=.05){const pts=[];for(let a=0;a<=64;a++){const t=a/64*Math.PI*2;pts.push(new T.Vector3(X(u),Math.cos(t)*R(u,k),Math.sin(t)*R(u,k)))}grp.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),mat))}
 for(let a=0;a<12;a++){const t=a/12*Math.PI*2,pts=[];for(let u=from;u<=1.0001;u+=.01)pts.push(new T.Vector3(X(u),Math.cos(t)*R(u,k),Math.sin(t)*R(u,k)));grp.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),mat))}
 scene.add(grp);return grp}
outline(1,0x6b6890,.18,0);
const evo=outline(.55,0x2fd6c3,.55,.68);
/* time axis */
scene.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(X(0),0,0),new T.Vector3(X(1)+.8,0,0)]),new T.LineBasicMaterial({color:0x3a3858})));

/* markers + labels */
const marks=E.map((e,i)=>{const s=new T.Mesh(new T.SphereGeometry(.07,12,12),new T.MeshBasicMaterial({color:0x2fd6c3}));
 const up=i%2?-1:1;s.position.set(X(e.u),up*(R(e.u)+.25),0);scene.add(s);
 const el=document.createElement('div');el.className='lbl';el.textContent=e.n;el.onclick=ev=>{ev.stopPropagation();go(i)};stage.appendChild(el);return{s,el}});

/* camera orbit */
let th=-.55,ph=1.25,dist=21,tgt=new T.Vector3(0,0,0),want={x:0,dist:21},spin=true,sel=-1;
function place(){cam.position.set(tgt.x+dist*Math.sin(ph)*Math.sin(th),dist*Math.cos(ph),dist*Math.sin(ph)*Math.cos(th));cam.lookAt(tgt)}
function size(){const w=stage.clientWidth,h=stage.clientHeight;ren.setSize(w,h,false);cam.aspect=w/h;if(w>900)cam.setViewOffset(w,h,-w*.07,h*.07,w,h);else cam.setViewOffset(w,h,0,h*.06,w,h);cam.updateProjectionMatrix();if(w<600&&sel<0){want.dist=56}}
const ro=new ResizeObserver(size);ro.observe(stage);size();

function go(i){sel=i;const e=E[i];want.x=X(e.u);want.dist=i===E.length-1?13:i<3?7:10;
 card.innerHTML=`${e.img?`<figure class="ph"><a href="${e.img}" target="_blank" rel="noopener"><img src="${e.img}" alt="${e.cap.split('. Credit')[0]}" onerror="this.closest('figure').remove()"></a><figcaption>${e.cap} <a href="https://images.nasa.gov/details/${e.img.split('/')[4]}" target="_blank" rel="noopener">Source</a></figcaption></figure>`:''}<div class="when">${e.w}</div><h3>${e.n}</h3><p>${e.d}</p><div class="new">${e.x}</div>`;
 rail.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i==i));
 marks.forEach((m,j)=>m.el.classList.toggle('on',j===i));
 {const b=rail.children[i];rail.scrollTo({left:b.offsetLeft-rail.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})}}
rail.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b)go(+b.dataset.i)});
rail.addEventListener('keydown',ev=>{if(sel<0)return;if(ev.key==='ArrowRight')go(Math.min(sel+1,E.length-1));if(ev.key==='ArrowLeft')go(Math.max(sel-1,0))});
document.getElementById('tEvo').onchange=ev=>{evo.visible=ev.target.checked};
const spinBox=document.getElementById('tSpin');spinBox.onchange=ev=>{spin=ev.target.checked};
if(matchMedia('(prefers-reduced-motion: reduce)').matches){spin=false;spinBox.checked=false}

/* pointer controls */
const ptrs=new Map();let pinch0=0;
stage.addEventListener('pointerdown',ev=>{ptrs.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});stage.setPointerCapture(ev.pointerId);
 if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch0=Math.hypot(a.x-b.x,a.y-b.y)}});
stage.addEventListener('pointermove',ev=>{const o=ptrs.get(ev.pointerId);if(!o)return;
 if(ptrs.size===1){th-=(ev.clientX-o.x)*.006;ph=Math.min(Math.max(ph-(ev.clientY-o.y)*.006,.2),2.9)}
 o.x=ev.clientX;o.y=ev.clientY;
 if(ptrs.size===2){const [a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0){want.dist=Math.min(Math.max(want.dist*pinch0/d,4),40)}pinch0=d}});
const up=ev=>{ptrs.delete(ev.pointerId);pinch0=0};
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
stage.addEventListener('wheel',ev=>{ev.preventDefault();want.dist=Math.min(Math.max(want.dist*(1+ev.deltaY*.001),4),40)},{passive:false});

const v=new T.Vector3();
const hud=document.getElementById('hud'),hudt=document.getElementById('hudt');let hk=0;
function frame(){requestAnimationFrame(frame);
 if(hud&&(hk++%6===0)){const az=((th*180/Math.PI)%360+360)%360,el=90-ph*180/Math.PI;hud.innerHTML=`AZ <b>${az.toFixed(1).padStart(5,'0')}°</b> · EL <b>${el.toFixed(1)}°</b> · RNG <b>${dist.toFixed(1)}</b>`;const d=new Date();hudt.innerHTML=`UTC <b>${d.toISOString().slice(11,19)}</b> · T+<b>13.8</b> GYR`}
 if(spin&&!ptrs.size)th+=.0015;
 tgt.x+=(want.x-tgt.x)*.06;dist+=(want.dist-dist)*.06;place();ren.render(scene,cam);
 const w=stage.clientWidth,h=stage.clientHeight;
 marks.forEach(m=>{v.copy(m.s.position);v.y+=m.s.position.y>0?.35:-.35;v.project(cam);const vis=v.z<1&&Math.abs(v.x)<1.05&&Math.abs(v.y)<1.05;
  m.el.style.display=vis?'':'none';m.el.style.left=(v.x*.5+.5)*w+'px';m.el.style.top=(-v.y*.5+.5)*h+'px'})}
go(E.length-1);want.x=0;want.dist=stage.clientWidth<600?56:21;frame();
}
