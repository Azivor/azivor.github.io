// Page openings, based on the type layouts in the "Gradient structures" artifact.
const two=n=>String(n).padStart(2,'0');
/** Gradient opening. src/gradient.js drives --loop, the Loop time and the lit row. */
export function Hero({gradient,palette='',layout,html}){
 return `<section class="hero hero--${gradient} hero--${layout}" aria-labelledby="page-title"><div class="gradient" style="background-image:url('/gradients/${gradient}.webp')" aria-hidden="true"><canvas data-gradient="${gradient}"${palette?` data-palette="${palette}"`:''}></canvas></div>${html}<button class="loop tech" type="button" hidden><i aria-hidden="true"></i><span>Loop</span> <span class="loop-time" aria-hidden="true">00:06.60</span></button></section>`;
}
/** Title beside a numbered list. One row is lit at a time, in step with the gradient. */
export const typeLayout=({label,title,intro,rows})=>`<div class="type"><span class="tech type-label">${label}</span><div class="type-title"><h1 id="page-title">${title}</h1><p>${intro}</p></div><ol class="type-rows" role="list" data-rows="${rows.length}" aria-label="Things to make">${rows.map(([name,detail,href],i)=>`<li><a href="${href}"${i?'':' class="is-lit"'}><span class="tech">${two(i+1)}.</span><strong>${name}</strong><span class="tech">${detail}</span></a></li>`).join('')}</ol></div>`;
/** The message on one side, the working result on the other. */
export const makeLayout=({number,name,detail,request,stage,action})=>`<div class="make"><div class="make-words"><p class="tech">${two(number)}. <span>${detail}</span></p><h1 id="page-title">${name}</h1><blockquote>${request}</blockquote><div class="actions">${action}</div></div>${stage}</div>`;
/** Title, globe mark and stacked terms. */
export const markLayout=({title,terms,intro})=>`<div class="mark"><h1 id="page-title">${title}</h1><div class="mark-row"><svg class="globe" viewBox="-12 -12 24 24" aria-hidden="true"><circle r="11"/><ellipse rx="4.6" ry="11"/><ellipse rx="11" ry="3.5"/></svg><ul class="tech" role="list">${terms.map(term=>`<li>${term}</li>`).join('')}</ul></div><p>${intro}</p></div>`;
