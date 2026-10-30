import {Button} from '../ui/components.mjs';


const aiApps = [['openai','ChatGPT'],['claude','Claude'],['gemini','Gemini'],['perplexity','Perplexity'],['deepseek','DeepSeek'],['grok','Grok'],['cursor','Cursor'],['midjourney','Midjourney'],['runway','Runway'],['elevenlabs','ElevenLabs'],['codex','Codex']];
function AiApps() {
  const icon = ([slug,name]) => `<li class="creation-app creation-app--${slug}" aria-label="${name}" title="${name}"><img src="/ai-icons/${slug}${['gemini','perplexity','deepseek','codex'].includes(slug)?'-color':''}.svg" alt="" width="52" height="52" decoding="async"></li>`;
  return `<div class="creation-apps"><ul class="creation-apps-lead" aria-label="Familiar AI apps">${aiApps.slice(0,2).map(icon).join('')}</ul><ul class="creation-apps-more" aria-label="More tools for creating with AI">${aiApps.slice(2).map(icon).join('')}</ul></div>`;
}

const chapters = [
  {era:'Before industrialization', title:'Skill was the bottleneck.', copy:'To make something, you first had to master the craft.', image:'/creation-craft.jpg', tone:'craft', color:'#39352b', alt:'The Tailor’s Workshop, painted by Quiringh van Brekelenkam in 1661–1662, shows tailors sewing by hand.'},
  {era:'1913 · Industrialization', title:'Machines multiplied what we could produce.', copy:'Machines brought speed and scale. Specialized work still required specialized skills.', image:'/creation-industry.jpg', tone:'industry', color:'#343c40', alt:'Workers assemble automotive parts on Ford’s moving assembly line in 1913.'},
  {era:'1984 · Personal computing', title:'Computers put hundreds of tools on one desk.', copy:'Writing, designing, calculating, editing, and building became accessible through software.', image:'/creation-computer.jpg', tone:'computer', color:'#573a36', alt:'An original Macintosh displaying a graphics application, photographed by Bernard Gotfryd in January 1984.'},
];

export function TimelineHeading(){
  return '<header class="creation-timeline-heading creation-timeline-heading--scene"><h2 id="creation-timeline-title">One person can create more than ever before.</h2><p class="creation-opening-copy">Every generation of technology lowered a different barrier.<br> AI is lowering one we’ve lived with for centuries.</p></header>';
}

export default function CreationStory() {
  return `<section class="creation-story" id="first-content" tabindex="-1" aria-labelledby="creation-timeline-title">
<div class="creation-story-inner">
<div class="creation-timeline">
<div class="creation-atmosphere" aria-hidden="true"></div>
<section class="creation-proof" aria-labelledby="creation-proof-title">
<a class="creation-proof-image" href="/builds/earth-descent/" aria-label="Explore the Earth descent build"><img src="/earth-descent-preview.jpg" alt="Azivor’s working Earth descent website, captured in the browser." width="1264" height="712" loading="lazy" decoding="async"></a>
<div class="creation-proof-copy"><h2 id="creation-proof-title">The Earth descent,<br>explained.</h2><p class="creation-proof-note">Azivor explores what you can create with AI. See the choices behind this scene, or try a practical exercise.</p><div class="creation-proof-actions"><a href="/builds/earth-descent/" class="creation-text-link">See how it was made<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></a><a class="creation-text-link" href="/explore/#first-experiment">Try the revision exercise</a></div></div>
</section>

<div class="creation-visual-stage" aria-hidden="true"><div class="creation-visual-stack">${chapters.map((chapter,index)=>`<img class="creation-stage-image creation-tone-${chapter.tone}${index===0?' is-active':''}" src="${chapter.image}" alt="" width="1536" height="1024" loading="lazy" decoding="async">`).join('')}</div></div>
${chapters.map((chapter,index)=>`<article class="creation-chapter creation-tone-${chapter.tone}" data-creation-chapter="${index}" data-chapter-color="${chapter.color}" style="--chapter-bg:${chapter.color}"><figure class="creation-chapter-media"><img src="${chapter.image}" alt="${chapter.alt}" width="1536" height="1024" loading="lazy" decoding="async"></figure><div class="creation-chapter-copy"><p class="creation-era">${chapter.era}</p><h3${index===0?' id="hub-title"':''}>${chapter.title}</h3><p class="creation-chapter-description">${chapter.copy}</p>${index===2?'<p class="creation-turn">But you still had to learn each tool.</p>':''}</div></article>`).join('')}
<section class="creation-ai-payoff" aria-labelledby="creation-ai-title"><p class="creation-era">Now · AI</p><h2 id="creation-ai-title">More of your idea<br>is within reach.</h2><p class="creation-ai-description">Move between code, design, research, 3D, video, and writing. Start creating while you learn the tools.</p>${AiApps()}<p class="creation-ai-thesis">You bring the idea.<br>AI helps you build.</p></section>
<section class="creation-showcase" aria-labelledby="creation-showcase-title">
<h2 id="creation-showcase-title">Examples from other creators.</h2>
<div class="creation-showcase-grid">
<figure><a class="creation-showcase-image" href="https://developers.openai.com/blog/architectural-visualization-with-astra" aria-label="Explore the Garden House creation"><img src="https://cdn.openai.com/devhub/blog/architectural-visualization/garden-house-exterior-822ca33fb418.webp" alt="A detailed Blender house with furnished wings surrounding a garden and pool in a forest" width="1600" height="900" loading="lazy" decoding="async"></a><figcaption><h3>A house you can step into.</h3><p>Designed with Astra. Modeled in Blender.</p><a class="creation-showcase-credit" href="https://developers.openai.com/blog/architectural-visualization-with-astra">Thomas Ricouard · OpenAI Developers ↗</a></figcaption></figure>
<figure><a class="creation-showcase-image" href="https://valley.mengto.here.now/" aria-label="Explore Sakura River Valley"><img src="/creation-sakura-preview.png" alt="A wooden riverboat travels through a misty Japanese valley with cherry blossoms, temples, and reflective water" width="1600" height="900" loading="lazy" decoding="async"></a><figcaption><h3>A world you can explore.</h3><p>Sakura River Valley. Built with Claude Opus 5.5.</p><a class="creation-showcase-credit" href="https://x.com/MengTo/status/2102760783344189761">Meng To · View the original project ↗</a></figcaption></figure>
</div>
</section>
</div>
<section class="creation-access" aria-labelledby="creation-access-title">
<div class="creation-access-heading"><h2 id="creation-access-title">Access is only<br>the beginning.</h2><p>Use is not the same as knowing what to make.</p></div>
<figure class="creation-survey"><div class="creation-survey-number"><strong>44%</strong><p>of U.S. adults say they ever use ChatGPT.</p></div><div class="creation-dots" role="img" aria-label="100 dots represent U.S. adults. 44 highlighted dots represent the 44 percent who say they ever use ChatGPT.">${Array.from({length:100},(_,index)=>`<span${index<44?' class="is-use"':''}></span>`).join('')}</div><figcaption><p>Reported use, not skill.</p><a href="https://www.pewresearch.org/chart/majorities-of-adults-under-50-now-use-chatgpt/">Pew Research Center · February 2026 survey</a></figcaption></figure>
</section>
<section class="creation-invitation" aria-labelledby="creation-invitation-title"><h2 id="creation-invitation-title">What do you<br>want to create?</h2><p>Explore AI-assisted work and try a practical exercise.</p><div class="creation-invitation-actions">${Button({label:'Explore',href:'/explore/',variant:'primary',className:'creation-explore'})}<a class="creation-text-link" href="/explore/#first-experiment">Try the revision exercise<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></a></div></section>
</div>
</section>`;
}
