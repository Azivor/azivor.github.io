import {analyticsTag} from './analytics.mjs';

export const origin='https://azivor.github.io';
const reference=origin+'/reference/';
/** [name, detail, address]. Azivor sites only. */
export const links=[
 ['Reference','144 images',reference],
 ['Anthropic','104 images',reference+'#anthropic'],
 ['Perplexity','16 images',reference+'#perplexity'],
 ['OpenAI','15 images',reference+'#openai'],
 ['Grok','9 images',reference+'#grok']];
const title='Azivor',description='Azivor, and Reference: a gallery of AI launch art and illustration.';

export const Home=()=>`<!doctype html><html lang="en"><head><meta charset="UTF-8">${analyticsTag()}<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#1c2340"><meta name="color-scheme" content="dark"><title>${title}</title><meta name="description" content="${description}"><link rel="canonical" href="${origin}/"><meta property="og:type" content="website"><meta property="og:site_name" content="Azivor"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${origin}/"><meta property="og:image" content="${origin}/social-preview.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Azivor over a glowing blue horizon"><meta name="twitter:card" content="summary_large_image"><link rel="icon" type="image/png" href="/azivor-logo.png"><link rel="stylesheet" href="/site.css"></head><body><main class="hero"><div class="gradient" aria-hidden="true"><canvas data-gradient="horizon" data-palette="Cobalt"></canvas></div><div class="type"><img class="mark" src="/azivor-logo.png" width="512" height="408" alt=""><h1>Azivor</h1><nav aria-label="Azivor sites"><ol role="list" data-rows="${links.length}">${links.map(([name,detail,href],i)=>`<li><a href="${href}"${i?'':' class="is-lit"'}><span class="tech">${String(i+1).padStart(2,'0')}.</span><strong>${name}</strong><span class="tech">${detail}</span></a></li>`).join('')}</ol></nav></div><button class="loop tech" type="button" hidden><i aria-hidden="true"></i><span>Loop</span> <span class="loop-time" aria-hidden="true">00:06.60</span></button></main><script src="/gradient.js" defer></script></body></html>`;

/** Keeps an address from the previous site working. */
export const Redirect=()=>`<!doctype html><html lang="en"><head><meta charset="UTF-8"><title>Azivor</title><meta name="robots" content="noindex, follow"><link rel="canonical" href="${origin}/"><meta http-equiv="refresh" content="0; url=/"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><a href="/">Azivor</a></body></html>`;
