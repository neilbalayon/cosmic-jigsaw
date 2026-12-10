/* "Surprise me" opens a random case; the quiz asks which ring 10 random cases sit on */
(function(){
const rnd=document.getElementById('rnd'),qgo=document.getElementById('quizgo');
const pick=()=>Math.floor(Math.random()*T.length);
if(rnd)rnd.addEventListener('click',()=>{const i=pick();if(window.openCasePage)window.openCasePage(i);else{go(i);scrollTo({top:0,behavior:'smooth'})}});

const N=10;let qs=[],k=0,score=0,answered=false,lastFocus=null;
const el=document.createElement('div');el.id='quiz';el.className='qz';el.hidden=true;
el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Quiz');
el.innerHTML='<div class="qz-box"><div class="qz-top"><span class="qz-pos"></span><button class="qz-x" type="button" aria-label="Close quiz">&times;</button></div><div class="qz-body"></div></div>';
document.body.appendChild(el);
const body=el.querySelector('.qz-body'),pos=el.querySelector('.qz-pos');

function start(){const pool=T.map((t,i)=>i).filter(i=>!T[i].real);
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 qs=pool.slice(0,N);k=0;score=0;ask()}
function ask(){answered=false;const t=T[qs[k]],c=CATS[t.c];pos.textContent=`Question ${k+1} of ${qs.length} · Score ${score}`;
 body.innerHTML=`<div class="qz-kick" style="color:${c.c}">${c.n}</div><h2>${t.n}</h2><p class="qz-claim">${t.claim}</p>
 <p class="qz-ask">Where does the evidence put this?</p>
 <div class="qz-opts">${V.map((v,r)=>`<button type="button" data-r="${r}" style="--rc:${v.c}"><b>${v.n}</b><span>${v.d}</span></button>`).join('')}</div><div class="qz-res" aria-live="polite"></div>`;
 body.querySelector('.qz-opts button').focus({preventScroll:true});el.querySelector('.qz-box').scrollTop=0}
function answer(r){if(answered)return;answered=true;const t=T[qs[k]],ok=r===t.v,v=V[t.v];if(ok)score++;
 body.querySelectorAll('.qz-opts button').forEach(b=>{const x=+b.dataset.r;b.disabled=true;if(x===t.v)b.classList.add('right');else if(x===r)b.classList.add('wrong')});
 pos.textContent=`Question ${k+1} of ${qs.length} · Score ${score}`;
 const last=k===qs.length-1;
 body.querySelector('.qz-res').innerHTML=`<p class="qz-verdict ${ok?'ok':'no'}">${ok?'Correct.':'Not quite.'} It sits on <b style="color:${v.c}">${v.n}</b>.</p><p>${t.ev[0]}</p>
 <div class="qz-row"><button type="button" class="qz-open">Read the full case</button><button type="button" class="qz-next">${last?'See my score':'Next question'} &rarr;</button></div>`;
 body.querySelector('.qz-next').focus({preventScroll:true})}
function finish(){try{const b=+localStorage.getItem('cj-quizbest')||0;if(score>b)localStorage.setItem('cj-quizbest',score)}catch(e){}window.__badgeCheck&&window.__badgeCheck();const n=qs.length,msg=score>=9?'Expert investigator!':score>=7?'Sharp eye for evidence.':score>=4?'Good start. The full cases explain the tricky ones.':'Every case file shows how the evidence was weighed. Try a few, then play again.';
 pos.textContent='Quiz complete';
 body.innerHTML=`<h2 class="qz-score">${score} / ${n}</h2><p class="qz-claim">${msg}</p><div class="qz-row"><button type="button" class="qz-again">Play again</button><button type="button" class="qz-done">Back to the map</button></div>`;
 body.querySelector('.qz-again').focus({preventScroll:true})}
function open(){lastFocus=document.activeElement;el.hidden=false;document.documentElement.classList.add('cp-lock');start()}
function close(){el.hidden=true;document.documentElement.classList.remove('cp-lock');if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})}
if(qgo)qgo.addEventListener('click',open);
el.addEventListener('click',e=>{
 if(e.target===el||e.target.closest('.qz-x,.qz-done')){close();return}
 const o=e.target.closest('.qz-opts button');if(o){answer(+o.dataset.r);return}
 if(e.target.closest('.qz-next')){k++;k<qs.length?ask():finish();return}
 if(e.target.closest('.qz-again')){start();return}
 if(e.target.closest('.qz-open')){const i=qs[k];close();if(window.openCasePage)window.openCasePage(i)}});
addEventListener('keydown',e=>{if(!el.hidden&&e.key==='Escape'){e.stopPropagation();close()}},true);
})();
