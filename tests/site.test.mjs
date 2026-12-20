import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import {makes} from '../src/makes.mjs';

const origin='https://azivor.github.io';
const routes=['/','/about/',...makes.map(make=>`/make/${make.slug}/`)];
const moved=['/explore/','/builds/','/builds/earth-descent/','/scene-test/','/components/'];
const read=route=>readFileSync(join('dist',route,'index.html'),'utf8');
const ids=html=>[...html.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);

test('every page has its own title, description and address',()=>{
 const titles=new Set();
 for(const route of routes){
  const html=read(route),title=html.match(/<title>([^<]+)/)[1];
  assert.ok(!titles.has(title),title);titles.add(title);
  assert.ok(html.includes(`<link rel="canonical" href="${origin+route}">`),route);
  assert.match(html,/<meta name="description" content="[^"]{40,}">/);
  assert.equal((html.match(/<h1/g)||[]).length,1,route);
  assert.equal((html.match(/googletagmanager\.com\/gtag\/js/g)||[]).length,1,route);
  assert.doesNotMatch(html,/\$\{|\{\{|undefined/,route);
 }
});
test('local links, images and fragments all resolve',()=>{
 for(const route of routes){
  const html=read(route),own=ids(html);
  assert.equal(own.length,new Set(own).size,`${route}: duplicate id`);
  for(const [,href] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)){
   const url=new URL(href,origin+route);
   const file=join('dist',url.pathname.endsWith('/')?url.pathname+'index.html':url.pathname);
   assert.ok(existsSync(file),`${route}: ${href}`);
   if(url.hash)assert.ok(ids(readFileSync(file,'utf8')).includes(url.hash.slice(1)),`${route}: ${href}`);
  }
 }
});
test('addresses from the previous site forward home',()=>{
 for(const from of moved)assert.ok(read(from).includes('content="0; url=/"'),from);
});
test('each example shows its request and runs its own unedited result',()=>{
 for(const make of makes){
  const html=read(`/make/${make.slug}/`),app=`make/${make.slug}/app.html`;
  assert.ok(html.includes(`<span id="words">${make.request}</span>`),make.slug);
  assert.ok(html.includes(`src="/${app}"`),make.slug);
  const result=readFileSync('dist/'+app,'utf8');
  assert.equal(result,readFileSync(`src/makes/${make.slug}.html`,'utf8'));
  // Results must stand alone: nothing loaded from or sent to another site.
  assert.doesNotMatch(result,/(?:src|href)="https?:|@import|fetch\(|XMLHttpRequest|sendBeacon|WebSocket/,make.slug);
 }
});
test('styles and scripts are versioned by their content',()=>{
 for(const route of routes){
  const files=[...read(route).matchAll(/(?:href|src)="(\/[^"]+\.(?:css|js))\?v=(\w+)"/g)];
  assert.equal(files.length,3,route);
  for(const [,path,version] of files)assert.equal(createHash('sha256').update(readFileSync('dist'+path)).digest('hex').slice(0,12),version);
 }
});
test('each page draws one known gradient with a still behind it',()=>{
 const structures=readFileSync('src/gradient-structures.js','utf8');
 for(const route of routes){
  const names=[...read(route).matchAll(/data-gradient="(\w+)"/g)].map(match=>match[1]);
  assert.equal(names.length,1,route);
  assert.ok(structures.includes(`['${names[0]}',`),names[0]);assert.ok(existsSync(`dist/gradients/${names[0]}.webp`),names[0]);
 }
});
