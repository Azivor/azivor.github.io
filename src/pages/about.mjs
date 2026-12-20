import {Button,Section,TextLink} from '../ui.mjs';
import {Hero,markLayout} from '../hero.mjs';
import {Page} from '../shell.mjs';

export default function About(){return Page({
 title:'About — Azivor',description:'Azivor helps people see what they can make with AI now, and make a first thing of their own.',path:'/about/',
 main:`${Hero({gradient:'drift',layout:'mark',html:markLayout({title:'You can make more<br>than you think',terms:['Student-led','Free','Open code'],intro:'Azivor is for people who haven’t made anything with AI yet.'})})}
${Section({id:'why',title:'Why this exists',children:'<div class="prose"><p>A small game, a study quiz or a tool for one trip used to need someone who could code. Now you can ask for it in a few sentences.</p><p>Most people haven’t tried that. This site is a place to start.</p></div>'})}
${Section({id:'examples',title:'How the examples were made',children:`<div class="prose"><p>In December 2026 we sent each message to a new Claude session. We also said where to save the page, what sizes it should fit, and to check its work. Claude had the tools to run and test it.</p><p>What you see is what came back. A free chat app may give you something simpler, and you’ll get a different result each time.</p>${Button('Try one','/make/game/')}</div>`})}
${Section({id:'code',title:'See how it’s built',children:`<div class="prose"><p>The site and every example are public.</p>${TextLink('Open the code','https://github.com/Azivor/azivor.github.io')}</div>`})}`});}
