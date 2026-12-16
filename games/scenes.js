// Original SVG scenes (viewBox 400x300). Each scene(set) draws the picture; ids in `set` are applied as differences.
const W=(has,id,a,b)=>has(id)?b:a;
const cloud=(x,y,c='#fff')=>`<g fill="${c}"><ellipse cx="${x}" cy="${y}" rx="26" ry="12"/><ellipse cx="${x+18}" cy="${y-8}" rx="18" ry="11"/><ellipse cx="${x-16}" cy="${y-5}" rx="14" ry="9"/></g>`;
const sun=(x,y)=>`<circle cx="${x}" cy="${y}" r="20" fill="#ffd23f"/><g stroke="#ffd23f" stroke-width="3"><path d="M${x} ${y-30}v-8M${x} ${y+30}v8M${x-30} ${y}h-8M${x+30} ${y}h8"/></g>`;
const waves=(y,c)=>`<path d="M0 ${y}c25-10 50 10 75 0s50 10 75 0 50 10 75 0 50 10 75 0 50 10 100 0V300H0z" fill="${c}"/>`;
export const SCENES={
ark:{title:'فلك نوح',diffs:[{id:'sun',x:70,y:50,r:30},{id:'win',x:200,y:168,r:18},{id:'dove',x:318,y:70,r:26}],
 draw:(s)=>{const h=i=>s.has(i);return `<rect width="400" height="300" fill="#bfe3f7"/>${h('sun')?'':sun(70,50)}${cloud(300,40)}${cloud(150,70)}
 <path d="M60 130a140 140 0 01280 0" stroke="#e53935" stroke-width="6" fill="none" opacity=".5"/><path d="M75 130a125 125 0 01250 0" stroke="#43a047" stroke-width="6" fill="none" opacity=".5"/>
 ${waves(200,'#3b8ed0')}<path d="M90 170h220l-30 50H120z" fill="#8b5a2b"/><rect x="140" y="140" width="120" height="32" fill="#c98c4a"/><path d="M130 142l70-40 70 40z" fill="#a0522d"/>
 <rect x="190" y="150" width="20" height="22" fill="${h('win')?'#ffd23f':'#5c3a1a'}"/><circle cx="155" cy="158" r="5" fill="#5c3a1a"/><circle cx="245" cy="158" r="5" fill="#5c3a1a"/>
 ${waves(235,'#2d78b8')}${h('dove')?'':'<path d="M300 72c8-3 14-8 18-14 4-6 10-8 18-6-3 3-3 6-1 9 5 1 6 6 3 9-5-3-9-1-12 3-3 5-10 6-26-1z" fill="#fff" stroke="#9fb2c8"/>'}
 <path d="M310 78c-8 0-14 2-18 8" stroke="#4ea04e" stroke-width="3" fill="none"/>`}},
david:{title:'داود وجليات',diffs:[{id:'cloud',x:320,y:50,r:30},{id:'helm',x:255,y:92,r:20},{id:'tree',x:50,y:185,r:34},{id:'belt',x:120,y:210,r:16},{id:'bird',x:170,y:50,r:20}],
 draw:(s)=>{const h=i=>s.has(i);return `<rect width="400" height="300" fill="#a9d8f5"/><circle cx="360" cy="30" r="0" fill="#fff"/>${h('cloud')?'':cloud(320,50)}${cloud(90,40)}
 ${h('bird')?'':'<path d="M150 52q10-12 20 0q10-12 20 0" stroke="#333" stroke-width="3" fill="none"/>'}
 <path d="M0 220q100-70 200-10t200-20V300H0z" fill="#7bb661"/>
 ${h('tree')?'':'<rect x="45" y="170" width="10" height="40" fill="#7a4a1d"/><circle cx="50" cy="160" r="26" fill="#2f7d32"/>'}
 <g><rect x="238" y="110" width="34" height="70" rx="6" fill="#8d6e63"/><rect x="242" y="180" width="10" height="45" fill="#6d4c41"/><rect x="260" y="180" width="10" height="45" fill="#6d4c41"/><circle cx="255" cy="98" r="16" fill="#e0b48a"/><path d="M237 96a18 18 0 0136 0z" fill="${h('helm')?'#b71c1c':'#78909c'}"/><rect x="228" y="120" width="12" height="50" fill="#a1887f"/><path d="M290 90v110" stroke="#444" stroke-width="4"/><path d="M290 82l8 12h-16z" fill="#b0bec5"/></g>
 <g><rect x="105" y="170" width="22" height="40" rx="5" fill="#1565c0"/><rect x="105" y="203" width="22" height="7" fill="${h('belt')?'#ffd23f':'#5d4037'}"/><circle cx="116" cy="160" r="11" fill="#e0b48a"/><rect x="108" y="210" width="7" height="25" fill="#e0b48a"/><rect x="118" y="210" width="7" height="25" fill="#e0b48a"/><path d="M127 175c20-10 25-30 10-35" stroke="#7a4a1d" stroke-width="3" fill="none"/><circle cx="136" cy="138" r="4" fill="#78909c"/></g>`}},
jonah:{title:'يونان والحوت',diffs:[{id:'sun',x:340,y:50,r:28},{id:'sail',x:80,y:100,r:26},{id:'fish',x:60,y:255,r:20},{id:'bird',x:200,y:40,r:20},{id:'eye',x:260,y:205,r:12},{id:'spout',x:245,y:140,r:28},{id:'cloud',x:130,y:35,r:28}],
 draw:(s)=>{const h=i=>s.has(i);return `<rect width="400" height="300" fill="#bfe3f7"/>${h('sun')?'':sun(340,50)}${h('cloud')?cloud(130,35,'#e57373'):cloud(130,35)}
 ${h('bird')?'':'<path d="M185 42q8-10 16 0q8-10 16 0" stroke="#333" stroke-width="3" fill="none"/>'}
 ${waves(150,'#4aa3df')}<path d="M40 150l50-6 4-8H50z" fill="#8b5a2b"/><rect x="66" y="78" width="3" height="68" fill="#5c3a1a"/><path d="M70 82l36 40H70z" fill="${h('sail')?'#e53935':'#fff'}" stroke="#bbb"/>
 ${waves(185,'#2d78b8')}
 <path d="M180 240c0-30 30-48 70-44 30 3 56 22 68 44-14-6-22 0-30 14-12 20-60 20-80 4-14-8-28-10-28-18z" fill="#3f6fb5"/><circle cx="262" cy="212" r="6" fill="#fff"/>${h('eye')?'':'<circle cx="262" cy="212" r="3" fill="#111"/>'}
 ${h('spout')?'':'<path d="M245 195c0-14-10-14-10-28 6 3 10 6 10 12 0-6 4-9 10-12 0 14-10 14-10 28z" fill="#8fd0f5"/>'}
 ${waves(262,'#1f5f96')}${h('fish')?'':'<path d="M40 258c10-10 24-10 34 0-10 10-24 10-34 0zM74 258l12-8v16z" fill="#f4a261"/>'}`}},
nativity:{title:'الميلاد',diffs:[{id:'star',x:200,y:32,r:24},{id:'moon',x:350,y:45,r:22},{id:'halo',x:200,y:190,r:18},{id:'ox',x:100,y:225,r:24},{id:'donkey',x:310,y:225,r:24},{id:'sheep',x:370,y:270,r:20},{id:'cross',x:200,y:100,r:18},{id:'mrobe',x:150,y:200,r:18},{id:'jstaff',x:255,y:185,r:18},{id:'hay',x:200,y:250,r:20}],
 draw:(s)=>{const h=i=>s.has(i);return `<rect width="400" height="300" fill="#1c2a55"/>${h('moon')?'':'<circle cx="350" cy="45" r="16" fill="#f5e9a8"/><circle cx="356" cy="41" r="14" fill="#1c2a55"/>'}
 ${h('star')?'':'<path d="M200 10l6 14 15 1-12 10 4 15-13-8-13 8 4-15-12-10 15-1z" fill="#ffd23f"/>'}<g fill="#fff" opacity=".7"><circle cx="40" cy="30" r="1.6"/><circle cx="90" cy="60" r="1.6"/><circle cx="300" cy="25" r="1.6"/><circle cx="130" cy="20" r="1.6"/></g>
 <rect x="0" y="262" width="400" height="38" fill="#3b2a1a"/><path d="M80 130L200 70l120 60v132H80z" fill="#8b5a2b"/><path d="M70 132L200 62l130 70z" fill="#5c3a1a"/><rect x="170" y="215" width="60" height="47" fill="#2a1d12"/>
 ${h('cross')?'':'<rect x="197" y="88" width="6" height="20" fill="#ffd23f"/><rect x="190" y="94" width="20" height="5" fill="#ffd23f"/>'}
 <path d="M170 230h60l-6 22h-48z" fill="#a1783a"/>${h('hay')?'':'<path d="M165 250q35 10 70 0v8h-70z" fill="#e6c34a"/>'}
 <ellipse cx="200" cy="228" rx="16" ry="9" fill="#fff"/><circle cx="200" cy="216" r="7" fill="#e0b48a"/>${h('halo')?'':'<ellipse cx="200" cy="208" rx="9" ry="3" fill="none" stroke="#ffd23f" stroke-width="2"/>'}
 <g><rect x="135" y="205" width="26" height="45" rx="9" fill="${h('mrobe')?'#c62828':'#1976d2'}"/><circle cx="148" cy="195" r="9" fill="#e0b48a"/><path d="M138 195a10 10 0 0120 0z" fill="#1976d2"/></g>
 <g><rect x="240" y="205" width="26" height="45" rx="9" fill="#6d4c41"/><circle cx="253" cy="195" r="9" fill="#e0b48a"/>${h('jstaff')?'':'<rect x="272" y="180" width="3" height="70" fill="#a1783a"/>'}</g>
 ${h('ox')?'':'<g><ellipse cx="100" cy="240" rx="26" ry="16" fill="#8d6e63"/><circle cx="76" cy="232" r="10" fill="#a1887f"/><path d="M70 224l-4-8M82 224l4-8" stroke="#eee" stroke-width="3"/></g>'}
 ${h('donkey')?'':'<g><ellipse cx="310" cy="240" rx="24" ry="14" fill="#90a4ae"/><circle cx="334" cy="230" r="9" fill="#b0bec5"/><path d="M330 222l-2-12M338 222l4-12" stroke="#90a4ae" stroke-width="4"/></g>'}
 ${h('sheep')?'':'<g><circle cx="368" cy="272" r="11" fill="#fafafa"/><circle cx="377" cy="268" r="6" fill="#444"/></g>'}`}}
};
export const SCENE_ORDER={easy:'ark',medium:'david',hard:'jonah',expert:'nativity'};
