import {LEVELS,startMemory,CHALLENGES as ALLCH,ORDER,isUnlocked,UNLOCK,applyMemConfig} from './memory.js';
import {mountAdmin} from './admin.js';
import {starSvg} from './icons.js';
import {checkAch,achPanel} from './achievements.js';
import {DLEVELS,DCHALLENGES as ALLDCH,startDiff,applyDiffConfig} from './diff.js';
const sound={on:true,ctx:null,play(k){if(!this.on)return;try{this.ctx=this.ctx||new (window.AudioContext||window.webkitAudioContext)();const o=this.ctx.createOscillator(),g=this.ctx.createGain();const f={flip:520,ok:760,no:220,win:900}[k]||440;o.frequency.value=f;g.gain.value=.05;o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+.12);}catch(e){}}};
const MSG=['برافو! كمّل وهتبقى أحسن','ما شاء الله، أداء حلو!','ممتاز! ذاكرة ذهبية'];
function confetti(){const em=['✦','★','✚','✧'];for(let i=0;i<28;i++){const s=document.createElement('span');s.className='gz-confetti';s.textContent=em[i%em.length];s.style.left=Math.random()*100+'vw';s.style.animationDuration=(2+Math.random()*2)+'s';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),5000);}}
export async function mountGameZone(root,store,ctx){
  ctx=ctx||{};const prog=store||{get:()=>({}),save(){}};
  let CHALLENGES=ALLCH,DCHALLENGES=ALLDCH;
  async function reload(){
    let cfg={},lv=[];if(ctx.api){try{cfg=await ctx.api.loadConfig();lv=await ctx.api.loadLevels();}catch(e){}}
    applyMemConfig(cfg,lv);applyDiffConfig(cfg,lv);UNLOCK.mode=cfg.unlock==='gradual'?'gradual':'open';
    const off=cfg.offCh||[];CHALLENGES=ALLCH.filter(c=>!off.includes(c.id));DCHALLENGES=ALLDCH.filter(c=>!off.includes(c.id));
  }
  ctx.onChange=reload;await reload();
  function home(){
    const p=prog.get();
    root.innerHTML=`<div class="gz"><div class="gz-hero"><span class="gz-big" style="font-size:0"><svg viewBox="0 0 48 48" width="46" height="46"><rect x="4" y="14" width="40" height="24" rx="12" fill="#e0b93a"/><rect x="12" y="22" width="12" height="4" fill="#171208"/><rect x="16" y="18" width="4" height="12" fill="#171208"/><circle cx="33" cy="21" r="3" fill="#171208"/><circle cx="38" cy="27" r="3" fill="#171208"/></svg></span><div><h2>Game Zone</h2><p>ألعاب كتابية وتنمية الذاكرة</p></div></div>
    <div class="gz-pick"><button class="gz-gamecard gz-g1" data-g="memory"><span class="e" style="font-size:0"><svg viewBox="0 0 48 48" width="52" height="52"><rect x="4" y="8" width="18" height="22" rx="4" fill="#fff"/><rect x="26" y="18" width="18" height="22" rx="4" fill="#e9d9ff"/><rect x="9" y="14" width="8" height="8" fill="#6a3fb5"/><rect x="31" y="24" width="8" height="8" fill="#6a3fb5"/></svg></span>لعبة الذاكرة<small>اعثر على الأزواج</small></button>
    <button class="gz-gamecard gz-g2" data-g="diff"><span class="e" style="font-size:0"><svg viewBox="0 0 48 48" width="52" height="52"><circle cx="20" cy="20" r="13" fill="none" stroke="#fff" stroke-width="5"/><path d="M30 30l13 13" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg></span>اكتشف الاختلافات<small>اضغط على الفرق</small></button></div>${achPanel(p)}${ctx.isOwner?'<button class="gz-btn" data-admin style="width:100%;margin-bottom:14px">لوحة إدارة الألعاب</button>':''}</div>`;
    root.querySelector('[data-g=memory]').onclick=levels;
    root.querySelector('[data-g=diff]').onclick=dlevels;
    const ad=root.querySelector('[data-admin]');if(ad)ad.onclick=()=>mountAdmin(root,ctx,home);
  }
  function levels(){
    const p=prog.get();
    root.innerHTML=`<div class="gz"><button class="gz-back" data-b>← رجوع</button><div class="gz-card"><h3>لعبة الذاكرة — اختار المستوى</h3><div class="gz-levels">`+
    Object.entries(LEVELS).map(([k,L])=>{const b=p['memory_'+k];const st=[1,2,3].map(i=>starSvg(b&&i<=b.stars).replace('width="40" height="40"','width="20" height="20"')).join('');
      const lk=!isUnlocked(p,k);return `<button class="gz-lv${lk?' locked':''}" data-l="${k}" ${lk?'data-lock="1"':''}>${L.name}<small>${L.pairs} أزواج (${L.pairs*2} كارت)</small><span class="st">${lk?'مقفول — خلّص اللي قبله':st}</span>${b?`<small>أفضل وقت ${Math.floor(b.time/60)}:${String(b.time%60).padStart(2,'0')}</small>`:''}</button>`}).join('')+`</div>
    <div style="margin-top:12px"><div class="gz-pbar"><i style="width:${Math.round(ORDER.filter(k=>p['memory_'+k]).length/ORDER.length*100)}%"></i></div><small style="color:#8a8271">تقدمك: ${ORDER.filter(k=>p['memory_'+k]).length} من ${ORDER.length} مستويات • لعبت ${p.plays||0} مرة</small></div></div>
    <div class="gz-card"><h3>التحديات</h3>`+CHALLENGES.map(c=>`<div class="gz-ch${(p.ch||{})[c.id]?' on':''}"><span>${(p.ch||{})[c.id]?'✓':'○'}</span>${c.t}</div>`).join('')+`</div></div>`;
    root.querySelector('[data-b]').onclick=home;
    root.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{if(b.dataset.lock)return;play(b.dataset.l);});
  }
  function dlevels(){
    const p=prog.get();
    root.innerHTML=`<div class="gz"><button class="gz-back" data-b>← رجوع</button><div class="gz-card"><h3>اكتشف الاختلافات — اختار المستوى</h3><div class="gz-levels">`+
    Object.entries(DLEVELS).map(([k,L])=>{const b=p['diff_'+k];const st=[1,2,3].map(i=>starSvg(b&&i<=b.stars).replace('width="40" height="40"','width="20" height="20"')).join('');
      const keys=Object.keys(DLEVELS),ix=keys.indexOf(k),lk=UNLOCK.mode==='gradual'&&ix>0&&!p['diff_'+keys[ix-1]];return `<button class="gz-lv${lk?' locked':''}" data-l="${k}" ${lk?'data-lock="1"':''}>${L.name}<small>${L.n} اختلافات</small><span class="st">${lk?'مقفول — خلّص اللي قبله':st}</span>${b?`<small>أفضل وقت ${Math.floor(b.time/60)}:${String(b.time%60).padStart(2,'0')}</small>`:''}</button>`}).join('')+`</div></div>
    <div class="gz-card"><h3>التحديات</h3>`+DCHALLENGES.map(c=>`<div class="gz-ch${(p.dch||{})[c.id]?' on':''}"><span>${(p.dch||{})[c.id]?'✓':'○'}</span>${c.t}</div>`).join('')+`</div></div>`;
    root.querySelector('[data-b]').onclick=home;
    root.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{if(b.dataset.lock)return;dplay(b.dataset.l);});
  }
  function dplay(lv){
    startDiff(root,lv,{sound,onExit:dlevels,onWin:r=>{
      const p=prog.get();const key='diff_'+lv;const old=p[key];
      if(!old||r.points>old.points)p[key]={stars:r.stars,points:r.points,time:r.time,wrong:r.wrong};
      p.plays=(p.plays||0)+1;p.dch=p.dch||{};const fresh=[];
      const stars=Object.keys(DLEVELS).reduce((s,k)=>s+((p['diff_'+k]||{}).stars||0),0);
      for(const c of DCHALLENGES){const ok=c.id==='dstars'?stars>=8:r.challenges[c.id];if(ok&&!p.dch[c.id]){p.dch[c.id]=true;fresh.push(c.t);}}
      const fa=checkAch(p);fresh.push(...fa.map(x=>'إنجاز: '+x));prog.save(p);sound.play('win');confetti();
      const o=document.createElement('div');o.className='gz-over';
      o.innerHTML=`<div class="gz-win"><h2>برافو! لقيت كل الاختلافات</h2><div class="gz-stars">${[1,2,3].map(i=>starSvg(i<=r.stars)).join('')}</div>
      <p style="color:#8a8271;font-size:14px">الوقت ${Math.floor(r.time/60)}:${String(r.time%60).padStart(2,'0')} • الأخطاء ${r.wrong} • النقاط ${r.points}</p>
      ${fresh.length?`<div class="gz-fresh">تحدي جديد اتحقق: ${fresh.join(' • ')}</div>`:''}<div class="gz-tools"><button class="gz-btn primary" data-a>العب تاني</button><button class="gz-btn" data-m>المستويات</button></div></div>`;
      document.body.appendChild(o);o.querySelector('[data-a]').onclick=()=>{o.remove();dplay(lv);};o.querySelector('[data-m]').onclick=()=>{o.remove();dlevels();};
    }});
  }
  function play(lv){
    startMemory(root,lv,{sound,onExit:levels,onWin:r=>{
      const p=prog.get();const key='memory_'+lv;const old=p[key];
      if(!old||r.points>old.points)p[key]={stars:r.stars,points:r.points,time:r.time};
      p.plays=(p.plays||0)+1;p.ch=p.ch||{};const fresh=[];
      for(const c of CHALLENGES){let ok=c.id==='all'?ORDER.every(k=>p['memory_'+k]):r.challenges[c.id];if(ok&&!p.ch[c.id]){p.ch[c.id]=true;fresh.push(c.t);}}
      fresh.push(...checkAch(p).map(x=>'إنجاز: '+x));prog.save(p);sound.play('win');confetti();
      const o=document.createElement('div');o.className='gz-over';
      o.innerHTML=`<div class="gz-win"><div style="font-size:0"><svg viewBox="0 0 64 64" width="64" height="64"><path d="M18 8h28v14a14 14 0 01-28 0z" fill="#f4c20d" stroke="#c9a227" stroke-width="2"/><path d="M18 12H8c0 10 4 16 12 16M46 12h10c0 10-4 16-12 16" stroke="#c9a227" stroke-width="3" fill="none"/><rect x="28" y="34" width="8" height="12" fill="#c9a227"/><rect x="20" y="46" width="24" height="8" rx="2" fill="#8a6d1a"/></svg></div><h2>مبروك! خلّصت المستوى</h2><div class="gz-stars">${[1,2,3].map(i=>starSvg(i<=r.stars)).join('')}</div>
      <p style="margin:4px 0">${MSG[r.stars-1]}</p><p style="color:#8a8271;font-size:14px">الوقت ${Math.floor(r.time/60)}:${String(r.time%60).padStart(2,'0')} • المحاولات ${r.tries} • النقاط ${r.points}</p>
      ${fresh.length?`<div class="gz-fresh">تحدي جديد اتحقق: ${fresh.join(' • ')}</div>`:''}<div class="gz-tools"><button class="gz-btn primary" data-a>العب تاني</button><button class="gz-btn" data-m>المستويات</button></div></div>`;
      document.body.appendChild(o);
      o.querySelector('[data-a]').onclick=()=>{o.remove();play(lv);};o.querySelector('[data-m]').onclick=()=>{o.remove();levels();};
    }});
  }
  home();
}
