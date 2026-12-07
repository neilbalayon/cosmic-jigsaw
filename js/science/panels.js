/* Era rail, composition bars and Hubble constant chart */

/* rail */
const rail=document.getElementById('rail');
rail.innerHTML=E.map((e,i)=>`<button data-i="${i}" aria-pressed="false">${e.n}<span>${e.w}</span></button>`).join('');

/* composition bars */
const M=[["Dark energy",68.3,"var(--teal)"],["Dark matter",26.8,"#8b7bff"],["Ordinary matter",4.9,"var(--ember)"]];
document.getElementById('bars').innerHTML=M.map(m=>`<div class="row"><span>${m[0]}</span><div class="b" style="width:${m[1]}%;background:${m[2]}"></div><span class="v">${m[1]}%</span></div>`).join('');

/* H0 axis */
const H=[["CMB (Planck, ΛCDM)",67.4,.5,"var(--star)",0],["Red giants (CCHP)",70.39,0,"var(--dim)",1],["Distance Network 2026",73.5,.81,"var(--rose)",0]];
const ax=document.getElementById('h0axis'),lo=65.5,hi=75.5,p=v=>((v-lo)/(hi-lo)*100);
ax.innerHTML='<div class="ln"></div>'+[66,68,70,72,74].map(t=>`<span class="tk" style="left:${p(t)}%">${t}</span>`).join('')+
 H.map(h=>`<div class="pt" style="left:${p(h[1])}%;width:${Math.max(h[2]*2/(hi-lo)*100,3.5)}%;background:${h[3]}"></div><span class="pl" style="left:${Math.min(Math.max(p(h[1]),14),86)}%;top:${h[4]?76:6}px;color:${h[3]}">${h[0]} ${h[1]}</span>`).join('');
