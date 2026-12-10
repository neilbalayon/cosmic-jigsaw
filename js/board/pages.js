/* Pages: the 3D map is the home page; About and All cases open as their own pages.
   Addresses: index.html (map), index.html#about, index.html#cases. Case pages (#view/...) open on top of whichever page you are on. */
(function(){
const app=document.getElementById('app'),about=document.getElementById('about'),cases=document.getElementById('cases'),
 why=document.querySelector('.band.why'),foot=document.querySelector('footer.band');
if(!app||!about||!cases)return;
const PAGES={map:[app],about:[about,why,foot],cases:[cases,foot]};
const TITLES={map:'The Cosmic Jigsaw',about:'About · The Cosmic Jigsaw',cases:'All cases · The Cosmic Jigsaw'};
const all=[app,about,cases,why,foot].filter(Boolean);
/* a "back to the map" button at the top of the About and All cases pages */
[about,cases].forEach(sec=>{const w=sec.querySelector('.wrap')||sec;const a=document.createElement('a');a.href='#map';a.className='to-map';
 a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="3.5"/><circle cx="12" cy="12" r="2"/></svg><span>Open the 3D map</span>';w.prepend(a)});
let view=null;
function setView(v,{scroll=true}={}){if(!PAGES[v])v='map';if(v===view)return;const was=view;view=v;
 all.forEach(el=>{el.hidden=!PAGES[v].includes(el)});document.body.dataset.view=v;
 document.querySelectorAll('nav.site .links a[href="#about"],nav.site .links a[href="#cases"]').forEach(a=>{a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+v);if(a.hasAttribute('aria-current'))a.setAttribute('aria-current','page')});
 if(!document.querySelector('.cp:not([hidden])'))document.title=TITLES[v];
 if(scroll)window.scrollTo(0,0);
 /* the 3D view measured 0×0 while hidden, so let it re-measure */
 if(v==='map'&&was){requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')))}}
window.__setView=setView;window.__view=()=>view;
function fromHash(first){const h=location.hash;
 if(h==='#about')setView('about');else if(h==='#cases')setView('cases');
 else if(h.startsWith('#view/')){if(first||!view)setView('map',{scroll:false})}
 else{setView('map');if(h==='#map'){try{history.replaceState(history.state,'',location.pathname+location.search)}catch(e){}}}}
addEventListener('hashchange',()=>fromHash(false));
/* the sidebar link now opens the All cases page */
const sl=document.querySelector('.side-link');if(sl){sl.href='#cases';sl.textContent='Browse all cases →'}
/* the brand logo always returns to the map without reloading */
document.querySelectorAll('nav.site .brand').forEach(b=>b.setAttribute('href','#map'));
fromHash(true);
})();
