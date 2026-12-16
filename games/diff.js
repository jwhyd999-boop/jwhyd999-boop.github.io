import {SCENES,SCENE_ORDER} from './scenes.js';
export const DLEVELS={easy:{name:'سهل',n:3,time:60},medium:{name:'متوسط',n:5,time:90},hard:{name:'صعب',n:7,time:120},expert:{name:'خبير',n:10,time:180}};
export const DCHALLENGES=[
 {id:'d60',t:'اكتشف كل الاختلافات خلال ٦٠ ثانية'},{id:'dnohint',t:'أكمل دون استخدام تلميحات'},
 {id:'d3',t:'اكتشف ٣ اختلافات متتالية دون أخطاء'},{id:'dexpert',t:'أكمل مستوى الخبير'},{id:'dstars',t:'اجمع ٨ نجوم من اكتشاف الاختلافات'}];
export const DORDER=['easy','medium','hard','expert'];
export function applyDiffConfig(cfg,levels){
  cfg=cfg||{};const t=cfg.diffTime||{};
  for(const k of DORDER)if(t[k])DLEVELS[k].time=+t[k];
  for(const k of Object.keys(DLEVELS))if(k.startsWith('c_'))delete DLEVELS[k];
  (levels||[]).forEach(l=>{if(l.kind==='difflevel'&&l.spots&&l.spots.length)DLEVELS['c_'+l.id]={name:l.name,n:l.spots.length,time:+l.time||90,custom:l};});
}
export function dScore(lv,{time,wrong,hints}){
  const L=DLEVELS[lv];let stars=1;
  if(time<=L.time&&wrong<=3)stars=2;
  if(time<=L.time*0.6&&wrong<=1&&hints===0)stars=3;
  return {stars,points:Math.max(10,L.n*120+Math.max(0,L.time-time)*3-wrong*15-hints*40)};
}
const svg=(sc,set,side)=>sc.imgs?`<img src="${sc.imgs[side||0]}" alt="" style="width:100%;display:block;border-radius:12px;aspect-ratio:4/3;object-fit:cover">`:`<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" style="width:100%;display:block;border-radius:12px">${sc.draw(set)}</svg>`;
export function startDiff(root,lv,{onWin,onExit,sound}){
  const L=DLEVELS[lv];
  const sc=L.custom?{title:L.name,diffs:L.custom.spots.map((s,i)=>({id:'s'+i,x:s.x,y:s.y,r:s.r||22})),imgs:[L.custom.imgA,L.custom.imgB]}:SCENES[SCENE_ORDER[lv]];
  const all=new Set(sc.diffs.map(d=>d.id)),none=new Set();
  let found=new Set(),wrong=0,hints=0,secs=0,paused=false,done=false,streak=0,best=0,zoom=false;
  root.innerHTML=`<div class="gz"><button class="gz-back" data-x>← رجوع للمستويات</button>
  <div style="font-weight:800;margin-bottom:6px">${sc.title}</div>
  <div class="gz-bar"><div class="gz-stat"><b data-t>0:00</b><span>الوقت</span></div><div class="gz-stat"><b data-left>${L.n}</b><span>المتبقي</span></div><div class="gz-stat"><b data-w>0</b><span>أخطاء</span></div></div>
  <div class="gz-tools"><button class="gz-btn" data-h>تلميح</button><button class="gz-btn" data-ps>إيقاف</button><button class="gz-btn" data-r>إعادة</button><button class="gz-btn" data-z>تكبير</button><button class="gz-btn" data-s>${sound.on?'الصوت: شغال':'الصوت: مقفول'}</button></div>
  <div class="gz-wrap"><div class="gz-dpair"><div class="gz-img" data-side="a">${svg(sc,none,0)}<svg class="gz-ov" viewBox="0 0 400 300"></svg></div><div class="gz-img" data-side="b">${svg(sc,all,1)}<svg class="gz-ov" viewBox="0 0 400 300"></svg></div></div></div>
  <div class="gz-found" data-f></div></div>`;
  const $=s=>root.querySelector(s),fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  const timer=setInterval(()=>{if(!paused&&!done){secs++;$('[data-t]').textContent=fmt(secs);}},1000),stop=()=>clearInterval(timer);
  const mark=(d,cls)=>root.querySelectorAll('.gz-ov').forEach(o=>o.insertAdjacentHTML('beforeend',`<circle class="${cls}" cx="${d.x}" cy="${d.y}" r="${d.r}"/>`));
  root.querySelectorAll('.gz-img').forEach(box=>box.addEventListener('click',e=>{
    if(paused||done)return;
    const ov=box.querySelector('.gz-ov'),r=ov.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*400,y=(e.clientY-r.top)/r.height*300;
    const hit=sc.diffs.find(d=>!found.has(d.id)&&Math.hypot(d.x-x,d.y-y)<=d.r+10);
    if(hit){found.add(hit.id);streak++;best=Math.max(best,streak);mark(hit,'gz-ok');sound.play('ok');
      $('[data-left]').textContent=L.n-found.size;
      if(found.size===L.n){done=true;stop();const r=dScore(lv,{time:secs,wrong,hints});
        setTimeout(()=>onWin({lv,time:secs,wrong,hints,...r,challenges:{d60:secs<=60,dnohint:hints===0,d3:best>=3,dexpert:lv==='expert'}}),600);}
    }else{streak=0;wrong++;$('[data-w]').textContent=wrong;sound.play('no');
      ov.insertAdjacentHTML('beforeend',`<circle class="gz-bad" cx="${x}" cy="${y}" r="12"/>`);setTimeout(()=>{const c=ov.querySelector('.gz-bad');if(c)c.remove();},600);}
  }));
  $('[data-h]').onclick=()=>{if(paused||done)return;const d=sc.diffs.find(d=>!found.has(d.id));if(!d)return;hints++;
    root.querySelectorAll('.gz-ov').forEach(o=>o.insertAdjacentHTML('beforeend',`<circle class="gz-hint" cx="${d.x}" cy="${d.y}" r="${d.r+8}"/>`));
    setTimeout(()=>root.querySelectorAll('.gz-hint').forEach(c=>c.remove()),1800);};
  $('[data-ps]').onclick=function(){if(done)return;paused=!paused;this.textContent=paused?'استكمال':'إيقاف';
    const w=$('.gz-wrap'),old=w.querySelector('.gz-pause');if(paused){const p=document.createElement('div');p.className='gz-pause';p.textContent='اللعبة متوقفة';w.appendChild(p);}else if(old)old.remove();};
  $('[data-r]').onclick=()=>{stop();startDiff(root,lv,{onWin,onExit,sound});};
  $('[data-z]').onclick=()=>{zoom=!zoom;$('.gz-wrap').classList.toggle('zoom',zoom);};
  $('[data-s]').onclick=function(){sound.on=!sound.on;this.textContent=sound.on?'الصوت: شغال':'الصوت: مقفول';};
  $('[data-x]').onclick=()=>{stop();onExit();};
}
