let protocol='new';
const threshold=el('threshold');
function render(){
  const k=+threshold.value;
  const subset=predictions.filter(r=>r[3]===protocol);
  const actual=subset.filter(r=>r[2]===2);
  const hits=actual.filter(r=>r[5]>=k);
  const fp=subset.filter(r=>r[2]!==2&&r[5]>=k).length;
  const other=subset.length-actual.length;
  const fn=actual.length-hits.length;
  buttons('mode',[['seen','已见声源'],['new','未见声源']],protocol,p=>{protocol=p;render()});
  el('thresholdLabel').textContent=k+' / 5';
  stats([['近满召回率',percent(hits.length,actual.length)],['误报率',percent(fp,other)],['漏报',fn+' / '+actual.length],['三分类准确率',percent(subset.filter(r=>r[2]===r[4]).length,subset.length)]]);
  el('confusion').innerHTML='<table><tr><th>真实状态</th><th>触发告警</th><th>未告警</th></tr>'+
    '<tr><td>近满</td><td>'+hits.length+'</td><td class="bad">'+fn+'</td></tr>'+
    '<tr><td>背景或注水</td><td class="bad">'+fp+'</td><td>'+(other-fp)+'</td></tr></table>';
  el('groups').innerHTML=Array.from({length:12},(_,i)=>{
    const count=hits.filter(r=>r[0]===i+1).length;
    return bar('S'+String(i+1).padStart(2,'0'),count,4,count===4?'var(--accent)':'#ce7540');
  }).join('');
  el('trade').textContent='当前误报 '+fp+' 条、漏报 '+fn+' 条。调整投票门槛只改变是否告警，三分类预测仍取票数最多的类别。';
}
function listen(i){
  buttons('sounds',['背景','注水','近满'].map((n,j)=>[j,n]),i,listen);
  el('audio').src='sample-'+i+'.wav';
}
threshold.oninput=render;
listen(0);render();
