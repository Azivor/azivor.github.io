import {cp,mkdir,writeFile,copyFile,readFile,rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {dirname,join} from 'node:path';
import {createHash} from 'node:crypto';
import Home from '../src/pages/home.mjs';
import {makePage} from '../src/pages/make.mjs';
import {makes} from '../src/makes.mjs';
import About from '../src/pages/about.mjs';
import {Redirect} from '../src/shell.mjs';

const root=fileURLToPath(new URL('../',import.meta.url)),src=join(root,'src'),out=join(root,'dist');
const pages={'':Home,'about/':About};
makes.forEach(({slug},index)=>{pages[`make/${slug}/`]=makePage(index)});
// Addresses from the site this one replaced.
for(const from of ['explore/','builds/','builds/earth-descent/','scene-test/','components/'])pages[from]=()=>Redirect('/');

// dist is fully generated, so a removed page or asset never lingers.
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
for(const name of ['azivor-logo.png','social-preview.jpg'])await copyFile(join(src,'assets',name),join(out,name));
for(const name of ['gradients','fonts'])await cp(join(src,'assets',name),join(out,name),{recursive:true});
const read=name=>readFile(join(src,name),'utf8');
await writeFile(join(out,'site.css'),(await Promise.all(['tokens','base','components'].map(name=>read(`styles/${name}.css`)))).join('\n'));
await writeFile(join(out,'gradient.js'),`(()=>{\n${await read('gradient-structures.js')}\n${await read('gradient.js')}})();\n`);
await writeFile(join(out,'script.js'),`${await read('navigation.js')}\n${await read('copy.js')}`);
for(const {slug} of makes){await mkdir(join(out,'make',slug),{recursive:true});await copyFile(join(src,'makes',`${slug}.html`),join(out,'make',slug,'app.html'));}

// Content versions let returning visitors keep caching without retaining old styles or scripts.
const versions=new Map();
for(const [route,render] of Object.entries(pages)){
  let html=render();
  for(const [,href] of html.matchAll(/(?:href|src)="(\/[^"?]+\.(?:css|js))"/g)){
    if(!versions.has(href))versions.set(href,createHash('sha256').update(await readFile(join(out,href))).digest('hex').slice(0,12));
    html=html.replaceAll(`"${href}"`,`"${href}?v=${versions.get(href)}"`);
  }
  const path=join(out,route,'index.html');
  await mkdir(dirname(path),{recursive:true});
  await writeFile(path,html);
}
console.log(`Built ${Object.keys(pages).length} pages.`);
