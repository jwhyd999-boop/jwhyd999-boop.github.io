const ORDER=['easy','medium','hard','expert'];
const star=(k)=>(k?.stars||0);
const g=(p,k)=>p[k]||{};
const B=(body)=>`<svg viewBox="0 0 48 48" width="44" height="44"><circle cx="24" cy="24" r="22" fill="#fff3c4" stroke="#c9a227" stroke-width="3"/>${body}</svg>`;
export const ACH=[
 {id:'mem',t:'صاحب الذاكرة الذهبية',d:'خد ٣ نجوم في كل مستويات لعبة الذاكرة',ok:p=>ORDER.every(k=>star(g(p,'memory_'+k))===3),svg:B('<rect x="11" y="12" width="12" height="16" rx="3" fill="#6a3fb5"/><rect x="25" y="20" width="12" height="16" rx="3" fill="#c9a227"/>')},
 {id:'eye',t:'عين الصقر',d:'خلّص مستوى صعب أو خبير في اكتشاف الاختلافات بدون أي خطأ',ok:p=>['hard','expert'].some(k=>g(p,'diff_'+k).wrong===0),svg:B('<ellipse cx="24" cy="24" rx="14" ry="8" fill="#fff" stroke="#8a6d1a" stroke-width="2.5"/><circle cx="24" cy="24" r="5" fill="#1d7f6e"/><circle cx="24" cy="24" r="2" fill="#111"/>')},
 {id:'fast',t:'سريع البديهة',d:'خلّص مستوى ذاكرة في أقل من دقيقة وفرق في أقل من دقيقة',ok:p=>!!(p.ch&&p.ch.under60&&p.dch&&p.dch.d60),svg:B('<path d="M27 8L15 27h8l-3 13 14-21h-9z" fill="#f4a21d" stroke="#c9a227" stroke-width="1.5"/>')},
 {id:'champ',t:'بطل التحديات',d:'حقق ٥ تحديات أو أكتر',ok:p=>Object.values(p.ch||{}).concat(Object.values(p.dch||{})).filter(Boolean).length>=5,svg:B('<path d="M16 12h16v8a8 8 0 01-16 0z" fill="#f4c20d" stroke="#c9a227" stroke-width="2"/><rect x="21" y="28" width="6" height="6" fill="#c9a227"/><rect x="16" y="34" width="16" height="4" rx="1" fill="#8a6d1a"/>')},
 {id:'pro',t:'خبير الألعاب',d:'اجمع ٢٠ نجمة من اللعبتين',ok:p=>Object.keys(p).filter(k=>/^(memory|diff)_/.test(k)).reduce((s,k)=>s+star(p[k]),0)>=20,svg:B('<path d="M24 9l4.6 10 10.9 1-8.3 7.2 2.5 10.6L24 32l-9.7 5.8 2.5-10.6L8.5 20l10.9-1z" fill="#f4c20d" stroke="#c9a227" stroke-width="1.5"/>')}
];
export const totalStars=p=>Object.keys(p).filter(k=>/^(memory|diff)_/.test(k)).reduce((s,k)=>s+star(p[k]),0);
export function checkAch(p){p.ach=p.ach||{};const fresh=[];for(const a of ACH)if(!p.ach[a.id]&&a.ok(p)){p.ach[a.id]=true;fresh.push(a.t);}return fresh;}
export function achPanel(p){return `<div class="gz-card"><h3>الإنجازات (${ACH.filter(a=>(p.ach||{})[a.id]).length}/${ACH.length}) • النجوم: ${totalStars(p)}</h3>`+ACH.map(a=>{const on=(p.ach||{})[a.id];return `<div class="gz-ach${on?' on':''}">${a.svg}<div><b>${a.t}</b><small>${a.d}</small></div></div>`}).join('')+`</div>`;}
