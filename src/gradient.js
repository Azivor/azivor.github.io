// One live gradient per canvas[data-gradient]. The still behind each canvas covers
// missing WebGL, a lost context, and the moment before the first frame.
const LOOP=12,STILL_TIME=6.6,FRAME=1000/30,MAX_PIXELS=1500000;
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=false;
try{paused=localStorage.getItem('azivor-motion')==='paused'}catch{/* Storage can be blocked. */}
// Framing, as a fraction of the canvas: keeps a structure clear of the headline on wide screens.
const SHIFT={ribbon:.2};
const scenes=[];

function createScene(canvas){
 const index=STR.findIndex(row=>row[0]===canvas.dataset.gradient);
 if(index<0)return null;
 const palette=canvas.dataset.palette||STR[index][2],colors=LAB[palette],hero=canvas.closest('.hero');
 const scene={visible:true,time:STILL_TIME,last:0,ready:false};
 const time=hero?.querySelector('.loop-time'),rows=[...(hero?.querySelectorAll('[data-rows] a')||[])];
 let gl,uniforms;
 function setup(){
  gl=canvas.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
  if(!gl)return false;
  const compile=(type,source)=>{const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);return shader};
  const program=gl.createProgram();
  gl.attachShader(program,compile(gl.VERTEX_SHADER,VS));
  // A constant structure lets the driver drop the other nineteen branches.
  gl.attachShader(program,compile(gl.FRAGMENT_SHADER,FS.replace('uniform int S;',`const int S=${index};uniform float shift;`).replace('vec2 p=(uv-.5)*2.;','vec2 p=(uv-.5-vec2(shift,0.))*2.;')));
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){if(!gl.isContextLost())console.warn('Gradient:',gl.getProgramInfoLog(program));return false}
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const corner=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(corner);gl.vertexAttribPointer(corner,2,gl.FLOAT,false,0,0);
  const at=name=>gl.getUniformLocation(program,name);
  uniforms={size:at('R'),time:at('T'),shift:at('shift')};
  gl.uniform1f(at('signature'),palette===STR[index][2]?1:0);gl.uniform1f(at('SEED'),(4821%997)*.0137);gl.uniform1f(at('W'),0);
  gl.uniform1f(at('G'),canvas.dataset.grain===undefined?.095:Number(canvas.dataset.grain));
  ['L0','L1','L2','L3','L4','AC','AD'].forEach((name,i)=>gl.uniform3fv(at(name),colors[i]));
  const points=new Float32Array(56),drift=new Float32Array(24),tuned=GP[index];
  if(tuned){points.set(tuned.P);drift.set(tuned.V)}
  gl.uniform4fv(at('P4'),points);gl.uniform4fv(at('V4'),drift);
  return true;
 }
 scene.draw=()=>{
  if(!scene.ready||!canvas.clientWidth)return;
  const area=canvas.clientWidth*canvas.clientHeight;
  const scale=Math.min(window.devicePixelRatio||1,2,Math.sqrt(MAX_PIXELS/area));
  const width=Math.max(1,Math.round(canvas.clientWidth*scale)),height=Math.max(1,Math.round(canvas.clientHeight*scale));
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;gl.viewport(0,0,width,height)}
  gl.uniform2f(uniforms.size,width,height);gl.uniform1f(uniforms.time,scene.time);
  gl.uniform1f(uniforms.shift,width>height?SHIFT[canvas.dataset.gradient]||0:0);
  gl.drawArrays(gl.TRIANGLES,0,3);
  canvas.classList.add('is-live');
  if(!hero)return;
  hero.style.setProperty('--loop',(scene.time/LOOP).toFixed(4));
  if(time)time.textContent='00:'+scene.time.toFixed(2).padStart(5,'0');
  const lit=Math.floor(scene.time/LOOP*rows.length);
  rows.forEach((row,i)=>row.classList.toggle('is-lit',i===lit));
 };
 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();scene.ready=false;canvas.classList.remove('is-live')});
 canvas.addEventListener('webglcontextrestored',()=>{scene.ready=setup();scene.draw();wake()});
 scene.ready=setup();
 return scene;
}

const moving=()=>!paused&&!reduceMotion.matches&&!document.hidden;
let frame=0;
function tick(now){
 frame=0;
 if(!moving())return;
 let active=false;
 for(const scene of scenes){
  if(!scene.visible||!scene.ready)continue;
  active=true;
  const elapsed=now-scene.last;
  if(elapsed<FRAME-2)continue;
  scene.time=(scene.time+Math.min(100,elapsed)/1000)%LOOP;scene.last=now;
  scene.draw();
 }
 if(active)wake();
}
function wake(){if(!frame&&moving())frame=requestAnimationFrame(tick)}

const switches=[...document.querySelectorAll('.loop')];
function showMotion(){
 const still=paused||reduceMotion.matches;
 for(const button of switches){button.hidden=reduceMotion.matches||!scenes.length;button.setAttribute('aria-label',still?'Play background':'Pause background');button.classList.toggle('is-paused',still)}
 if(reduceMotion.matches)for(const scene of scenes){scene.time=STILL_TIME;scene.draw()}
 wake();
}
for(const button of switches)button.addEventListener('click',()=>{
 paused=!paused;
 try{localStorage.setItem('azivor-motion',paused?'paused':'playing')}catch{/* The choice still applies to this page. */}
 showMotion();
});
for(const canvas of document.querySelectorAll('canvas[data-gradient]')){
 const scene=createScene(canvas);
 if(!scene?.ready)continue;
 scenes.push(scene);scene.draw();
 new IntersectionObserver(([entry])=>{scene.visible=entry.isIntersecting;wake()}).observe(canvas);
 new ResizeObserver(()=>scene.draw()).observe(canvas);
}
reduceMotion.addEventListener('change',showMotion);
document.addEventListener('visibilitychange',wake);
showMotion();
