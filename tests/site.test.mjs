import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {links} from '../src/page.mjs';
const html=readFileSync('dist/index.html','utf8');

test('every local file the page uses exists and matches its version',()=>{
 for(const [,path,version] of html.matchAll(/(?:href|src)="(\/[^"?]+)(?:\?v=(\w+))?"/g)){
  assert.ok(existsSync('dist'+path),path);
  if(version)assert.equal(createHash('sha256').update(readFileSync('dist'+path)).digest('hex').slice(0,12),version);
 }
});
test('every link goes to an Azivor site',()=>{
 const hrefs=[...html.matchAll(/<a href="([^"]+)"/g)].map(match=>match[1]);
 assert.equal(hrefs.length,links.length);
 for(const href of hrefs)assert.equal(new URL(href).hostname,'azivor.github.io');
});
test('addresses from the previous site forward home',()=>{
 for(const route of ['about','explore','builds','builds/earth-descent','scene-test','components'])
  assert.ok(readFileSync(`dist/${route}/index.html`,'utf8').includes('content="0; url=/"'),route);
});
test('every background design exists',()=>{
 const structures=readFileSync('src/gradient-structures.js','utf8');
 const names=[...readFileSync('src/gradient.js','utf8').matchAll(/\{name:'(\w+)'/g)].map(match=>match[1]);
 assert.ok(names.length>1);
 for(const name of names)assert.ok(structures.includes(`['${name}',`),name);
});
