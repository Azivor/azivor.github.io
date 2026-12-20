import {cp,mkdir,writeFile,copyFile,readFile,rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {Home,Redirect} from '../src/page.mjs';

const root=fileURLToPath(new URL('../',import.meta.url)),src=join(root,'src'),out=join(root,'dist');
// dist is fully generated, so a removed page or asset never lingers.
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
for(const name of ['azivor-logo.png','social-preview.jpg'])await copyFile(join(src,'assets',name),join(out,name));
for(const name of ['gradients','fonts'])await cp(join(src,'assets',name),join(out,name),{recursive:true});
await copyFile(join(src,'site.css'),join(out,'site.css'));
const read=name=>readFile(join(src,name),'utf8');
await writeFile(join(out,'gradient.js'),`(()=>{\n${await read('gradient-structures.js')}\n${await read('gradient.js')}})();\n`);

// Content versions let returning visitors keep caching without retaining old files.
let html=Home();
for(const name of ['site.css','gradient.js'])html=html.replace(`"/${name}"`,`"/${name}?v=${createHash('sha256').update(await readFile(join(out,name))).digest('hex').slice(0,12)}"`);
await writeFile(join(out,'index.html'),html);
for(const route of ['about','explore','builds','builds/earth-descent','scene-test','components']){
 await mkdir(join(out,route),{recursive:true});
 await writeFile(join(out,route,'index.html'),Redirect());
}
console.log('Built.');
