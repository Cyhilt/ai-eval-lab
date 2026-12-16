// Exercise the offline interaction logic in an isolated mock DOM, without a build step.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname,name),'utf8');
function app(name){
  class Element {
    constructor(){ this.children=[]; }
    add(x){ this.children.push(x); }
    appendChild(x){ this.add(x); }
    append(...xs){ this.children.push(...xs); }
    replaceChildren(){ this.children=[]; }
    setAttribute(){}
    pause(){}
  }
  const html=read(name+'/index.html');
  const elements={};
  for(const match of html.matchAll(/id="([^"]+)"/g))elements[match[1]]=new Element();
  if(elements.duration)elements.duration.value=2;
  if(elements.threshold)elements.threshold.value=3;
  const document={getElementById:id=>elements[id],createElement:()=>new Element()};
  const context=vm.createContext({document, Option:class{}});
  for(const [,src] of html.matchAll(/script src="([^"]+)"/g)){
    vm.runInContext(read(path.join(name,src)),context);
  }
  return elements;
}
const f=app('frame-audit');
assert.match(f.stats.innerHTML,/6 \/ 6/);
assert.match(f.phase.textContent,/39.4%/);
f.rates.children[0].onclick();
assert.match(f.stats.innerHTML,/1 \/ 6/);
f.case.value=14; f.case.onchange();
assert.match(f.evidence.textContent,/待复核/);
const s=app('search-review');
assert.match(s.stats.innerHTML,/75.0%/);
s.verdict.children[1].onclick();
assert.match(s.stats.innerHTML,/85.7%/);
s.reset.onclick();
assert.match(s.stats.innerHTML,/75.0%/);
const a=app('audio-validation');
assert.match(a.stats.innerHTML,/74.3%/);
a.mode.children[0].onclick();
assert.match(a.stats.innerHTML,/97.9%/);
a.threshold.value=5; a.threshold.oninput();
assert.match(a.stats.innerHTML,/4 \/ 48/);
console.log('All three interaction flows passed.');
