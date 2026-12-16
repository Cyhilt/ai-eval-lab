const select=el('case'), categories=['全部',...new Set(cases.map(x=>x[1]))];
let category='全部', selected=1, guesses=cases.map(x=>x[5]);
function outcome(i){
  const truth=cases[i][6];
  if(truth==='待核验') return truth;
  if(guesses[i]==='问题')return truth==='问题'?'命中':'误判';
  return truth==='问题'?'漏判':'正确放行';
}
function groupStats(c){
  const counts={'命中':0,'误判':0,'漏判':0,'正确放行':0,'待核验':0};
  cases.forEach((x,i)=>{if(c==='全部'||x[1]===c)counts[outcome(i)]++});
  return counts;
}
function render(){
  select.replaceChildren();
  cases.forEach((x,i)=>{if(category==='全部'||x[1]===category)select.add(new Option(x[0]+' · '+x[1],i))});
  select.value=String(selected);
  const row=cases[selected];
  buttons('cats',categories.map(c=>[c,c]),category,c=>{
    category=c; selected=cases.findIndex(x=>c==='全部'||x[1]===c); render();
  });
  el('product').textContent=row[2];
  el('evidence').replaceChildren();
  ['主图内容','详情与结算'].forEach((text,j)=>{
    const dt=document.createElement('dt'),dd=document.createElement('dd');
    dt.textContent=text;dd.textContent=row[3+j];el('evidence').append(dt,dd);
  });
  buttons('verdict',[['问题','问题'],['正常','正常']],guesses[selected],v=>{guesses[selected]=v;render()});
  el('feedback').textContent=outcome(selected)+' · 参考标签为“'+row[6]+'”。'+row[7];
  const s=groupStats('全部');
  stats([['精确率',percent(s.命中,s.命中+s.误判)],['召回率',percent(s.命中,s.命中+s.漏判)],['已核验',cases.length-s.待核验+' / '+cases.length],['待核验',s.待核验]]);
  el('breakdown').innerHTML=categories.slice(1).map(c=>{
    const t=groupStats(c);
    return '<tr><td>'+c+'</td><td>'+t.误判+'</td><td>'+t.漏判+'</td><td>'+t.待核验+'</td></tr>';
  }).join('');
  el('summary').textContent='命中 '+s.命中+' 条，正确放行 '+s.正确放行+' 条，误判 '+s.误判+' 条，漏判 '+s.漏判+' 条。';
  buttons('errors',cases.flatMap((x,i)=>['漏判','误判','待核验'].includes(outcome(i))?[[i,x[0]+' '+outcome(i)]]:[]),
    selected,i=>{selected=i;category='全部';render()});
}
el('reset').onclick=()=>{guesses=cases.map(x=>x[5]);category='全部';selected=1;render()};
select.onchange=()=>{selected=+select.value;render()};
el('export').onclick=()=>{
  const data=[['编号','核查项','本次初判','参考标签','复核结果','证据'],...cases.map((x,i)=>[x[0],x[1],guesses[i],x[6],outcome(i),x[7]])];
  const text=data.map(row=>row.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\ufeff',text],{type:'text/csv;charset=utf-8'}));
  a.download='review.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
};
render();
