// The background: one canvas that plays each design in turn and fades between them.
// The Horizon still behind it covers missing WebGL and the moment before the first frame.
// shade: how strongly the text side is darkened. shift: moves a design right on wide screens.
const SCENES=[
 {name:'horizon',palette:'Cobalt',shade:.38},
 {name:'satin',shade:.75},
 {name:'aurora',shade:.6},
 {name:'flute',shade:.85},
 {name:'mercury',shade:1},
 {name:'ribbon',shade:.9,shift:.2},
 {name:'caustic',shade:.85}];
const LOOP=12,HOLD=9,FADE=2,STILL_TIME=6.6,FRAME=1000/30,MAX_PIXELS=1500000;
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const canvas=document.querySelector('.gradient canvas'),shade=document.querySelector('.shade'),rows=[...document.querySelectorAll('[data-rows] a')];
let gl,ready=false,current=0,clock=0,time=STILL_TIME,last=0,frame=0;

function start(){
 gl=canvas.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
 if(!gl)return false;
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);
 for(const scene of SCENES)scene.program=scene.uniforms=null;
 return prepare(SCENES[0])&&finish(SCENES[0]);
}
// Compiling starts well before a design is needed, so the fade doesn't stutter.
function prepare(scene){
 if(scene.program)return true;
 scene.index=STR.findIndex(row=>row[0]===scene.name);
 const compile=(type,source)=>{const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);return shader};
 const program=scene.program=gl.createProgram();
 gl.attachShader(program,compile(gl.VERTEX_SHADER,VS));
 // A constant structure lets the driver drop the other nineteen branches.
 gl.attachShader(program,compile(gl.FRAGMENT_SHADER,FS.replace('uniform int S;',`const int S=${scene.index};uniform float shift;`).replace('vec2 p=(uv-.5)*2.;','vec2 p=(uv-.5-vec2(shift,0.))*2.;')));
 gl.bindAttribLocation(program,0,'a');
 gl.linkProgram(program);
 return true;
}
function finish(scene){
 if(scene.uniforms)return true;
 const {program,index}=scene;
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return false;
 gl.useProgram(program);
 const at=name=>gl.getUniformLocation(program,name),own=STR[index][2],palette=scene.palette||own;
 gl.uniform1f(at('signature'),palette===own?1:0);gl.uniform1f(at('SEED'),(4821%997)*.0137);gl.uniform1f(at('W'),0);gl.uniform1f(at('G'),.095);
 ['L0','L1','L2','L3','L4','AC','AD'].forEach((name,i)=>gl.uniform3fv(at(name),LAB[palette][i]));
 const points=new Float32Array(56),drift=new Float32Array(24),tuned=GP[index];
 if(tuned){points.set(tuned.P);drift.set(tuned.V)}
 gl.uniform4fv(at('P4'),points);gl.uniform4fv(at('V4'),drift);
 scene.uniforms={size:at('R'),time:at('T'),shift:at('shift')};
 return true;
}
function paint(scene,opacity){
 const {width,height}=canvas;
 gl.useProgram(scene.program);
 gl.uniform2f(scene.uniforms.size,width,height);gl.uniform1f(scene.uniforms.time,time);
 gl.uniform1f(scene.uniforms.shift,width>height?scene.shift||0:0);
 if(opacity<1){gl.enable(gl.BLEND);gl.blendColor(0,0,0,opacity)}else gl.disable(gl.BLEND);
 gl.drawArrays(gl.TRIANGLES,0,3);
}
function draw(){
 if(!ready||!canvas.clientWidth)return;
 const scale=Math.min(window.devicePixelRatio||1,2,Math.sqrt(MAX_PIXELS/(canvas.clientWidth*canvas.clientHeight)));
 const width=Math.max(1,Math.round(canvas.clientWidth*scale)),height=Math.max(1,Math.round(canvas.clientHeight*scale));
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;gl.viewport(0,0,width,height)}
 const scene=SCENES[current],next=SCENES[(current+1)%SCENES.length];
 let mix=Math.max(0,(clock-HOLD)/FADE);
 mix=mix*mix*(3-2*mix);
 paint(scene,1);
 if(mix>0)paint(next,mix);
 shade.style.opacity=scene.shade+(next.shade-scene.shade)*mix;
 canvas.classList.add('is-live');
 const lit=Math.floor(time/LOOP*rows.length);
 rows.forEach((row,i)=>row.classList.toggle('is-lit',i===lit));
}
function advance(seconds){
 time=(time+seconds)%LOOP;clock+=seconds;
 const following=(current+1)%SCENES.length;
 if(clock>1)prepare(SCENES[following]);
 // A design that can't be drawn is dropped, and the current one stays up.
 if(clock>HOLD&&!finish(SCENES[following])){SCENES.splice(following,1);if(following<current)current--;clock=0}
 if(clock>=HOLD+FADE){current=(current+1)%SCENES.length;clock=0}
}
const moving=()=>ready&&!reduceMotion.matches&&!document.hidden;
function tick(now){
 frame=0;
 if(!moving())return;
 const elapsed=now-last;
 if(elapsed>=FRAME-2){advance(Math.min(100,elapsed)/1000);last=now;draw()}
 wake();
}
function wake(){if(!frame&&moving())frame=requestAnimationFrame(tick)}
function settle(){
 // Reduced motion keeps one still frame of the first design.
 if(reduceMotion.matches){current=0;clock=0;time=STILL_TIME;draw()}
 wake();
}
canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();ready=false;canvas.classList.remove('is-live');shade.style.opacity=0});
canvas.addEventListener('webglcontextrestored',()=>{ready=start();current=0;clock=0;draw();wake()});
ready=start();
draw();settle();
new ResizeObserver(draw).observe(canvas);
reduceMotion.addEventListener('change',settle);
document.addEventListener('visibilitychange',wake);
