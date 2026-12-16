// Memory Match: original emoji/Arabic-label cards, no external images, no personal data.
import {ICONS} from './icons.js';
export const PAIRS = [
 ['bush','موسى والعليقة'],['sling','داود وجليات'],['ark','فلك نوح'],['whale','يونان والحوت'],
 ['cross','السيد المسيح'],['dove','الروح القدس'],['bread','الخمس خبزات'],['star','نجمة الميلاد'],
 ['lion','دانيال والأسود'],['rainbow','قوس قزح'],['flame','إيليا والنار'],['ladder','سلم يعقوب'],
 ['scroll','الناموس'],['candle','الشمعة'],['church','الكنيسة'],['grapes','الكرمة'],
 ['sheep','الراعي الصالح'],['crown','الملك سليمان']
];
export const LEVELS = {
  easy:{name:'سهل',pairs:6,cols:4,time:60,tries:14},
  medium:{name:'متوسط',pairs:8,cols:4,time:90,tries:20},
  hard:{name:'صعب',pairs:12,cols:6,time:150,tries:32},
  expert:{name:'خبير',pairs:18,cols:6,time:240,tries:48}
};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export function scoreOf(lv,{time,tries,hints}){
  const L=LEVELS[lv];let stars=1;
  if(time<=L.time&&tries<=L.tries)stars=2;
  if(time<=L.time*0.6&&tries<=Math.ceil(L.pairs*1.6)&&hints===0)stars=3;
  const pts=Math.max(10,L.pairs*100+Math.max(0,L.time-time)*3-Math.max(0,tries-L.pairs)*10-hints*40);
  return {stars,points:pts};
}
export function startMemory(root,lv,{onWin,onExit,sound}){
  const L=LEVELS[lv];
  const deck=shuffle(shuffle(PAIRS).slice(0,Math.min(L.pairs,PAIRS.length)).flatMap((p,i)=>[{id:i,p},{id:i,p}]));
  let first=null,lock=false,tries=0,found=0,hints=0,secs=0,paused=false,streak=0,best=0,done=false;
  root.innerHTML=`<div class="gz"><button class="gz-back" data-x>← رجوع للمستويات</button>
  <div class="gz-bar"><div class="gz-stat"><b data-t>0:00</b><span>الوقت</span></div><div class="gz-stat"><b data-a>0</b><span>المحاولات</span></div><div class="gz-stat"><b data-p>0/${L.pairs}</b><span>الأزواج</span></div></div>
  <div class="gz-tools"><button class="gz-btn" data-h>تلميح</button><button class="gz-btn" data-ps>إيقاف</button><button class="gz-btn" data-r>إعادة</button><button class="gz-btn" data-s>${sound.on?'الصوت: شغال':'الصوت: مقفول'}</button></div>
  <div class="gz-wrap"><div class="gz-grid" style="grid-template-columns:repeat(${L.cols},1fr)"></div></div></div>`;
  const grid=root.querySelector('.gz-grid'),$=s=>root.querySelector(s);
  deck.forEach((c,i)=>{const d=document.createElement('div');d.className='gz-c';d.dataset.i=i;
    d.innerHTML=`<div class="in"><div class="b"><svg viewBox="0 0 24 24" width="46%" height="46%"><rect x="10.5" y="3" width="3" height="18" rx="1" fill="#e0b93a"/><rect x="5" y="8.5" width="14" height="3" rx="1" fill="#e0b93a"/></svg></div><div class="f"><span class="em">${c.p[0].startsWith('data:')?`<img src="${c.p[0]}" alt="" style="width:100%;height:100%;object-fit:contain;border-radius:8px">`:ICONS[c.p[0]]}</span><span class="lb">${c.p[1]}</span></div></div>`;grid.appendChild(d);});
  const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  const timer=setInterval(()=>{if(!paused&&!done){secs++;$('[data-t]').textContent=fmt(secs);}},1000);
  const stop=()=>clearInterval(timer);
  const els=()=>[...grid.children];
  function flip(i){
    const el=els()[i];
    if(paused||lock||done||el.classList.contains('open')||el.classList.contains('done'))return;
    el.classList.add('open');sound.play('flip');
    if(first===null){first=i;return;}
    tries++;$('[data-a]').textContent=tries;
    const a=first;first=null;
    if(deck[a].id===deck[i].id){
      streak++;best=Math.max(best,streak);
      [a,i].forEach(k=>{els()[k].classList.remove('open');els()[k].classList.add('done');});
      found++;sound.play('ok');$('[data-p]').textContent=found+'/'+L.pairs;
      if(found===L.pairs){done=true;stop();const r=scoreOf(lv,{time:secs,tries,hints});
        const ch={under60:secs<60,tries:tries<=L.tries,five:best>=5,nohint:hints===0};
        setTimeout(()=>onWin({lv,time:secs,tries,hints,bestStreak:best,...r,challenges:ch}),600);}
    }else{
      streak=0;lock=true;sound.play('no');
      setTimeout(()=>{[a,i].forEach(k=>els()[k].classList.remove('open'));lock=false;},750);
    }
  }
  grid.addEventListener('click',e=>{const c=e.target.closest('.gz-c');if(c)flip(+c.dataset.i);});
  $('[data-h]').onclick=()=>{
    if(paused||lock||done)return;
    const hid=els().map((e,i)=>i).filter(i=>!els()[i].classList.contains('done')&&!els()[i].classList.contains('open'));
    if(hid.length<2)return;
    const pick=hid[Math.floor(Math.random()*hid.length)];
    const mate=hid.find(i=>i!==pick&&deck[i].id===deck[pick].id);
    hints++;lock=true;[pick,mate].forEach(k=>els()[k].classList.add('open','hint'));
    setTimeout(()=>{[pick,mate].forEach(k=>els()[k].classList.remove('open','hint'));lock=false;},1300);
  };
  $('[data-ps]').onclick=function(){
    if(done)return;paused=!paused;this.textContent=paused?'استكمال':'إيقاف';
    const w=$('.gz-wrap');const old=w.querySelector('.gz-pause');
    if(paused){const p=document.createElement('div');p.className='gz-pause';p.textContent='اللعبة متوقفة';w.appendChild(p);}else if(old)old.remove();
  };
  $('[data-r]').onclick=()=>{stop();startMemory(root,lv,{onWin,onExit,sound});};
  $('[data-s]').onclick=function(){sound.on=!sound.on;this.textContent=sound.on?'الصوت: شغال':'الصوت: مقفول';};
  $('[data-x]').onclick=()=>{stop();onExit();};
  return {stop};
}

export const CHALLENGES=[
 {id:'under60',t:'أكمل اللعبة في أقل من دقيقة'},
 {id:'tries',t:'أكمل المستوى بعدد محاولات محدود'},
 {id:'five',t:'اعثر على ٥ أزواج متتالية'},
 {id:'nohint',t:'أكمل اللعبة بدون تلميحات'},
 {id:'all',t:'أكمل جميع المستويات'}
];
export const UNLOCK={mode:'open'}; // 'open' | 'gradual' (will be driven by admin settings in stage 5)
export const ORDER=['easy','medium','hard','expert'];
export function applyMemConfig(cfg,levels){ // admin settings + custom levels/pairs
  cfg=cfg||{};const t=cfg.memTime||{},tr=cfg.memTries||{};
  for(const k of ORDER){if(t[k])LEVELS[k].time=+t[k];if(tr[k])LEVELS[k].tries=+tr[k];}
  for(const k of Object.keys(LEVELS))if(k.startsWith('c_'))delete LEVELS[k];
  ORDER.length=4;
  PAIRS.length=18;
  (levels||[]).forEach(l=>{
    if(l.kind==='memlevel'){const n=Math.min(18,Math.max(2,+l.pairs||6));LEVELS['c_'+l.id]={name:l.name,pairs:n,cols:n>=12?6:4,time:+l.time||90,tries:Math.ceil(n*1.8)};ORDER.push('c_'+l.id);}
    if(l.kind==='mempair'&&l.img)PAIRS.push([l.img,l.name]);
  });
}
export function isUnlocked(p,lv){if(UNLOCK.mode==='open')return true;const i=ORDER.indexOf(lv);return i===0||!!p['memory_'+ORDER[i-1]];}
