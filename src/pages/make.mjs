import {CopyButton,Messages,Section,Stage,TextLink,escapeHTML} from '../ui.mjs';
import {Hero,makeLayout} from '../hero.mjs';
import {Page} from '../shell.mjs';
import {makes} from '../makes.mjs';

export const makePage=index=>()=>{const make=makes[index],next=makes[(index+1)%makes.length];return Page({
 title:`${make.name} — Azivor`,description:`A working example made by AI from one message: “${make.request.split('. ')[0].replace(/\.$/,'')}.”`,path:`/make/${make.slug}/`,active:'',
 main:`${Hero({gradient:make.gradient,layout:'make',html:makeLayout({...make,number:index+1,request:`<span id="words">${escapeHTML(make.request)}</span>`,stage:Stage(make),action:CopyButton('words')+`<a class="button ghost" href="/make/${make.slug}/app.html">Open full size</a>`})})}
${Section({id:'change',title:'Make it yours',intro:'<p>Send the message above, then try one of these.</p>',children:Messages(make.change)})}
${Section({id:'check',title:'Before you trust it',children:`<div class="prose"><p>${make.check}</p>${TextLink(`Next: ${next.name.toLowerCase()}`,`/make/${next.slug}/`)}</div>`})}`});};
