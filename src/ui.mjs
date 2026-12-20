// The pieces every page is built from.
export const escapeHTML=(value='')=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow='<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
export const Logo=()=>'<img class="brand-mark" src="/azivor-logo.png" width="512" height="408" alt="" decoding="async">';
export const Button=(label,href,variant='primary')=>`<a class="button ${variant}" href="${href}">${label}</a>`;
export const TextLink=(label,href)=>`<a class="text-link" href="${href}">${label}${arrow}</a>`;
export const CopyButton=(target,label='Copy these words')=>`<button class="button primary" type="button" data-copy="${target}">${label}</button>`;
export const Section=({id,title,intro='',children=''})=>`<section class="section section--split" id="${id}" aria-labelledby="${id}-title"><div class="section-head"><h2 id="${id}-title">${title}</h2>${intro}</div>${children}</section>`;
/** A finished example, running. */
export const Stage=({slug,name,portrait})=>`<div class="stage${portrait?' stage--portrait':''}"><iframe src="/make/${slug}/app.html" title="${name}, working example" loading="lazy" allow="autoplay"></iframe></div>`;
/** Short messages, one per row. */
export const Messages=items=>`<ul class="messages" role="list">${items.map(item=>`<li>${item}</li>`).join('')}</ul>`;
/** Editable request with starting points and somewhere to send it. */
export const Composer=makes=>`<div class="composer"><div class="starters" role="group" aria-label="Start from">${makes.map((make,i)=>`<button class="tech" type="button" data-start="${escapeHTML(make.request)}" aria-pressed="${i===0}">${make.name}</button>`).join('')}</div><label class="visually-hidden" for="request">Your message</label><textarea id="request" rows="6" spellcheck="true">${escapeHTML(makes[0].request)}</textarea><div class="actions">${CopyButton('request')}<a class="button ghost" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude</a><a class="button ghost" href="https://chatgpt.com/" target="_blank" rel="noopener">Open ChatGPT</a></div></div>`;
