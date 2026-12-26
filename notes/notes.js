// Pen, highlighter, eraser and text boxes on top of a lesson.
// The same file serves every lesson. A lesson turns it on with these lines at the end of its index.html:
//   <link rel="stylesheet" href="../notes/notes.css">
//   <script src="../notes/config.js"></script>
//   <script src="../notes/notes.js" data-lesson="chem1-ch2" data-store="c1c2v2"></script>
//   <script src="../notes/sync.js"></script>
// data-store is the localStorage key in that lesson's engine.js.
//
// How a note stays in place on every screen size: it is tied to the nearest word, formula or figure, not to the screen.
// Distances are kept in letter heights (or parts of the figure), so they grow and shrink with the lesson.
const Notes=(()=>{
const LESSON=document.currentScript.dataset.lesson,STORE=document.currentScript.dataset.store;
const INK=['#F3EEFF','#F9D27A','#F0ABFC','#8EE6B0','#8FD0F5','#FF9AA8'],INKNAME=['White','Yellow','Pink','Green','Blue','Red'];
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const el=(h,p)=>{const t=document.createElement('template');t.innerHTML=h.trim();const e=t.content.firstChild;if(p)p.append(e);return e};
const hash=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=a*33^c;b=b*31^c}return (a>>>0).toString(36)+(b>>>0).toString(36)};

// ---- storage: one record per stroke, highlight or text box. A deleted one stays as {id,l,u,x:1} so other devices learn about it.
const DB={db:null,mem:{items:new Map,prog:new Map},
 open(){return this.p||(this.p=new Promise(ok=>{try{const r=indexedDB.open('hsc-notes',1);r.onupgradeneeded=()=>{r.result.createObjectStore('items',{keyPath:'id'}).createIndex('l','l');r.result.createObjectStore('prog',{keyPath:'l'})};r.onsuccess=()=>{this.db=r.result;ok()};r.onerror=()=>ok()}catch(e){ok()}}))},
 async all(st,l){await this.open();if(!this.db)return [...this.mem[st].values()].filter(x=>!l||x.l===l);return new Promise((ok,no)=>{const s=this.db.transaction(st).objectStore(st),r=l&&st==='items'?s.index('l').getAll(l):s.getAll();r.onsuccess=()=>ok(l?r.result.filter(x=>x.l===l):r.result);r.onerror=()=>no(r.error)})},
 async put(st,list){await this.open();if(!this.db){list.forEach(x=>this.mem[st].set(st==='items'?x.id:x.l,x));return}return new Promise((ok,no)=>{const t=this.db.transaction(st,'readwrite');list.forEach(x=>t.objectStore(st).put(x));t.oncomplete=()=>ok();t.onerror=t.onabort=()=>no(t.error)})}};
let items=new Map;
const load=async()=>{items=new Map((await DB.all('items',LESSON)).map(x=>[x.id,x]));here=null;dirty=true};
const save=l=>{l.forEach(x=>items.set(x.id,x));here=null;dirty=true;DB.put('items',l).catch(()=>say('This browser could not save your note. Its storage may be full.'));if(navigator.storage&&navigator.storage.persist&&!save.asked){save.asked=1;navigator.storage.persist().catch(()=>{})}};

// ---- which screen is showing. The key comes from the screen's own heading or question, so adding screens later moves nothing.
const keys=new WeakMap;
const keyOf=(t,i)=>{const T=App.topic(t),b=T.B[i];if(!b)return null;let k=keys.get(b);if(k)return k;const s=T.S[T.S.findLastIndex(x=>x.i<=i)],d=document.createElement('template');d.innerHTML=b.html();$$('.katex-mathml',d.content).forEach(e=>e.remove());
 const q=$('.score',d.content)?'score':$$('.q,.opt',d.content).map(e=>e.textContent).join(' ')||($('h2,h1',d.content)||d.content).textContent;k=[t,s.t,hash(q.replace(/\s+/g,' ').trim())].join('|');keys.set(b,k);return k};
const onLesson=()=>App.r==='lesson'&&!!App.cur&&!$('#app').classList.contains('bare');
let here=null,hereKey='',dirty=true;
const list=()=>{const k=keyOf(App.t,App.i);if(!here||hereKey!==k){hereKey=k;here=[...items.values()].filter(x=>!x.x&&x.s===k);dirty=true}return here};

// ---- geometry. Everything below is in stage pixels, also when a phone held upright shows the lesson turned.
const stage=$('#stage');
const pt=(x,y)=>{if(document.body.classList.contains('rot'))[x,y]=[y,innerWidth-x];return [x-stage.offsetLeft,y-stage.offsetTop]};
const box=r=>{const a=pt(r.left,r.top),b=pt(r.right,r.bottom),x=Math.min(a[0],b[0]),y=Math.min(a[1],b[1]);return {x,y,w:Math.abs(a[0]-b[0]),h:Math.abs(a[1]-b[1])}};
const rectOf=o=>box(o.getBoundingClientRect());
const BLOCK='.ln1,p,li,h1,h2,h3,td,th,.eq,.mot,.opt,.tag,.end,summary,small,.meta,span.q';
const SKIP='.katex-mathml,.pg,.more,.ctl,svg,.ttl,.btn';
// Every word and formula piece on the screen, grouped by the sentence or cell it is in
let blocks=new Map,figs=[];
function scan(){blocks=new Map;figs=$$('.fig,svg:not(.ico)',stage).filter(e=>e.matches('.fig')?$('canvas',e):!e.closest('.katex'));const by=new Map;
 const add=(e,o,txt,at)=>{const b=e.closest(BLOCK)||e;let B=by.get(b);if(!B)by.set(b,B={el:b,a:[],t:''});B.a.push({o,at,m:o.nodeType===1&&o.matches('.mot')});B.t+=' '+txt};
 const w=document.createTreeWalker(stage,5,{acceptNode:n=>n.nodeType===3?1:n.matches(SKIP)?2:n.matches('.mot,.base')?1:3});
 let skip=null;while(w.nextNode()){const n=w.currentNode;if(skip&&skip.contains(n))continue;skip=null;if(n.nodeType===1){skip=n;add(n.matches('.mot')?n:n.parentElement,n,n.matches('.mot')?n.dataset.m:n.textContent,n);continue}
  for(const m of n.data.matchAll(/\S+/g)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);add(n.parentElement,r,m[0],n.parentElement)}}
 const seen={};by.forEach(B=>{const h=hash(B.t.replace(/\s+/g,' ').trim()),n=seen[h]=(seen[h]||0)+1;B.k=h+'.'+n;blocks.set(B.k,B)})}
const shown=a=>{const r=a.o.getBoundingClientRect();return r.width>0&&getComputedStyle(a.at).visibility!=='hidden'?box(r):null};
const font=e=>parseFloat(getComputedStyle(e).fontSize)||16;
const scrOf=e=>e.closest&&e.closest('.scr');

// Canvas figures lay themselves out again for each size. Drawing one twice off screen, at the old size and at the new size,
// shows where every part of it went; a note follows the part it is closest to.
const trace=(()=>{const cache=new Map;return(k,p,w,h)=>{const id=[k,JSON.stringify(p),Math.round(w),Math.round(h)].join();if(cache.has(id))return cache.get(id);const c=document.createElement('canvas');c.width=c.height=1;const g=c.getContext('2d'),P=[],XY={moveTo:0,lineTo:0,arc:0,ellipse:0,fillRect:0,strokeRect:0,rect:0,roundRect:0,fillText:1,strokeText:1,drawImage:1};
 const G=new Proxy(g,{get(o,n){const v=o[n];if(typeof v!=='function')return v;return(...a)=>{if(n in XY){const j=XY[n],m=o.getTransform();P.push([m.a*a[j]+m.c*a[j+1]+m.e,m.b*a[j]+m.d*a[j+1]+m.f])}return v.apply(o,a)}},set(o,n,v){o[n]=v;return true}});
 let out=P;try{Fig[k](G,{x:14,y:10,w:w-28,h:h-20},3.4,p)}catch(e){out=null}if(cache.size>60)cache.clear();cache.set(id,out);return out}})();
// Figures are drawn on a page zoomed by Draw.k, so places in them are kept in page units
const zoom=()=>typeof Draw!=='undefined'&&Draw.k||1;
function figPlace(a){const e=figs[a.f];if(!e||getComputedStyle(e).visibility==='hidden')return null;const r=rectOf(e);if(!r.w||!r.h)return null;const c=r.w/2,d=r.h/2;
 if(e.matches('.fig')){const z=zoom(),w=r.w/z,h=r.h/z,s=Math.min(w,h)/Math.min(a.w,a.h);let x=a.x/a.w*w,y=a.y/a.h*h;
  if(Math.abs(w-a.w)<1&&Math.abs(h-a.h)<1)x=a.x,y=a.y;
  else if(typeof Draw!=='undefined'&&Draw.f&&Draw.box===e){const P=trace(...Draw.f,a.w,a.h),Q=trace(...Draw.f,w,h);if(P&&Q&&P.length&&P.length===Q.length){let j=0,m=1/0;P.forEach((p,i)=>{const z=(p[0]-a.x)**2+(p[1]-a.y)**2;if(z<m)m=z,j=i});x=Q[j][0]+(a.x-P[j][0])*s;y=Q[j][1]+(a.y-P[j][1])*s}}
  return {x:r.x+x*z,y:r.y+y*z,u:Math.min(r.w,r.h)/20,in:r}}
 const v=e.viewBox&&e.viewBox.baseVal,q=v&&v.width?Math.min(r.w/v.width,r.h/v.height):1,W=v&&v.width?v.width*q:r.w,H=v&&v.width?v.height*q:r.h;
 return {x:r.x+c+a.x*W,y:r.y+d+a.y*H,u:Math.min(W,H)/20,in:scrOf(e)?area(scrOf(e)):r,clip:scrOf(e)}}
// The part of the stage a note may be in: its whole scrolling column, or the full stage
const area=s=>{if(!s)return {x:0,y:0,w:stage.clientWidth,h:stage.clientHeight};const r=rectOf(s);return {x:r.x,y:r.y-s.scrollTop,w:r.w,h:Math.max(s.scrollHeight,s.clientHeight)}};

// Anchor for a new note at (x,y)
function anchor(x,y){const st={px:+(x/stage.clientWidth).toFixed(4),py:+(y/stage.clientHeight).toFixed(4)};
 for(let i=0;i<figs.length;i++){const e=figs[i],r=rectOf(e);if(x<r.x||y<r.y||x>r.x+r.w||y>r.y+r.h||getComputedStyle(e).visibility==='hidden'||e.closest('.start,.bye'))continue;
  if(e.matches('.fig')){const z=zoom(),R=v=>Math.round(v/z);return {f:i,x:R(x-r.x),y:R(y-r.y),w:R(r.w),h:R(r.h),...st}}
  const o=figPlace({f:i,x:0,y:0}),q=o.u*20,v=e.viewBox.baseVal,W=v&&v.width?q*v.width/Math.min(v.width,v.height):r.w,H=v&&v.width?q*v.height/Math.min(v.width,v.height):r.h;return {f:i,x:+((x-o.x)/W).toFixed(4),y:+((y-o.y)/H).toFixed(4),...st}}
 const pane=$$('.pane',stage).find(p=>{const r=rectOf(p);return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h});let best=null,m=1/0;
 for(const B of blocks.values()){if(pane&&!pane.contains(B.el))continue;B.a.forEach((a,i)=>{const r=shown(a);if(!r)return;const dx=Math.max(r.x-x,0,x-r.x-r.w),dy=Math.max(r.y-y,0,y-r.y-r.h),d=Math.hypot(dx,dy*1.4);if(d<m)m=d,best={b:B.k,i,...st}})}
 return best||{f:-1,...st}}
// Where an anchor is now: a point, the size of one unit in pixels, and the area to stay inside. null = not on show at this step.
function place(a){if(a.b){const B=blocks.get(a.b),t=B&&B.a[a.i];if(t){const r=shown(t);if(!r)return null;const s=scrOf(t.at);return {x:r.x+r.w/2,y:r.y+r.h/2,u:font(t.at),in:area(s),clip:s}}}
 else if(a.f>=0&&figs[a.f])return figPlace(a);
 // The words are gone. On a question it is because the solution is still closed; otherwise the lesson was edited, so keep the note roughly in place.
 if($('.ans .btn:not(.again),.ans .opt:not(:disabled),.hid',stage))return null;
 return {x:a.px*stage.clientWidth,y:a.py*stage.clientHeight,u:FS,in:area()}}

// ---- drawing
const app=$('#app'),lay=el('<div id="nt" hidden><canvas></canvas><canvas></canvas><div class="tx"></div></div>',app),[cv,lv]=$$('canvas',lay),tx=$('.tx',lay),g=cv.getContext('2d'),lg=lv.getContext('2d');
let hits=[],sig='',on=false,hidden=false,tool='pen',look={pen:{c:0,z:1},hi:{c:1,z:1},text:{c:1,z:1}};
try{Object.assign(look,JSON.parse(localStorage.getItem('hscnotes-look'))||{})}catch(e){}
const PEN=[.09,.15,.27],HI=[.7,1.05,1.7],TXT=[.8,1,1.35];
const curve=(c,P)=>{c.beginPath();c.moveTo(P[0],P[1]);if(P.length<5){c.lineTo(P[P.length-2]+.01,P[P.length-1]);c.stroke();return}for(let i=2;i<P.length-2;i+=2)c.quadraticCurveTo(P[i],P[i+1],(P[i]+P[i+2])/2,(P[i+1]+P[i+3])/2);c.lineTo(P[P.length-2],P[P.length-1]);c.stroke()};
const undelta=d=>{const o=[d[0],d[1]];for(let i=2;i<d.length;i+=2)o.push(o[i-2]+d[i],o[i-1]+d[i+1]);return o};
const pts=new WeakMap,raw=n=>{let p=pts.get(n);if(!p)pts.set(n,p=undelta(n.p));return p};
// Word boxes joined into one bar per line
function bars(n){const B=blocks.get(n.b);if(!B)return[];const L=[];for(let i=n.from;i<=n.to&&i<B.a.length;i++){const r=shown(B.a[i]);if(!r)continue;const l=L[L.length-1],m=r.y+r.h/2;if(l&&m>l.y&&m<l.y+l.h&&r.x>=l.x-4){const y=Math.min(l.y,r.y);l.h=Math.max(l.y+l.h,r.y+r.h)-y;l.y=y;l.w=Math.max(l.w,r.x+r.w-l.x)}else L.push({...r})}return L.map(l=>({x:l.x-3,y:l.y,w:l.w+6,h:l.h}))}
function clipTo(c,s){if(!s)return;const r=rectOf(s);c.beginPath();c.rect(r.x,r.y,r.w,r.h);c.clip()}
function render(force){
 const L=hidden&&!on?[]:list();if(!L.length&&!sig&&!force)return;if(dirty){dirty=false;scan();force=true}
 // Strokes written together share a group, so a word never comes apart
 const G=new Map;L.forEach(n=>{if(n.ty==='H')return;const k=n.g||n.id;(G.get(k)||G.set(k,[]).get(k)).push(n)});
 const out=[];L.forEach(n=>{if(n.ty==='H'){const b=bars(n);if(b.length)out.push({n,b,clip:scrOf(blocks.get(n.b).el)})}});
 G.forEach(N=>{const o=place(N[0].a);if(!o)return;let k=o.u/100,x0=1/0,y0=1/0,x1=-1/0,y1=-1/0;
  if(N[0].ty==='t'){out.push({n:N[0],o});return}
  N.forEach(n=>{const p=raw(n),w=n.w/2;for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]-w);x1=Math.max(x1,p[i]+w);y0=Math.min(y0,p[i+1]-w);y1=Math.max(y1,p[i+1]+w)}});
  const A=o.in;k=Math.min(k,A.w/(x1-x0),A.h/(y1-y0));let x=o.x,y=o.y;x=Math.min(Math.max(x,A.x-x0*k),A.x+A.w-x1*k);y=Math.min(Math.max(y,A.y-y0*k),A.y+A.h-y1*k);
  N.forEach(n=>out.push({n,x,y,k,clip:o.clip}))});
 const f=v=>Math.round(v*2),S=stage.clientWidth+','+stage.clientHeight+','+on+out.map(q=>q.n.id+q.n.u+(q.b?q.b.map(b=>[f(b.x),f(b.y),f(b.w)]).join():q.o?[f(q.o.x),f(q.o.y),f(q.o.u)].join():[f(q.x),f(q.y),q.k.toFixed(3)].join())+(q.clip?f(rectOf(q.clip).y):'')).join(';');
 if(S===sig&&!force)return;sig=L.length||on?S:'';hits=out;size(cv,g);g.clearRect(0,0,stage.clientWidth,stage.clientHeight);g.lineCap=g.lineJoin='round';
 out.sort((a,b)=>(a.n.ty==='p')-(b.n.ty==='p'));out.forEach(q=>{const n=q.n;if(n.ty==='t')return;g.save();clipTo(g,q.clip);
  if(q.b){g.fillStyle=INK[n.c]+'55';q.b.forEach(b=>{g.beginPath();g.roundRect(b.x,b.y,b.w,b.h,5);g.fill()})}
  else{g.strokeStyle=INK[n.c]+(n.ty==='h'?'55':'');g.lineWidth=n.w*q.k;const p=q.px=raw(n).map((v,i)=>v*q.k+(i%2?q.y:q.x));curve(g,p)}g.restore()});
 texts(out.filter(q=>q.n.ty==='t'))}
const size=(c,x)=>{const d=Math.min(2,devicePixelRatio||1),w=stage.clientWidth,h=stage.clientHeight;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}x.setTransform(d,0,0,d,0,0)};
function texts(T){const old=new Map([...tx.children].map(e=>[e.dataset.id,e]));T.forEach(q=>{const n=q.n;let e=old.get(n.id);old.delete(n.id);if(!e)e=el(`<div class="tb1" data-id="${n.id}"></div>`,tx);if(e.textContent!==n.x1)e.textContent=n.x1;e.style.cssText=`--c:${INK[n.c]};font-size:${(FS*TXT[n.z]).toFixed(1)}px`;
  const A=q.o.in,w=e.offsetWidth,h=e.offsetHeight,k=q.o.u/100,x=Math.min(Math.max(q.o.x+n.o[0]*k,A.x+2),Math.max(A.x+2,A.x+A.w-w-2)),y=Math.min(Math.max(q.o.y+n.o[1]*k,A.y+2),Math.max(A.y+2,A.y+A.h-h-2));e.style.left=x+'px';e.style.top=y+'px';q.r={x,y,w,h};
  if(q.o.clip){const r=rectOf(q.o.clip),t=Math.max(0,r.y-y),b=Math.max(0,y+h-r.y-r.h);e.style.clipPath=t||b?`inset(${t}px 0 ${b}px 0)`:'';if(t+b>=h)q.r=null}});old.forEach(e=>e.remove())}

// ---- changes, with undo
let undo=[],redo=[];
const newer=(n,o)=>({...n,u:Math.max(Date.now(),(o&&o.u||0)+1)});
function change(L){const pair=L.map(n=>{const o=items.get(n.id);return [o||{id:n.id,l:LESSON,x:1,u:0},newer(n,o)]});undo.push(pair);redo=[];save(pair.map(p=>p[1]));state()}
function back(from,to,j){const p=from.pop();if(!p)return;to.push(p);save(p.map(q=>newer(q[j],items.get(q[0].id))));state()}
const gone=n=>({id:n.id,l:LESSON,x:1});
const make=o=>({id:uid(),l:LESSON,s:hereKey,t:App.t,i:App.i,...o});
let last=null;
function finish(P){// P: stage points of a finished stroke
 list();if(dirty){dirty=false;scan()}
 const S=look[tool],xs=P.filter((_,i)=>i%2===0),ys=P.filter((_,i)=>i%2),mx=(Math.min(...xs)+Math.max(...xs))/2,my=(Math.min(...ys)+Math.max(...ys))/2;
 if(tool==='hi'){const hit=under(P);if(hit.length){change(hit.map(h=>make({ty:'H',b:h.b,from:h.i,to:h.j,c:S.c})));return}}
 const near=last&&last.key===hereKey&&last.tool===tool&&Date.now()-last.t<2500&&mx>last.x0-FS*3&&mx<last.x1+FS*3&&my>last.y0-FS*2.5&&my<last.y1+FS*2.5&&items.get(last.id)&&!items.get(last.id).x&&place(last.a);
 const a=near?last.a:anchor(mx,my),o=near||place(a);if(!o)return;const k=o.u/100,w=Math.max(1,Math.round((tool==='hi'?HI:PEN)[S.z]*FS/k));
 const q=P.map((v,i)=>Math.round((v-(i%2?o.y:o.x))/k)),d=q.map((v,i)=>i<2?v:v-q[i-2]),id=uid(),gr=near?last.g:uid();
 change([{...make({ty:tool==='hi'?'h':'p',a,g:gr,p:d,w,c:S.c}),id}]);
 const u=near?last:{x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};last={a,g:gr,id,key:hereKey,tool,t:Date.now(),x0:Math.min(u.x0,...xs),x1:Math.max(u.x1,...xs),y0:Math.min(u.y0,...ys),y1:Math.max(u.y1,...ys)}}
// Words the highlighter went over
function under(P){const Q=[];for(let i=0;i<P.length;i+=2){const n=i?Math.ceil(Math.hypot(P[i]-P[i-2],P[i+1]-P[i-1])/4):1;for(let j=1;j<=n;j++)Q.push(i?[P[i-2]+(P[i]-P[i-2])*j/n,P[i-1]+(P[i+1]-P[i-1])*j/n]:[P[0],P[1]])}
 const out=[];blocks.forEach(B=>{let i0=-1,i1=-1,c=0;B.a.forEach((a,i)=>{if(a.m)return;const r=shown(a);if(!r)return;const m=r.h*.12,z=Q.filter(q=>q[0]>=r.x&&q[0]<=r.x+r.w&&q[1]>=r.y+m&&q[1]<=r.y+r.h-m).length;if(z){c+=z;if(i0<0)i0=i;i1=i}});if(i0>=0)out.push({b:B.k,i:i0,j:i1,c})});
 const top=Math.max(0,...out.map(o=>o.c));return out.filter(o=>o.c>=top*.25)}
const thin=(P,t)=>{if(P.length<7)return P;const keep=new Uint8Array(P.length/2);keep[0]=keep[keep.length-1]=1;const st=[[0,keep.length-1]];while(st.length){const [a,b]=st.pop();let m=0,k=-1;const ax=P[a*2],ay=P[a*2+1],dx=P[b*2]-ax,dy=P[b*2+1]-ay,D=Math.hypot(dx,dy);for(let i=a+1;i<b;i++){const x=P[i*2]-ax,y=P[i*2+1]-ay,d=D?Math.abs(x*dy-y*dx)/D:Math.hypot(x,y);if(d>m)m=d,k=i}if(m>t){keep[k]=1;st.push([a,k],[k,b])}}return P.filter((_,i)=>keep[i>>1])};
const segD=(x,y,a,b,c,d)=>{const X=c-a,Y=d-b,t=Math.max(0,Math.min(1,((x-a)*X+(y-b)*Y)/(X*X+Y*Y||1)));return Math.hypot(x-a-t*X,y-b-t*Y)};
const at=(x,y,m=11,only)=>hits.filter(q=>{if(q.n.x||only&&q.n.ty!==only)return false;if(q.r)return x>=q.r.x-4&&y>=q.r.y-4&&x<=q.r.x+q.r.w+4&&y<=q.r.y+q.r.h+4;if(q.b)return q.b.some(b=>x>=b.x&&y>=b.y&&x<=b.x+b.w&&y<=b.y+b.h);const p=q.px;if(!p)return false;const R=m+q.n.w*q.k/2;if(p.length<3)return Math.hypot(x-p[0],y-p[1])<R;for(let i=0;i<p.length-2;i+=2)if(segD(x,y,p[i],p[i+1],p[i+2],p[i+3])<R)return true;return false});

// ---- pointer. One finger, mouse or stylus writes. Two fingers scroll. Once a stylus is used, fingers only scroll.
const down=new Map;let act=null,stylus=false;
const scrAt=(x,y)=>$$('.scr',stage).find(s=>{const r=rectOf(s);return x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h&&s.scrollHeight>s.clientHeight+2});
const clearLive=()=>{size(lv,lg);lg.clearRect(0,0,stage.clientWidth,stage.clientHeight)};
const live=()=>{clearLive();const S=look[tool];lg.lineCap=lg.lineJoin='round';lg.strokeStyle=INK[S.c]+(tool==='hi'?'55':'');lg.lineWidth=(tool==='hi'?HI:PEN)[S.z]*FS;curve(lg,act.p)};
lay.addEventListener('pointerdown',e=>{if(!on||e.button>0)return;e.preventDefault();pop(false);const [x,y]=pt(e.clientX,e.clientY);if(e.pointerType==='pen')stylus=true;down.set(e.pointerId,[x,y]);try{lay.setPointerCapture(e.pointerId)}catch(_){}
 if(down.size>1||(stylus&&e.pointerType==='touch')){if(act&&act.k==='erase'&&act.del.length)commitErase();if(act&&act.k==='move')dirty=true;act={k:'scroll',s:scrAt(x,y),y};clearLive();return}
 if(tool==='erase'){act={k:'erase',del:[],x,y};rub(x,y)}
 else if(tool==='text'){const q=at(x,y,0,'t').pop();act={k:'move',q,x,y,far:false}}
 else act={k:'draw',p:[x,y]},live()});
lay.addEventListener('pointermove',e=>{if(!act||!down.has(e.pointerId))return;const E=act.k==='draw'&&e.getCoalescedEvents?e.getCoalescedEvents():[];(E.length?E:[e]).forEach(v=>{const [x,y]=pt(v.clientX,v.clientY),o=down.get(e.pointerId);
  if(act.k==='draw'){const p=act.p;if(Math.hypot(x-p[p.length-2],y-p[p.length-1])>=1)p.push(x,y)}
  else if(act.k==='erase'){const n=Math.ceil(Math.hypot(x-act.x,y-act.y)/8)||1,X=act.x,Y=act.y;for(let i=1;i<=n;i++)rub(X+(x-X)*i/n,Y+(y-Y)*i/n);act.x=x;act.y=y}
  else if(act.k==='move'){if(Math.hypot(x-act.x,y-act.y)>7)act.far=true;if(act.far&&act.q){const d=$(`[data-id="${act.q.n.id}"]`,tx);if(d){d.style.left=act.q.r.x+x-act.x+'px';d.style.top=act.q.r.y+y-act.y+'px'}}act.X=x;act.Y=y}
  else if(act.k==='scroll'&&act.s)act.s.scrollTop-=(y-o[1])/down.size;
  down.set(e.pointerId,[x,y])});if(act.k==='draw')live()});
const up=e=>{if(!down.delete(e.pointerId)||down.size||!act)return;const a=act;act=null;if(e.type==='pointercancel'){clearLive();if(a.k==='erase'&&a.del.length){act=a;commitErase()}dirty=true;return}
 if(a.k==='draw'){finish(thin(a.p,.5));render(true);clearLive()}else if(a.k==='erase'){act=a;commitErase()}
 else if(a.k==='move'){if(!a.q){if(!a.far)edit(null,a.x,a.y)}else if(!a.far)edit(a.q.n);else{const n=a.q.n,x=a.q.r.x+a.X-a.x,y=a.q.r.y+a.Y-a.y,c=anchor(x+a.q.r.w/2,y+a.q.r.h/2),o=place(c);if(o)change([{...n,a:c,o:[Math.round((x-o.x)/o.u*100),Math.round((y-o.y)/o.u*100)]}])}}};
lay.addEventListener('pointerup',up);lay.addEventListener('pointercancel',up);
lay.addEventListener('wheel',e=>{const s=scrAt(...pt(e.clientX,e.clientY));if(s)s.scrollTop+=e.deltaY},{passive:true});
lay.addEventListener('click',e=>e.stopPropagation());
function rub(x,y){at(x,y).forEach(q=>{if(act.del.includes(q.n))return;act.del.push(q.n);items.set(q.n.id,{...q.n,x:1});here=null});if(act.del.length)render(true)}
function commitErase(){const d=act.del;act=null;d.forEach(n=>items.set(n.id,n));if(d.length)change(d.map(gone))}

// ---- text box editor. It sits upright at the top of the screen, clear of the phone keyboard.
let ed=null;
function edit(n,x,y){const S=n?{c:n.c,z:n.z}:look.text;ed=el(`<div id="nted" role="dialog" aria-label="Text box"><textarea rows="3" maxlength="2000" placeholder="Write your note" aria-label="Your note"></textarea><div class="ntr"><div class="sw"></div><div class="sz"></div><span></span>${n?'<button type="button" class="ntl del">Delete</button>':''}<button type="button" class="ntl no">Cancel</button><button type="button" class="ntl ok">Save</button></div></div>`,document.body);
 const t=$('textarea',ed);t.value=n?n.x1:'';const pick=()=>swatches($('.sw',ed),$('.sz',ed),S,pick);pick();const shut=()=>{ed.remove();ed=null;dispatchEvent(new Event('resize'))};
 $('.no',ed).onclick=shut;$('.ok',ed).onclick=()=>{const v=t.value.trim();if(!n){look.text={...S};keep()}if(v){if(n)change([{...n,x1:v,...S}]);else{const a=anchor(x,y),o=place(a);if(o)change([make({ty:'t',a,o:[Math.round((x-o.x)/o.u*100),Math.round((y-o.y)/o.u*100)],x1:v,...S})])}}else if(n)change([gone(n)]);shut()};
 if(n)$('.del',ed).onclick=()=>{change([gone(n)]);shut()};ed.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')shut();if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))$('.ok',ed).click()});t.focus()}
// Some browsers shrink the page for the keyboard. The lesson should not rearrange itself behind the editor.
addEventListener('resize',e=>{if(ed)e.stopImmediatePropagation()},true);

// ---- toolbar, in place of the top bar while writing
const ico=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,PENCIL='<path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 3L8 18.500z"/><path d="M14 6.500l3 3"/>';
const btn=el(`<button type="button" id="note" class="ib" aria-label="Notes" aria-pressed="false">${ico(PENCIL)}</button>`);$('#top').insertBefore(btn,$('#snd'));
const bar=el(`<div id="ntb" role="toolbar" aria-label="Notes"><button type="button" class="ntl dn">Done</button>${[['pen','Pen',PENCIL],['hi','Highlighter','<path d="M8.500 14.500 15 4l5 3.500-6.500 10z"/><path d="M8.500 14.500 6 19h5l2.500-1.500M3 21.500h11"/>'],['erase','Eraser','<path d="M4 15 13 5.500a2 2 0 0 1 3 0L20 9.500a2 2 0 0 1 0 3L13 19.500H8.500z"/><path d="M9 10l7 6.500M6 21.500h14"/>'],['text','Text box','<path d="M5 7V4.500h14V7M12 4.500v15M9 19.500h6"/>']].map(([k,n,d])=>`<button type="button" class="ib tl" data-k="${k}" aria-label="${n}" title="${n}">${ico(d)}</button>`).join('')}<button type="button" class="ib cl" aria-label="Colour and size" title="Colour and size"><i></i></button><button type="button" class="ib un" aria-label="Undo" title="Undo">${ico('<path d="M8 5 4 9l4 4"/><path d="M4 9h10a5 5 0 0 1 0 10h-4"/>')}</button><button type="button" class="ib re" aria-label="Redo" title="Redo">${ico('<path d="m16 5 4 4-4 4"/><path d="M20 9H10a5 5 0 0 0 0 10h4"/>')}</button></div>`);
$('#top').insertBefore(bar,$('#prev'));
// The cloud is always in reach: in the top bar, and in the corner of the start screen, where the bar is hidden
const CLOUD=ico('<path d="M7 18.500a4.500 4.500 0 0 1-.500-8.970A6 6 0 0 1 18 10.500a4 4 0 0 1 0 8z"/>'),clouds=['cloud','cloud0'].map(i=>el(`<button type="button" id="${i}" class="ib ntc" aria-label="My notes and sync" title="My notes and sync">${CLOUD}</button>`));$('#top').insertBefore(clouds[0],$('#prev'));app.append(clouds[1]);clouds.forEach(b=>b.onclick=e=>{e.stopPropagation();panel()});
const popup=el('<div id="ntp" hidden><div class="sw"></div><div class="sz"></div></div>',app);
const keep=()=>{try{localStorage.setItem('hscnotes-look',JSON.stringify(look))}catch(e){}};
function swatches(a,b,S,fn){a.innerHTML=INK.map((c,i)=>`<button type="button" aria-label="${INKNAME[i]}" aria-pressed="${S.c===i}" style="--c:${c}"></button>`).join('');b.innerHTML=['Small','Medium','Large'].map((n,i)=>`<button type="button" aria-label="${n}" aria-pressed="${S.z===i}"><i style="--z:${[.14,.25,.41][i]}"></i></button>`).join('');$$('button',a).forEach((x,i)=>x.onclick=()=>{S.c=i;fn()});$$('button',b).forEach((x,i)=>x.onclick=()=>{S.z=i;fn()})}
function pop(o){popup.hidden=!o;if(o){const f=()=>{swatches($('.sw',popup),$('.sz',popup),look[tool],f);keep();state()};f()}}
function state(){$$('.tl',bar).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===tool));const c=$('.cl',bar);c.disabled=tool==='erase';$('i',c).style.background=INK[(look[tool]||look.pen).c];$('.un',bar).disabled=!undo.length;$('.re',bar).disabled=!redo.length;lay.dataset.tool=tool}
function mode(v){if(v===on)return;on=v;document.body.classList.toggle('noting',on);btn.setAttribute('aria-pressed',on);pop(false);last=null;if(on){hidden=false;undo=[];redo=[];toc(false);if(!localStorage.getItem('hscnotes-hi')){say('Write with one finger. Scroll with two.');try{localStorage.setItem('hscnotes-hi','1')}catch(e){}}}else{act=null;down.clear();clearLive();if(typeof NoteSync!=='undefined')NoteSync.nudge()}state();dirty=true}
btn.onclick=e=>{e.stopPropagation();mode(true)};
$('.dn',bar).onclick=()=>mode(false);$$('.tl',bar).forEach(b=>b.onclick=()=>{const same=tool===b.dataset.k;tool=b.dataset.k;last=null;pop(same&&tool!=='erase'&&popup.hidden);state()});
$('.cl',bar).onclick=()=>pop(popup.hidden);$('.un',bar).onclick=()=>back(undo,redo,0);$('.re',bar).onclick=()=>back(redo,undo,1);
addEventListener('keydown',e=>{if(dlg&&!dlg.hidden){if(e.key==='Escape'){const n=$('.nn',dlg);n?n.click():dlg.hidden=true}if(!e.target.closest('input,button'))e.preventDefault();if(e.key!=='Tab')e.stopImmediatePropagation();return}
 if(!on||ed)return;if(e.key==='Escape'){mode(false);e.stopImmediatePropagation()}else if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)){e.preventDefault();e.key.toLowerCase()==='y'||e.shiftKey?back(redo,undo,1):back(undo,redo,0)}},true);

const toast=el('<div id="ntm" role="status" hidden></div>',app);
function say(t,ms=4500){toast.textContent=t;toast.hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>toast.hidden=true,ms)}

// ---- the "My notes" panel. sync.js fills in the backup and Google parts.
let dlg=null;
function panel(){pop(false);if(!dlg){dlg=el('<div id="ntd" hidden><div role="dialog" aria-modal="true" aria-label="My notes"></div></div>',app);dlg.onclick=e=>{e.stopPropagation();if(e.target===dlg)dlg.hidden=true}}
 const by=new Map;items.forEach(n=>{if(!n.x)(by.get(n.s)||by.set(n.s,[]).get(n.s)).push(n)});
 const rows=[...by].map(([s,N])=>{const n=N[0],[t,sec]=s.split('|');return {s,t:+t,sec,i:n.i,c:N.length,x:N.filter(q=>q.ty==='t').map(q=>q.x1).join(' · ')}}).sort((a,b)=>a.t-b.t||a.i-b.i);
 const D=dlg.firstChild;D.innerHTML=`<div class="hd"><h2>My notes</h2><button type="button" class="ntl x">Close</button></div><div class="sync"></div><div class="hd"><h3>In this lesson</h3>${rows.length?`<button type="button" class="ntl hide">${hidden?'Show notes':'Hide notes'}</button>`:''}</div><div class="ls">${rows.length?'':'<p>Nothing yet. Open a lesson screen and tap the pencil at the top.</p>'}</div>`;
 rows.forEach(r=>{const T=TOPICS[r.t-1],b=el('<button type="button"><b></b><small></small></button>',$('.ls',D));$('b',b).textContent=`${r.t}. ${T?T.name:''}: ${r.sec}`;$('small',b).textContent=r.x||`${r.c} ${r.c>1?'marks':'mark'}`;b.onclick=()=>{dlg.hidden=true;go(r)}});
 $('.x',D).onclick=()=>dlg.hidden=true;const h=$('.hide',D);if(h)h.onclick=()=>{hidden=!hidden;if(hidden)mode(false);sig='-';dlg.hidden=true};
 if(typeof NoteSync!=='undefined')NoteSync.fill($('.sync',D));dlg.hidden=false;$('.x',D).focus()}
// A warning over the panel. Resolves true only when the person presses the button named yes.
function ask(title,lines,yes){return new Promise(ok=>{const a=el('<div class="ntask"><div role="alertdialog" aria-modal="true"><h2></h2><ul></ul><div class="row"><button type="button" class="ntl ny"></button><button type="button" class="btn nn">Cancel</button></div></div></div>',dlg);$('h2',a).textContent=title;lines.forEach(t=>{const l=document.createElement('li');l.textContent=t;$('ul',a).append(l)});$('.ny',a).textContent=yes;const f=v=>{a.remove();ok(v)};$('.ny',a).onclick=()=>f(true);$('.nn',a).onclick=()=>f(false);$('.nn',a).focus()})}
// If screens were added since, look for the same screen elsewhere in the topic
function go(r){if(!TOPICS[r.t-1])return;const n=App.beats(r.t).length;let i=r.i;if(keyOf(r.t,i)!==r.s){for(let d=1;d<n;d++){if(keyOf(r.t,r.i+d)===r.s){i=r.i+d;break}if(r.i>=d&&keyOf(r.t,r.i-d)===r.s){i=r.i-d;break}}}hidden=false;App.open(r.t,Math.min(i,n-1))}

// ---- keep up with the lesson: taps, resizing, scrolling and animation all end up here
new MutationObserver(()=>dirty=true).observe(stage,{childList:true,subtree:true,characterData:true});
stage.addEventListener('scroll',()=>sig&&render(true),{passive:true,capture:true});
function tick(){requestAnimationFrame(tick);if(document.hidden)return;const L=onLesson();btn.disabled=!L;clouds[1].hidden=App.r!=='start';document.body.classList.toggle('slim',app.clientWidth<720);if(on&&!L)mode(false);lay.hidden=!L;if(!L){sig='';return}lay.style.cssText=`left:${stage.offsetLeft}px;top:${stage.offsetTop}px;width:${stage.clientWidth}px;height:${stage.clientHeight}px`;try{render()}catch(e){if(!tick.e){tick.e=1;console.error(e)}}}
state();load().then(()=>requestAnimationFrame(tick));
return {LESSON,STORE,DB,INK,load,panel,say,el,ask,mode,clouds,close(){if(dlg)dlg.hidden=true},keyOf,get items(){return items},get hits(){return hits},get open(){return dlg&&!dlg.hidden},refresh(){if(this.open)panel()}};
})();
