import {LEVELS,CHALLENGES} from './memory.js';
import {DLEVELS,DCHALLENGES} from './diff.js';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export function resizeImage(file,max=640,q=.72){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',q));};im.src=r.result;};r.readAsDataURL(file);});}
export async function mountAdmin(root,ctx,back){
  const api=ctx.api;let cfg=await api.loadConfig(),levels=await api.loadLevels();
  const NAMES={easy:'سهل',medium:'متوسط',hard:'صعب',expert:'خبير'};
  function main(){
    const t=cfg.memTime||{},tr=cfg.memTries||{},dt=cfg.diffTime||{},off=cfg.offCh||[];
    root.innerHTML=`<div class="gz"><button class="gz-back" data-b>← رجوع</button><div class="gz-card"><h3>لوحة إدارة الألعاب</h3>
    <div class="gz-adtabs"><button class="gz-btn primary" data-t="set">الإعدادات</button><button class="gz-btn" data-t="mem">الذاكرة</button><button class="gz-btn" data-t="diff">الاختلافات</button><button class="gz-btn" data-t="rep">التقارير</button></div></div><div data-body></div></div>`;
    root.querySelector('[data-b]').onclick=back;
    const body=root.querySelector('[data-body]');
    const tabs={set:()=>{
      body.innerHTML=`<div class="gz-card"><h3>فتح المستويات</h3><label class="gz-row"><input type="radio" name="um" value="open" ${cfg.unlock!=='gradual'?'checked':''}> كل المستويات مفتوحة</label><label class="gz-row"><input type="radio" name="um" value="gradual" ${cfg.unlock==='gradual'?'checked':''}> تدريجي (المستوى بيتفتح بعد اللي قبله)</label></div>
      <div class="gz-card"><h3>وقت كل مرحلة بالثواني (الذاكرة / الاختلافات) وعدد محاولات الذاكرة</h3>`+['easy','medium','hard','expert'].map(k=>`<div class="gz-row"><b style="min-width:54px">${NAMES[k]}</b><input class="input gz-n" type="number" min="10" max="900" data-mt="${k}" value="${t[k]||LEVELS[k].time}" title="وقت الذاكرة"><input class="input gz-n" type="number" min="10" max="900" data-dt="${k}" value="${dt[k]||DLEVELS[k].time}" title="وقت الاختلافات"><input class="input gz-n" type="number" min="${LEVELS[k].pairs}" max="200" data-mtr="${k}" value="${tr[k]||LEVELS[k].tries}" title="محاولات الذاكرة"></div>`).join('')+`<small style="color:#8a8271">الأعمدة بالترتيب: وقت الذاكرة، وقت الاختلافات، محاولات الذاكرة. الوقت بيحدد النجوم والتحديات.</small></div>
      <div class="gz-card"><h3>التحديات (شغّل / أوقف)</h3>`+CHALLENGES.concat(DCHALLENGES).map(c=>`<label class="gz-row"><input type="checkbox" data-ch="${c.id}" ${off.includes(c.id)?'':'checked'}> ${c.t}</label>`).join('')+`</div>
      <button class="gz-btn primary" data-save style="width:100%">حفظ الإعدادات</button><div data-msg class="gz-fresh hidden"></div>`;
      body.querySelector('[data-save]').onclick=async()=>{
        const g=s=>[...body.querySelectorAll(s)];
        const n={unlock:body.querySelector('[name=um]:checked').value,memTime:{},diffTime:{},memTries:{},offCh:g('[data-ch]').filter(e=>!e.checked).map(e=>e.dataset.ch)};
        g('[data-mt]').forEach(e=>n.memTime[e.dataset.mt]=Math.min(900,Math.max(10,+e.value||60)));
        g('[data-dt]').forEach(e=>n.diffTime[e.dataset.dt]=Math.min(900,Math.max(10,+e.value||60)));
        g('[data-mtr]').forEach(e=>n.memTries[e.dataset.mtr]=Math.min(200,Math.max(2,+e.value||10)));
        await api.saveConfig(n);cfg=n;const m=body.querySelector('[data-msg]');m.textContent='اتحفظ. بيتطبق على اللعب الجاي.';m.classList.remove('hidden');ctx.onChange&&ctx.onChange();};
    },
    mem:()=>{
      const mine=levels.filter(l=>l.kind==='mempair'||l.kind==='memlevel');
      body.innerHTML=`<div class="gz-card"><h3>إضافة زوج جديد (صورة + اسم)</h3><input class="input" data-pn placeholder="اسم الصورة (مثال: القديس مارجرجس)" style="margin-bottom:8px"><input type="file" accept="image/*" data-pf><div data-pp style="margin:8px 0"></div><button class="gz-btn primary" data-addp>إضافة الزوج</button><small style="display:block;color:#8a8271;margin-top:6px">الصور بتصغّر تلقائيًا. استخدم صور مرخصة أو من عندك بس.</small></div>
      <div class="gz-card"><h3>إضافة مستوى ذاكرة</h3><input class="input" data-ln placeholder="اسم المستوى" style="margin-bottom:8px"><div class="gz-row"><input class="input gz-n" type="number" min="2" max="18" data-lp value="8" title="عدد الأزواج"><input class="input gz-n" type="number" min="10" max="900" data-lt value="90" title="الوقت بالثواني"></div><button class="gz-btn primary" data-addl>إضافة المستوى</button></div>
      <div class="gz-card"><h3>الموجود</h3>`+(mine.length?mine.map(l=>`<div class="gz-row">${l.img?`<img src="${l.img}" style="width:40px;height:40px;object-fit:contain">`:''}<span style="flex:1">${esc(l.name)} ${l.kind==='memlevel'?'('+l.pairs+' أزواج)':''}</span><button class="gz-btn" data-del="${l.id}" style="flex:0">مسح</button></div>`).join(''):'<small>مفيش إضافات لسه.</small>')+`</div>`;
      let img=null;
      body.querySelector('[data-pf]').onchange=async e=>{const f=e.target.files[0];if(!f)return;img=await resizeImage(f,300,.8);body.querySelector('[data-pp]').innerHTML=`<img src="${img}" style="width:80px;height:80px;object-fit:contain">`;};
      body.querySelector('[data-addp]').onclick=async()=>{const nm=body.querySelector('[data-pn]').value.trim();if(!nm||!img){alert('اكتب الاسم واختار صورة');return;}await api.saveLevel({kind:'mempair',name:nm,img});levels=await api.loadLevels();ctx.onChange&&ctx.onChange();tabs.mem();};
      body.querySelector('[data-addl]').onclick=async()=>{const nm=body.querySelector('[data-ln]').value.trim();if(!nm)return;await api.saveLevel({kind:'memlevel',name:nm,pairs:+body.querySelector('[data-lp]').value||8,time:+body.querySelector('[data-lt]').value||90});levels=await api.loadLevels();ctx.onChange&&ctx.onChange();tabs.mem();};
      body.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!confirm('مسح؟'))return;await api.deleteLevel(b.dataset.del);levels=await api.loadLevels();ctx.onChange&&ctx.onChange();tabs.mem();});
    },
    diff:()=>{
      const mine=levels.filter(l=>l.kind==='difflevel');
      body.innerHTML=`<div class="gz-card"><h3>مستوى اختلافات جديد</h3><input class="input" data-dn placeholder="اسم المستوى" style="margin-bottom:8px">
      <div class="gz-row"><label style="flex:1">الصورة الأصلية<input type="file" accept="image/*" data-fa></label><label style="flex:1">الصورة المعدلة<input type="file" accept="image/*" data-fb></label></div>
      <small style="color:#8a8271">الصورتين لازم يبقوا بنفس المقاس والتكوين. بعد الرفع اضغط على الصورة المعدلة في كل مكان فيه فرق لتحديده.</small>
      <div data-ed style="margin:8px 0"></div><div class="gz-row"><label>الوقت (ثانية) <input class="input gz-n" type="number" min="10" max="900" data-dt value="90"></label><label>نصف قطر الفرق <input type="range" min="10" max="50" value="22" data-rad></label></div><div data-sp class="gz-found"></div>
      <button class="gz-btn primary" data-sv>حفظ المستوى</button></div>
      <div class="gz-card"><h3>المستويات المضافة</h3>`+(mine.length?mine.map(l=>`<div class="gz-row"><span style="flex:1">${esc(l.name)} (${l.spots.length} اختلافات)</span><button class="gz-btn" data-del="${l.id}" style="flex:0">مسح</button></div>`).join(''):'<small>مفيش لسه.</small>')+`</div>`;
      let A=null,Bm=null,spots=[];const ed=body.querySelector('[data-ed]'),sp=body.querySelector('[data-sp]');
      const draw=()=>{if(!A||!Bm){ed.innerHTML='';return;}ed.innerHTML=`<div class="gz-dpair"><div class="gz-img"><img src="${A}" style="width:100%;display:block;aspect-ratio:4/3;object-fit:cover"></div><div class="gz-img" data-pick style="position:relative"><img src="${Bm}" style="width:100%;display:block;aspect-ratio:4/3;object-fit:cover"><svg class="gz-ov" viewBox="0 0 400 300">${spots.map(s=>`<circle class="gz-ok" cx="${s.x}" cy="${s.y}" r="${s.r}"/>`).join('')}</svg></div></div>`;
        sp.innerHTML=`عدد الاختلافات المحددة: <b>${spots.length}</b> <button class="gz-btn" data-undo style="flex:0;display:inline-block">تراجع</button>`;sp.querySelector('[data-undo]').onclick=()=>{spots.pop();draw();};
        ed.querySelector('[data-pick]').onclick=e=>{const o=ed.querySelector('[data-pick] .gz-ov').getBoundingClientRect();spots.push({x:Math.round((e.clientX-o.left)/o.width*400),y:Math.round((e.clientY-o.top)/o.height*300),r:+body.querySelector('[data-rad]').value});draw();};};
      body.querySelector('[data-fa]').onchange=async e=>{if(e.target.files[0]){A=await resizeImage(e.target.files[0],640,.72);draw();}};
      body.querySelector('[data-fb]').onchange=async e=>{if(e.target.files[0]){Bm=await resizeImage(e.target.files[0],640,.72);draw();}};
      body.querySelector('[data-sv]').onclick=async()=>{const nm=body.querySelector('[data-dn]').value.trim();if(!nm||!A||!Bm||!spots.length){alert('اكتب الاسم، ارفع الصورتين، وحدد اختلاف واحد على الأقل');return;}
        await api.saveLevel({kind:'difflevel',name:nm,imgA:A,imgB:Bm,spots,time:+body.querySelector('[data-dt]').value||90});levels=await api.loadLevels();ctx.onChange&&ctx.onChange();tabs.diff();};
      body.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{if(!confirm('مسح؟'))return;await api.deleteLevel(b.dataset.del);levels=await api.loadLevels();ctx.onChange&&ctx.onChange();tabs.diff();});
    },
    rep:async()=>{
      body.innerHTML='<div class="gz-card">بيحمّل التقارير…</div>';
      const rows=await api.loadReports();
      body.innerHTML=`<div class="gz-card"><h3>المشاركة والنتائج (${rows.length} لاعب)</h3>`+(rows.length?`<table class="gz-tbl"><tr><th>الاسم</th><th>النجوم</th><th>مرات اللعب</th><th>إنجازات</th></tr>`+rows.sort((a,b)=>(b.totalStars||0)-(a.totalStars||0)).map(r=>`<tr><td>${esc(r.name||'-')}</td><td>${r.totalStars||0}</td><td>${r.plays||0}</td><td>${Object.keys((r.data&&r.data.ach)||{}).length}</td></tr>`).join('')+`</table>`:'<small>لسه محدش لعب.</small>')+`</div>`;
    }};
    root.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{root.querySelectorAll('[data-t]').forEach(x=>x.classList.remove('primary'));b.classList.add('primary');tabs[b.dataset.t]();});
    tabs.set();
  }
  main();
}
