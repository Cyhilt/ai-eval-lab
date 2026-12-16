const el = id => document.getElementById(id);
const percent = (n,d) => d ? (100*n/d).toFixed(1)+'%' : '—';
function stats(pairs){
  el('stats').innerHTML = pairs.map(([label,value]) =>
    '<div class="stat"><small>'+label+'</small><b>'+value+'</b></div>').join('');
}
function bar(label,n,total,accent='var(--accent)') {
  return '<div class="bar"><b>'+label+'</b><div class="track"><div style="width:'+
    (total ? 100*n/total : 0)+'%;background:'+accent+'"></div></div><em>'+n+' / '+total+'</em></div>';
}
function buttons(id, entries, selected, cb){
  const root=el(id);
  root.replaceChildren();
  for(const [key,label] of entries){
    const b=document.createElement('button');
    b.textContent=label;
    b.className=key===selected?'on':'';
    b.setAttribute('aria-pressed',String(key===selected));
    b.onclick=()=>cb(key);
    root.appendChild(b);
  }
}
