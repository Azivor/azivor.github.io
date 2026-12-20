(()=>{
// Gradient structures: shader, palettes and tuned parameters from the "Gradient structures" artifact.
// Data only. src/gradient.js draws it; scripts/build.mjs joins the two into /gradient.js.
const STR=[
 ['mesh','Points · Blend','Blush','grid'],
 ['rise','Height · Spread','Amber','card'],
 ['fall','Depth · Sag','Dusk','index'],
 ['glow','Stretch · Halo','Mint','mark'],
 ['beam','Width · Bend','Iris','side'],
 ['eclipse','Curve · Rim','Graphite','dial'],
 ['aura','Streaks · Pools','Cobalt','title'],
 ['ribbon','Width · Twist','Scarlet','type'],
 ['drift','Thickness · Wave','Lagoon','mark'],
 ['rays','Spread · Reach','Ember','side'],
 ['horizon','Curve · Haze','Midnight','spec'],
 ['line','Length · Bloom','Signal','end'],
 ['mercury','Flow · Polish','Alloy','mark'],
 ['flute','Glass · Pitch','Solar','type'],
 ['vortex','Depth · Sweep','Ultraviolet','dial'],
 ['satin','Bias · Fold','Rouge','side'],
 ['caustic','Tide · Focus','Reef','mark'],
 ['corona','Arc · Glow','Helios','spec'],
 ['strata','Drift · Layer','Mineral','grid'],
 ['aurora','Veil · Light','Boreal','title']];
const PAL={
 Alloy:['#09091b','#222059','#8679c4','#aeeafa','#fffcec','#fda478','#5755fb'],
 Solar:['#180619','#701035','#f34121','#ffa52a','#fff4af','#b2eafa','#4521ba'],
 Ultraviolet:['#08041a','#21105c','#6737ff','#d38cff','#fffad9','#42f2ff','#e22b7c'],
 Rouge:['#170420','#510624','#bf0c45','#fa5062','#ffd5a3','#ffd7b6','#ff4566'],
 Reef:['#02132e','#003b68','#008691','#53e1cb','#efffda','#cfffea','#2983ef'],
 Helios:['#070812','#2f164a','#af3143','#ff8721','#fff7cd','#ffdb89','#6650ff'],
 Mineral:['#151322','#413456','#9e5970','#e59770','#ffdeb2','#edcb9c','#556cb3'],
 Boreal:['#04091d','#092354','#035d69','#12d99c','#d4ffa9','#a181ff','#4347e6'],
 Ember:['#2c201c','#7e361f','#e05d21','#fc873c','#feb77e','#feb77e','#feb77e'],
 Amber:['#31221d','#6b3a1f','#bc6c2c','#e09d5a','#fcd29a','#fcd29a','#fcd29a'],
 Dusk:['#110700','#303f55','#546885','#bd9695','#f0c1a9','#f0c1a9','#f0c1a9'],
 Blush:['#ffd8b3','#d3eeff','#dbd0fa','#ffaec8','#e9dfdd','#ffeef5','#f0c8d8'],
 Graphite:['#1c1e1e','#2e3030','#6e6f70','#919393','#c7c7c7','#c7c7c7','#c7c7c7'],
 Midnight:['#1e201f','#283175','#3b4ccd','#7b97fe','#9aace6','#9aace6','#9aace6'],
 Signal:['#262649','#3e3eca','#4a64f1','#4dc5f7','#c2d3f7','#8da6f8','#f0a0e0'],
 Lagoon:['#1e2e37','#224353','#2a8298','#58b5c1','#fdffff','#e9957d','#f08068'],
 Cobalt:['#1d2735','#1c2c6a','#206dc2','#85b8dd','#d8c5c9','#ff9c50','#003d85'],
 Scarlet:['#001e24','#512f34','#a83b36','#ff4e37','#f5b39c','#7ccfff','#a3554c'],
 Mint:['#74ffca','#8bffd6','#b0ffe9','#d0ffff','#ebffff','#d5fffd','#d5fffd'],
 Iris:['#150046','#060615','#07051f','#5b53e6','#c7b1fb','#c3aff4','#c3aff4']};
const GP=[{P:[-0.7893, 0.9702, -1.189, 0.6162, 0.954, 0.8165, 0.394, 0.0845, 0.1484, 0.1852, -1.5316, -0.9546, 0.2381, 2.752, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -0.5, 0.5, 0.6, 0.6, 0.0, 0.5, 0.5, 0.6, 0.6, 0.0, 0.0, -0.5, 0.6, 0.6, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],V:[-0.0733, 0.0032, -0.1376, -0.0, -0.0, 0.2113, -0.1223, 0.0002, -0.0, 0.0628, 0.2253, 0.0013, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]},{P:[-0.0917, -0.6498, 2.8119, 1.0823, -0.488, 1.191, 2.1463, -0.0003, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -0.5, 0.5, 0.0, 0.6, 0.0, 0.5, 0.5, 0.6, 0.6, 0.0, -0.0, -0.5, 0.6, 0.6, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.2777, 0.3847, 0.3378, 0.2421, 0.4638, 0.5625, 0.5309, 0.4481, 0.4787, 0.4822, 0.4727, 0.472],V:[-0.028, -0.0043, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]},{P:[-0.0001, 0.0508, 1.1855, 0.5276, 0.2603, -0.0375, 0.711, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.4357, 0.373, 0.3479, 0.9169, -0.0248, -0.0279, 1.394, 0.2257, 0.7113, -0.0305, 0.0, 0.0002, 0.8502, 0.751, 0.0739, 0.0, -0.0238, -0.0301, -0.0273, -0.0218, -0.0223, -0.0218, -0.0203, -0.0311, -0.0001, 0.0082, -0.0002, -0.0648, 0.0616, -0.0001, 0.0207, 0.0729],V:[0.0, 0.0, 0.0, -0.0086, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]},{P:[-0.3777, 0.1734, 0.5619, 0.8367, 0.9002, 0.9939, -0.8391, 1.1243, 1.0029, 0.4121, 1.0814, -0.879, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -0.3786, 0.6916, 1.1014, 1.0617, -0.1147, 1.5204, 0.5434, 0.7363, 1.0993, 0.046, -0.051, -0.7644, 0.653, 0.3645, -0.0417, 0.0, 0.0957, 0.0281, 0.0027, 0.0426, -0.0414, -0.0225, 0.0, 0.0233, -0.0528, -0.0009, 0.0006, 0.0645, -0.1132, -0.1072, -0.0296, 0.1369],V:[0.035, -0.025, 0, 0, 0, -0.03, 0.035, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]},{P:[-1.0073, 0.7204, 1.5018, -0.001, 0.474, 0.3099, 0.4554, 0.3363, 0.2066, 0.3079, 0.263, 0.38, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1.9407, 0.6967, 0.2431, 0.5049, 0.3824, 0.4618, 1.0294, 1.1621, 1.2362, -1.1999, 0.8791, 0.7566, 1.7665, 1.8356, 0.9929, 0.0, -0.0451, 0.0997, 0.1819, 0.1249, 0.1955, 0.0223, 0.0505, 0.0537, 0.4072, 0.2382, -0.0682, 0.0378, 0.5233, 0.583, 0.4518, 0.0269],V:[0.04, 0.025, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]},{P:[-1.4254, -1.7125, 2.2922, 0.7783, 1.3929, 0.7088, 0.9268, -0.2435, 0.8209, 1.1931, 0.062, 0.4043, 0.1297, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1.5963, 0.6543, 0.6203, 0.1677, 0.3468, 0.2385, 0.222, 0.6646, 0.8864, -0.3329, -0.0467, -0.2172, 0.345, 0.8297, 0.1093, 0.0, -0.0, 0.0, 0.0, 0.0, 0.0, 0.1612, 0.1757, 0.0458, -0.0841, 0.0898, 0.1882, 0.0661, -0.0072, 0.0182, 0.1396, 0.1397],V:[-0.1957, 0.0933, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]},{P:[-0.0496, -0.2724, 0.0, 0.1185, 0.3682, 0.6961, -0.1691, -0.5296, 0.3763, 0.2733, 0.1235, -3.9757, 1.0312, 0.735, -0.0788, 0.7809, 0.3022, 0.6771, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -0.2049, 0.3796, 0.7463, 0.2484, 0.4477, 0.4604, 0.664, 0.3841, 0.2219, 0.8744, 0.2094, -0.6072, 0.6173, 0.1625, 0.149, 0.0, -0.7, -0.5667, -0.6976, -0.5674, -0.4545, -0.2061, -0.0819, -0.1604, -0.0072, -0.0282, -0.0331, -0.1096, 0.7, -0.2539, -0.7, 0.7],V:[-0.003, 0, 0.0, 0.0, 0.0, 0.0, 0.0, -0.001, -0.04, 0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]},{P:[0.9379, 0.158, 0.0418, -0.1258, -0.0815, 0.2354, -0.0937, 1.4452, -0.0024, 9.5738, 16.2214, 0.1315, 0.5258, 0.3262, 0.7797, 0.9758, 0.2261, 0.6891, 1.0901, 0.0841, 0.0462, 0.1425, 1.0, -0.0076, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0],V:[0.0, 0.0683, 0.0, -0.0929, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]},{P:[-0.6406, 0.6551, 0.7715, 0.0976, -0.034, -0.1123, 0.3534, 0.208, -0.2605, 0.1791, -0.0977, 0.043, 0.0844, -0.0943, 0.74, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -0.3399, 0.4062, 0.5258, 0.7251, 0.6266, 0.3939, 0.5731, 0.4298, 0.6396, 0.6114, 0.4261, -0.7971, 2.4993, 0.4379, 0.2904, 0.3, 0.0265, 0.0002, -0.005, 0.0029, 0.3132, 0.1983, 0.2786, 0.3022, 0.1576, -0.2402, -0.2058, 0.3302, 0.5483, 0.0565, -0.4799, 0.0431],V:[0.0, 0.0, 0.0, 0.0, 0.0186, 0.0965, 0.0, 0.0, 0.0, -0.0163, 0.0895, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]},{P:[0.0276, 1.3622, 0.1114, -0.7069, 0.2636, 0.5389, -0.5657, 0.188, 0.1014, -0.2438, 0.2145, 0.8037, -0.0863, 0.2185, 0.5536, 0.036, 0.2518, 0.4309, 0.5069, 0.1828, -0.0728, 0.3542, 0.0, 0.661, -0.6382, -0.1379, 0.2163, 0.4883, 0.0943, 0.9567, 1.2729, 0.1385, 0.3055, -0.8449, 0.2329, -0.3832, 0.3633, 0.4337, 0.2921, 0.0, 0.1062, -0.143, 0.1845, 0.029, 0.058, -0.1273, -0.1622, -0.0054, -0.0749, 0.0, -0.0455, 0.0261, -0.0284, -0.0129, -0.0305, 0.1484],V:[0.0, 0.0, 0.0, 0.22, 0.0, 0.0, -0.0656, 0.0, 0.0, 0.22, 0.0, 0.0, -0.0757, 0.0, 0.0, -0.0001, 0.0, 0.0, -0.017, 0.0, 0.0, 0.0, 0.0, 0.0]},{P:[-0.1409, -2.55, 2.2643, -0.2114, 1.0184, 0.7569, 5.9998, 0.3093, 0.045, 0.9828, 0.1167, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1.21, -1.1915, 0.2087, 0.1616, -0.5462, -0.3925, -1.108, 0.323, 1.7272, -0.0791, 1.548, 0.7569, 2.4988, 0.476, 0.0135, 0.0, -0.0812, -0.2193, -0.2431, -0.13, -0.1084, 0.0484, -0.0016, -0.0668, -0.0328, 0.1156, 0.0639, -0.0139, 0.0375, 0.1011, 0.0792, 0.0631],V:[0.0013, 0.0021, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]},{P:[-0.002, 0.0938, 0.1154, 1.3366, 2.6707, -0.1411, 0.7467, 0.998, 0.7236, 0.2079, 0.1233, 1.0965, 0.0282, 0.6445, 0.4505, 0.1549, 0.0273, 1.0527, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, -1.0289, 1.6, 0.25, 2.2044, -0.2038, -1.594, -0.2652, 0.1265, 0.9941, 0.1001, -0.3761, 0.4241, 0.6421, 0.318, -0.2169, 0.0, 0.0101, 0.1029, 0.1054, 0.0469, 0.0331, 0.0011, -0.0351, -0.135, 0.2044, 0.2102, -0.0001, -0.1246, 0.1148, 0.0705, 0.0647, 0.0583],V:[0.0279, 0.0487, 0.0, 0.0, -0.0051, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0]}];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const lab=h=>{const [r,g,b]=rgb(h).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
 const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),q=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
 return [.2104542553*l+.793617785*m-.0040720468*q,1.9779984951*l-2.428592205*m+.4505937099*q,.0259040371*l+.7827717662*m-.808675766*q]};
const LAB={};for(const k in PAL)LAB[k]=PAL[k].map(lab);

const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform float signature;uniform vec2 R;uniform float T,SEED,G,W;uniform int S;
uniform vec3 L0,L1,L2,L3,L4,AC,AD;
uniform vec4 P4[14];uniform vec4 V4[6];
float hq(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h(vec2 p){return hq(p*7.13+SEED*31.7);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
vec3 lab2lin(vec3 c){float l=c.x+.3963377774*c.y+.2158037573*c.z,m=c.x-.1055613458*c.y-.0638541728*c.z,s=c.x-.0894841775*c.y-1.291485548*c.z;l=l*l*l;m=m*m*m;s=s*s*s;
 return vec3(4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s);}
vec3 lin2srgb(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
vec3 rampL(float t){t=clamp(t,0.,1.)*4.;vec3 c=mix(L0,L1,clamp(t,0.,1.));c=mix(c,L2,clamp(t-1.,0.,1.));c=mix(c,L3,clamp(t-2.,0.,1.));return mix(c,L4,clamp(t-3.,0.,1.));}
vec3 ramp(float t){return lab2lin(rampL(t));}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float sq(float x){return x*x;}
float ga(float x,float s){return exp(-x*x/(s*s));}
float ph;
float blobs(vec2 w){
 vec2 d0=(w-vec2(P4[6].x,P4[6].y))/vec2(P4[6].z,P4[6].w);vec2 d1=(w-vec2(P4[7].y,P4[7].z))/vec2(P4[7].w,P4[8].x);vec2 d2=(w-vec2(P4[8].z,P4[8].w))/vec2(P4[9].x,P4[9].y);
 return P4[7].x*exp(-dot(d0,d0))+P4[8].y*exp(-dot(d1,d1))+P4[9].z*exp(-dot(d2,d2));}
float grid(vec2 u){vec4 a=vec4((.5+.5*cos(3.14159*clamp((u.x-0.0000)*3.,-1.,1.))),(.5+.5*cos(3.14159*clamp((u.x-0.3333)*3.,-1.,1.))),(.5+.5*cos(3.14159*clamp((u.x-0.6667)*3.,-1.,1.))),(.5+.5*cos(3.14159*clamp((u.x-1.0000)*3.,-1.,1.))));vec4 b=vec4((.5+.5*cos(3.14159*clamp((u.y-0.0000)*3.,-1.,1.))),(.5+.5*cos(3.14159*clamp((u.y-0.3333)*3.,-1.,1.))),(.5+.5*cos(3.14159*clamp((u.y-0.6667)*3.,-1.,1.))),(.5+.5*cos(3.14159*clamp((u.y-1.0000)*3.,-1.,1.))));return b.x*dot(a,vec4(P4[10].x,P4[10].y,P4[10].z,P4[10].w))+b.y*dot(a,vec4(P4[11].x,P4[11].y,P4[11].z,P4[11].w))+b.z*dot(a,vec4(P4[12].x,P4[12].y,P4[12].z,P4[12].w))+b.w*dot(a,vec4(P4[13].x,P4[13].y,P4[13].z,P4[13].w));}
void main(){
 vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;
 vec2 p=(uv-.5)*2.;if(asp>1.)p.y/=asp;else p.x*=asp;
 ph=6.2831853*(T-6.6)/12.;
 // Secondary motion keeps the quieter presets moving throughout the cycle.
 if(S==10)p.y-=.043;
 if(S==10||S==1||S==2){
  p+=vec2(.055*(1.-cos(ph)),.065*sin(ph)+.023*sin(2.*ph));
 }
 float t=1.7*sin(6.2831853*T/12.)+3.;
 vec2 w=p+step(.001,abs(SEED-10.9881))*.075*vec2(sin(SEED),cos(SEED))+W*.12*vec2(n(p*.9+vec2(1.3*sin(ph),SEED))-.5,n(p*.9+vec2(SEED,1.3*cos(ph))+7.)-.5);
 vec3 col;float v=0.;float bl=(((P4[6].z>0.)?blobs(w):0.)+((S!=0)?grid(p*.5+.5):0.))*mix(1.,.5+.5*cos(ph),P4[9].w);
 // Mercury: curved mirror bands in a slowly changing reflection field.
 if(S==12){
  vec2 q=rot(.54)*w*.94;
  float a=sin(2.9*q.x+.58*cos(ph)+1.17*sin(q.y*2.1+.63*sin(ph)));
  float b=sin(3.4*q.y+.63*sin(ph)-1.57*a);
  float d=.44*a+.49*b+.18*cos(4.*q.x-2.6*q.y+.66*sin(ph));
  float l=.18+.15*d+.60*ga(d-.21,.26)+.32*ga(d+.54,.13);
  col=ramp(l+.15*ga(d-.02,.04));
  col=mix(col,lab2lin(AC),.72*ga(d+.08,.079));
  col+=lab2lin(L4)*(.44*ga(d-.08,.03)+.2*ga(d+.62,.032));
 }
 // Flute: refraction through a bank of rounded glass ribs.
 else if(S==13){
  vec2 q=rot(-.15)*w;
  float f=fract(10.*q.x+.27*sin(ph))-.5;
  float slope=f/sqrt(.269-f*f);
  vec2 r=q+vec2(.085*slope,.042*slope);
  float d=r.y-.5*sin(2.25*r.x+.48*cos(ph))+.11*sin(ph);
  float v1=ga(d,.52)*ga(r.x+.13,1.32);
  col=ramp(.06+.72*v1+.075*slope+.15*ga(d+.13,.13));
  col+=lab2lin(AC)*ga(f+.423,.024)*(.022+.21*v1);
  col+=lab2lin(AD)*ga(d-.63,.25)*ga(q.x+.48,.68);
 }
 // Vortex: a broad, gently bending colour front.
 else if(S==14){
  vec2 q=w-vec2(.79+.082*sin(ph),-.68+.074*cos(ph));
  float r=length(q*vec2(.87,1.));
  float d=r-.95+.09*q.x-.12*q.x*q.y;
  float fall=ga(q.x+.28,1.06);
  float l=.105+.092*(1.+w.x)+.19*ga(d,.66)+.12*ga(d,.24)*fall;
  col=ramp(l);
  col=mix(col,lab2lin(AC),.23*ga(d-.05,.37)*ga(q.x+.04,.79));
  col=mix(col,lab2lin(AD),.18*ga(d+.19,.4)*ga(q.x+.88,.66));
 }
 // Satin: grazing light between overlapping folds.
 else if(S==15){
  vec2 q=rot(-.68)*w;
  float d=q.y+.27*cos(q.x*2.25+.73*sin(ph))+.12*sin(3.1*q.y+q.x*1.75-.69*sin(ph));
  float a=6.8*d+1.17*sin(2.7*q.x+2.*d+.7*cos(ph));
  float f=.5+.5*sin(a);
  float l=.07+.32*f+.37*pow(f,5.)+.185*ga(cos(a)-.18,.28)*f;
  col=ramp(l*(.8+.2*cos(3.*q.x+d+ph)));
  col+=lab2lin(AC)*.052*ga(cos(a)-.25,.13)*f;
 }
 // Caustic: intersecting waves focused at the crests.
 else if(S==16){
  vec2 q=rot(.24)*w*2.87;
  float light=0.;
  for(int i=0;i<4;i++){
   float k=float(i);
   q=rot(1.36)*q+vec2(.68*sin(q.y*1.65+.81*sin(ph)+k),.55*cos(q.x*1.41-.78*sin(ph)));
   float d=sin(q.x+.87*cos(q.y+.8*sin(ph)))+cos(q.y-.63*sin(q.x-.79*sin(ph)));
   light+=(.22*ga(d,.139)+.4*ga(d,.42))/ (1.+.28*k);
  }
  col=ramp(.1+.23*(w.y+.9)+light*.47);
  col+=lab2lin(AC)*.106*light*light;
 }
 // Corona: a diffused amber glow beyond the edge of the frame.
 else if(S==17){
  vec2 q=w-vec2(.69+.115*cos(ph),-1.19+.072*sin(ph));
  q.x*=.79;
  float d=length(q)-.79;
  float l=.065+.24*ga(d,.86)+.28*ga(d,.38)+.18*ga(d+.025,.14)*ga(q.x+.08,.64);
  col=ramp(l);
  col=mix(col,lab2lin(AD),.09*ga(d-.51,.53)*ga(q.x+.42,1.1));
  col+=lab2lin(AC)*.11*ga(d,.24)*ga(q.x+.05,.46);
 }
 // Strata: terraces separated by bands of atmospheric haze.
 else if(S==18){
  float l=.24+.37*(w.y+1.);
  for(int i=0;i<7;i++){
   float k=float(i);
   float x=w.x*(1.85+.16*k)+.43*sin(ph+k);
   float y=.52-.216*k+.125*sin(x+k*1.8)+.047*cos(2.2*x-k+.33*cos(ph));
   float d=w.y-y;
   float level=.73-.102*k+.08*cos(x+ph)+.14*exp(-abs(d)*8.);
   l=mix(l,level,1.-smoothstep(-.016,.023,d));
  }
  col=ramp(l);
 }
 // Aurora: tapered curtains with fine vertical striations.
 else if(S==19){
  vec2 q=rot(.21)*w;
  col=ramp(.035+.18*(.5+.5*q.y));
  for(int i=0;i<3;i++){
   float k=float(i);
   float x=q.x+.095*q.y+.135*cos(ph+k);
   float d=q.y+.32-k*.26-.18*sin(3.2*x+.76*sin(ph)+k)-.077*sin(6.7*x-.81*sin(ph));
   float streak=.7+.3*n(vec2(x*62.,k+1.1*sin(ph)));
   float env=ga(x+.54-.51*k,.73)*streak;
   float veil=(.82*ga(d,.41)*smoothstep(-.06,.14,d)+.37*ga(d,.06))*env;
   col+=mix(lab2lin(L3),lab2lin(AC),smoothstep(-.1,.65,d+.15*k))*veil;
   col+=lab2lin(L4)*.15*ga(d,.023)*env;
  }
 }
 else if(S==0){
  vec2 c0=vec2((P4[0].x+V4[0].x*1.909859*sin(ph)),(P4[0].y+V4[0].y*1.909859*sin(ph))),c1=vec2((P4[0].z+V4[0].z*1.909859*sin(ph)),(P4[0].w+V4[0].w*1.909859*sin(ph))),c2=vec2((P4[1].x+V4[1].x*1.909859*sin(ph)),(P4[1].y+V4[1].y*1.909859*sin(ph))),c3=vec2((P4[1].z+V4[1].z*1.909859*sin(ph)),(P4[1].w+V4[1].w*1.909859*sin(ph))),c4=vec2((P4[2].x+V4[2].x*1.909859*sin(ph)),(P4[2].y+V4[2].y*1.909859*sin(ph))),c5=vec2((P4[2].z+V4[2].z*1.909859*sin(ph)),(P4[2].w+V4[2].w*1.909859*sin(ph)));
  float e=P4[3].x,k=P4[3].y;
  float w0=pow(1./(dot(w-c0,w-c0)+e),k),w1=pow(1./(dot(w-c1,w-c1)+e),k),w2=pow(1./(dot(w-c2,w-c2)+e),k),w3=pow(1./(dot(w-c3,w-c3)+e),k),w4=pow(1./(dot(w-c4,w-c4)+e),k),w5=pow(1./(dot(w-c5,w-c5)+e),k);
  col=lab2lin((L0*w0+L1*w1+L2*w2+L3*w3+L4*w4+AC*w5)/(w0+w1+w2+w3+w4+w5));
 }else if(S==1){
  vec2 q=(w-vec2((P4[0].x+V4[0].x*1.909859*sin(ph)),(P4[0].y+V4[0].y*1.909859*sin(ph))))/vec2(P4[0].z,P4[0].w);float g=exp(-dot(q,q));
  v=P4[1].x+P4[1].y*pow(g,P4[1].z)-P4[1].w*w.y+bl;col=ramp(v);
 }else if(S==2){
  float y=w.y+P4[0].x*w.x*w.x+.04*sin(w.x*1.7+ph);
  v=P4[0].y+P4[0].z/(1.+exp(-(y-(P4[0].w+V4[0].w*1.909859*sin(ph)))/P4[1].x))+P4[1].y*w.y;col=ramp(pow(clamp(v+bl,0.,1.),P4[1].z));
 }else if(S==3){
  vec2 q=rot(P4[0].z)*(w-vec2((P4[0].x+V4[0].x*1.909859*sin(ph)),(P4[0].y+V4[0].y*1.909859*sin(ph))))*vec2(P4[0].w,P4[1].x);float a=exp(-dot(q,q));
  vec2 q2=(w-vec2((P4[1].y+V4[1].y*1.909859*sin(ph)),(P4[1].z+V4[1].z*1.909859*sin(ph))))*vec2(P4[1].w,P4[2].x);float b=P4[2].y*exp(-dot(q2,q2));
  v=P4[2].z+P4[2].w*(1.-(1.-a)*(1.-b))+bl;col=ramp(v);
 }else if(S==4){
  vec2 c=vec2((P4[0].x+V4[0].x*1.909859*sin(ph)),(P4[0].y+V4[0].y*1.909859*sin(ph)));float d=length(w-c)-P4[0].z;
  float vin=P4[0].w+P4[1].x*exp(-dot(w-vec2(P4[1].y,P4[1].z),w-vec2(P4[1].y,P4[1].z))/(P4[1].w*P4[1].w));
  float vout=P4[2].x+P4[2].y*(1.-exp(-max(d,0.)/P4[2].z));
  v=mix(vin,vout,smoothstep(-P4[2].w,P4[2].w,d))+bl;col=ramp(v);
 }else if(S==5){
  vec2 c=vec2((P4[0].x+V4[0].x*1.909859*sin(ph)),(P4[0].y+V4[0].y*1.909859*sin(ph)));float d=length(w-c)-P4[0].z;
  float vin=P4[0].w+P4[1].x*(1.-exp(d/P4[1].y))+P4[1].z*dot(normalize(w-c),vec2(-.7071,-.7071));
  float vout=P4[1].w+P4[2].x*exp(-d/P4[2].y);
  v=mix(vin,vout,smoothstep(-P4[2].z,P4[2].z,d))+P4[2].w*exp(-d*d/(P4[3].x*P4[3].x))+bl;col=ramp(v);
 }else if(S==6){
  vec2 pc=vec2((P4[0].x+V4[0].x*1.909859*sin(ph)),(P4[0].y+V4[0].y*1.909859*sin(ph)));v=P4[0].z+P4[0].w*exp(-dot(w-pc,w-pc)/(P4[1].x*P4[1].x))-P4[1].y*w.y-P4[1].z*w.x;
  vec2 sp=vec2((P4[1].w+V4[1].w*1.909859*sin(ph)),(P4[2].x+V4[2].x*1.909859*sin(ph)));float an=(P4[2].y+V4[2].y*1.909859*sin(ph));vec2 dir=vec2(cos(an),sin(an)),nr=vec2(-dir.y,dir.x);
  float along=dot(w-sp,dir),across=dot(w-sp,nr)+P4[3].z*along*along;
  v+=P4[3].w*exp(-sq((across+P4[4].x)/P4[4].y))+bl;
  col=ramp(v);
  float s=exp(-across*across/(P4[2].z*P4[2].z))*smoothstep(P4[2].w,P4[2].w+.9,along);
  vec3 sc=mix(lab2lin(AD),lab2lin(AC),clamp(.5+along*P4[3].x,0.,1.));
  col=mix(col,sc,clamp(s*P4[3].y,0.,1.));
}else if(S==7){
  vec2 dr=vec2(cos(P4[0].x),sin(P4[0].x)),nr=vec2(-dr.y,dr.x);float a=dot(w,dr),b=dot(w,nr);
  float bc=(P4[0].y+V4[0].y*1.909859*sin(ph))+P4[0].z*a+(P4[0].w+V4[0].w*1.909859*sin(ph))*a*a+P4[1].x*a*a*a;float sl=P4[0].z+2.*(P4[0].w+V4[0].w*1.909859*sin(ph))*a+3.*P4[1].x*a*a;
  float d=(b-bc)/sqrt(1.+sl*sl);
  float c=cos(1.23*a-.03+.115*sin(ph));float hw=max(P4[1].y+P4[1].z*a,.02)*(abs(c)+P4[5].y);float r=d/hw;
  float body=exp(-pow(abs(r),P4[2].y)*(r>0.?1.:1./P4[2].z));
  v=P4[2].w+P4[5].w*w.y+body*(P4[3].x+P4[3].y*r)+P4[4].w*exp(-max(abs(d)-hw,0.)/P4[5].x)+bl;col=ramp(v);
  float rs=clamp(c*6.,0.,1.);
  float rim=P4[3].z*(max(rs,0.)*exp(-sq((r-P4[3].w)/P4[4].x))+max(-rs,0.)*exp(-sq((r+P4[3].w)/P4[4].x)));
  col=mix(col,lab2lin(AC),clamp(rim,0.,1.));
  float gl=0.32*P4[4].y*exp(-c*c/(P4[4].z*P4[4].z))*exp(-d*d/(P4[1].y*P4[1].y*.25));
  col=mix(col,lab2lin(AD),clamp(gl,0.,1.));
 }else if(S==8){
  v=P4[0].x+P4[0].y/(1.+exp((w.y-P4[0].z)/P4[0].w));
  float yb=(P4[1].x+V4[1].x*1.909859*sin(ph))+(P4[1].y+V4[1].y*1.909859*sin(ph))*w.x;v+=P4[1].z*exp(-sq((w.y-yb)/P4[1].w))*(1.+P4[2].x*w.x)+bl;
  col=ramp(v);
  float yc=(P4[2].y+V4[2].y*1.909859*sin(ph))+(P4[2].z+V4[2].z*1.909859*sin(ph))*w.x+P4[2].w*w.x*w.x;float th=P4[3].x*(1.+P4[3].y*w.x);
  float c=P4[3].z*exp(-sq((w.y-yc)/th));col=mix(col,lab2lin(AC),clamp(c,0.,1.));
 }else if(S==9){
  vec2 q=w-vec2(P4[0].x,P4[0].y);float r=length(q);float a=atan(q.x,-q.y);
  float s=P4[0].z*exp(-sq((a-(P4[0].w+V4[0].w*1.909859*sin(ph)))/P4[1].x))+P4[1].y*exp(-sq((a-(P4[1].z+V4[1].z*1.909859*sin(ph)))/P4[1].w))+P4[2].x*exp(-sq((a-(P4[2].y+V4[2].y*1.909859*sin(ph)))/P4[2].z))+P4[2].w*exp(-sq((a-(P4[3].x+V4[3].x*1.909859*sin(ph)))/P4[3].y))+P4[3].z*exp(-sq((a-(P4[3].w+V4[3].w*1.909859*sin(ph)))/P4[4].x))+P4[4].y*exp(-sq((a-(P4[4].z+V4[4].z*1.909859*sin(ph)))/P4[4].w));
  v=P4[5].x+s*exp(-r*P4[5].y)+P4[5].z*exp(-r*r*P4[5].w)+bl;col=ramp(v);
 }else if(S==10){
  vec2 c=vec2((P4[0].x+V4[0].x*1.909859*sin(ph)),(P4[0].y+V4[0].y*1.909859*sin(ph)));float d=length(w-c)-P4[0].z;
  float up=.5+.5*dot(normalize(w-c),vec2(0.,1.));
  float o=P4[0].w+P4[1].x*exp(-max(d,0.)/P4[1].y)*pow(up,P4[1].z);
  float rim=P4[1].w*exp(-d*d/(P4[2].x*P4[2].x))*pow(up,P4[2].y);
  v=mix(P4[2].z,o,smoothstep(-.006,.006,d))+rim+bl;col=ramp(v)+vec3(.31,.38,.52)*exp(-d*d/.000115)*pow(up,22.);
 }else{
  float yc=(P4[0].x+V4[0].x*1.909859*sin(ph))+(P4[0].y+V4[0].y*1.909859*sin(ph))*w.x+P4[0].z*sin(w.x*P4[0].w+(P4[1].x+V4[1].x*1.909859*sin(ph)));float dy=w.y-yc;
  v=P4[1].y+P4[1].z*exp(-sq(w.x/P4[1].w)-sq(dy/P4[2].x))+P4[2].y*exp(-sq(dy/P4[2].z))*exp(-sq(w.x/P4[2].w));
  v+=P4[3].w*exp(-sq(dy/P4[4].x))*exp(-pow(abs(w.x)/P4[4].y,4.))+bl;
  col=ramp(v);
  float core=exp(-sq(dy/P4[3].x))*exp(-sq(w.x/P4[3].y));
  col=mix(col,lab2lin(AC),clamp(core*P4[3].z,0.,1.));
 }
 col*=1.-.12*dot(uv-.5,uv-.5)*2.;
 vec3 sr=lin2srgb(col);
 // Per-structure exposure and bloom, evaluated in display space.
 if(signature>.5){
  if(S==0)sr+=vec3(.018,-.014,-.028);
  if(S==1){
   float rise=exp(-sq((w.x+.06)/1.72)-sq((w.y+1.)/1.36));
   sr=mix(vec3(.098,.04,.015),vec3(.91,.49,.142),smoothstep(.13,.9,rise));
   sr=mix(sr,vec3(1.,.923,.702),smoothstep(.59,1.03,rise));
  }
  if(S==2)sr=sr*vec3(1.09,1.08,1.08)-vec3(.088,.089,.077);
  if(S==5)sr=(sr-.112)*1.12+vec3(.031,.035,.037);
  if(S==6){
   sr=(sr-.1)*1.13+vec3(-.003,.033,.038);
   vec3 blue=vec3(.002,.023,.102)+vec3(.012,.145,.59)*smoothstep(-.99,.31,w.x);
   sr=mix(sr,blue,smoothstep(.4,1.07,-w.y));
   sr+=vec3(.072,.007,-.042)*smoothstep(.28,.9,w.y)*smoothstep(-.55,.8,w.x);
   sr+=vec3(-.01,.06,.32)*exp(-sq((w.x-.36)/.8)-sq((w.y+1.12)/.47));
  }
  if(S==7){
   sr=(sr-.115)*vec3(1.13,1.12,1.12)+vec3(.061,.045,.045);
   sr=mix(vec3(.089,.068,.084),sr,smoothstep(-.36,-.025,w.x+.83-.24*(w.y+1.)));
  }
  if(S==8){
   sr=sr*vec3(1.,1.04,1.08)-vec3(.087,.053,.034);
   sr+=vec3(-.014,.148,.149)*smoothstep(.24,1.,-w.y);
   sr+=vec3(.185,.009,-.022)*exp(-sq((w.y-.18+.0163*1.909859*sin(ph)+(.1-.0895*1.909859*sin(ph))*w.x-.043*w.x*w.x)/.065)-sq((w.x+.18)/.74));
  }
  if(S==9)sr=(sr-.14)*1.15+vec3(.074,.038,.017);
  if(S==10)sr=(sr-.135)*vec3(1.17,1.14,1.2)+vec3(.022,.025,.03)+vec3(.043,.042,.055)*smoothstep(-.4,.65,w.y);
  if(S==11){
   float axis=.063-.018*w.x+.024*cos(3.*w.x+sin(ph))+.062*sin(ph);
   float dist=w.y-axis;
   float radial=exp(-sq(w.x/.82)-sq(dist/.8));
   float flare=exp(-sq(w.x/.68)-sq(dist/.205));
   float core=exp(-sq(dist/.009))*exp(-sq(w.x/.94));
   sr=vec3(.055,.056,.156)+vec3(.17,.175,1.16)*radial+vec3(-.09,.51,.08)*flare;
   sr=mix(sr,vec3(.29,.85,1.),core);
   sr+=vec3(.61,-.116,.015)*exp(-sq(dist/.026)-sq((w.x+.08)/.47));
  }
 }
 sr=clamp(sr,0.,1.);
 if(S>=12){
  float grey=dot(sr,vec3(.2126,.7152,.0722));
  bool diffuse=S==14||S==17;
  sr=mix(sr,vec3(grey),diffuse?.21:.084);
  sr=sr*(diffuse?.91:.939)+vec3(.019,.019,.025);
 }
 float fr=floor(mod(T,12.)*24.);vec2 fc=gl_FragCoord.xy;
 float gn=hq(fc+fr*vec2(37.1,61.7))+hq(fc.yx+fr*vec2(11.3,29.9)+97.)-1.;
 float lum=dot(sr,vec3(.299,.587,.114));
 vec2 grainUV=fc*1080./min(R.x,R.y);
 float coarse=n(grainUV*.41+vec2(mod(fr,13.),mod(fr,17.))*21.)-.5;
 float fine=hq(floor(grainUV)+fr*vec2(1.73,2.51))-.5;
 sr+=(gn*.43+coarse*1.02+fine*.72)*G*(S>=12?.84:1.)*(.48+.67*lum*(1.-.6*lum));
 sr+=(hq(fc+.5)-.5)/255.;
 gl_FragColor=vec4(clamp(sr,0.,1.),1.);
}
`;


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
})();
