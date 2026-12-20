import {Composer,Messages,Section,Stage,TextLink} from '../ui.mjs';
import {Hero,typeLayout} from '../hero.mjs';
import {Page} from '../shell.mjs';
import {makes} from '../makes.mjs';

export default function Home(){const [game]=makes;return Page({
 title:'Azivor — What do you want to make?',description:'Describe something you want and AI can build it. Try six working examples, then change the words and make your own.',path:'/',
 main:`${Hero({gradient:'horizon',palette:'Cobalt',layout:'type',html:typeLayout({label:'Azivor',title:'What do you<br>want to make?',
  intro:'Describe it, and AI can build it. Each of these came from one message. Try one, then make your own.',
  rows:makes.map(({name,detail,slug})=>[name,detail,`/make/${slug}/`])})})}
${Section({id:'example',title:'This message made this game',intro:`<blockquote>${game.request}</blockquote>${TextLink('Change it','/make/game/')}`,children:Stage(game)}).replace('section--split','section--split section--stage')}
${Section({id:'yours',title:'Now say yours',intro:'<p>Pick a start and change the words. Say what it’s for and what it should do.</p><p>Then paste it into an AI app.</p>',children:Composer(makes)})}
${Section({id:'next',title:'Keep talking to it',intro:'<p>The first version is rarely the one you want. Say what’s off.</p>',children:Messages(['The buttons are too small for my thumb.','It stops working after the third round. Fix that.','Keep everything else, but make it look like a comic book.','I don’t understand this part. Explain how it works.'])})}`});}
