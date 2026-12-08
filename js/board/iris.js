/* Iridescent animated background behind the sections below the map (a slow, dark flowing shader) */
{const cv=document.getElementById('iris'),gl=cv&&cv.getContext('webgl',{antialias:false,alpha:false,premultipliedAlpha:false});
 if(gl){const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',
 fs=`precision mediump float;uniform vec2 r;uniform float t;
 void main(){vec2 p=gl_FragCoord.xy/r.y*1.5;float s=t*.06;
  for(int i=1;i<7;i++){float f=float(i);p+=vec2(.42*sin(f*p.y+s+f*1.3),.42*cos(f*p.x*.9-s*1.1+f*.7))/f*1.6;}
  float v=.5+.5*sin(p.x*1.1+p.y*.9);
  vec3 c=.5+.5*cos(6.2831*(v*.9+vec3(.50,.62,.82)+.08*sin(s)));
  vec2 q=gl_FragCoord.xy/r;float vig=smoothstep(1.15,.25,length(q-.5));
  c=mix(vec3(.027,.035,.06),c,.30*vig*(.55+.45*v));
  gl_FragColor=vec4(c,1.);}`;
  const sh=(ty,src)=>{const o=gl.createShader(ty);gl.shaderSource(o,src);gl.compileShader(o);return o};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const ur=gl.getUniformLocation(pr,'r'),ut=gl.getUniformLocation(pr,'t');
  const fit=()=>{const k=.4;cv.width=Math.max(2,innerWidth*k|0);cv.height=Math.max(2,innerHeight*k|0);gl.viewport(0,0,cv.width,cv.height)};fit();addEventListener('resize',fit);
  let on=false,t0=performance.now();const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw=()=>{gl.uniform2f(ur,cv.width,cv.height);gl.uniform1f(ut,(performance.now()-t0)/1000+20);gl.drawArrays(gl.TRIANGLES,0,3)};
  const loop=()=>{if(!on||document.hidden)return;draw();requestAnimationFrame(loop)};
  const app=document.getElementById('app');
  new IntersectionObserver(es=>{const r=es[0].intersectionRatio;const want=r<.98;cv.classList.toggle('show',want);if(want&&!on){on=true;still?draw():loop()}else if(!want)on=false},{threshold:[0,.98,1]}).observe(app);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&on&&!still)loop()});
 }}
