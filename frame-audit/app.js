const select=el('case'), video=el('player');
const rates=[0,1,2,4,5,10,20];
let rate=4;
clips.forEach((c,i)=>select.add(new Option(c.id+' · '+c.scene,i)));
select.value='1';
function loadClip(){
  const clip=clips[+select.value];
  video.src='clips/'+clip.id+'.mp4';
  video.onloadedmetadata=()=>{video.currentTime=2.5};
  el('task').textContent='目标 · '+clip.task+'　｜　指令预设 · '+(clip.instruction?'已执行':'未执行');
  const first=clip.signal.indexOf('M');
  el('jump').hidden=first<0;
  el('jump').onclick=()=>seek(first/20);
  update();
}
function seek(t){video.pause();video.currentTime=t}
el('start').onclick=()=>seek(0);
el('mid').onclick=()=>seek(2.5);
el('end').onclick=()=>seek(4.95);
select.onchange=loadClip;
function update(){
  const clip=clips[+select.value];
  const detected=clips.filter(c=>c.checks[rate]==='图案缺失');
  const hits=detected.filter(c=>c.truth==='图案缺失').length;
  const pending=clips.filter(c=>c.checks[rate]==='待复核').length;
  stats([['检出预设缺失',hits+' / 6'],['每条检查帧数',rate?5*rate:2],['误报',detected.length-hits],['待复核',pending]]);
  buttons('rates',rates.map(r=>[r,r||'首尾']),rate,r=>{rate=r;update()});
  el('decision').textContent='当前策略漏检 '+(6-hits)+' 条。在这组长异常上，1 帧/秒已经能检出全部 6 条。';
  el('evidence').textContent='图案预设 · '+clip.truth+'　 /　检查结论 · '+clip.checks[rate]+(clip.truth===clip.checks[rate]?'　✓':'　存在漏检');
  sweep();
}
function sweep(){
  const n=+el('duration').value,total=101-n;
  el('ms').textContent=n*50+' ms';
  el('sweep').innerHTML=[...new Set([0,1,4,10,rate])].sort((a,b)=>a-b).map(r=>{
    const frames=r?Array.from({length:5*r},(_,i)=>i*20/r):[0,99];
    let hit=0;
    for(let s=0;s<total;s++) if(frames.some(k=>k>=s&&k<s+n)) hit++;
    if(r===rate) el('phase').textContent='当前策略覆盖 '+percent(hit,total)+' 的可能起点。这是时间窗口枚举，未计入遮挡和像素检测误差。';
    return bar(r?r+' 帧/秒':'首尾',hit,total,r===rate?'var(--accent)':'#87a5b4');
  }).join('');
}
el('duration').oninput=sweep;
loadClip();
