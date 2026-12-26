// Backup file and Google Drive sync for notes and lesson progress. Needs notes.js and config.js.
// Every device keeps its own full copy. Syncing merges both ways: for each note, the newer version wins.
// Drive holds one small file per lesson in the hidden app folder (scope drive.appdata), so this site can see nothing else there.
const NoteSync=(()=>{
const {LESSON,STORE,DB,el,say}=Notes,SCOPE='https://www.googleapis.com/auth/drive.appdata',API='https://www.googleapis.com/drive/v3/',UP='https://www.googleapis.com/upload/drive/v3/files';
const me={d:(()=>{try{return JSON.parse(localStorage.getItem('hscnotes'))||{}}catch(e){return{}}})(),set(o){Object.assign(this.d,o);try{localStorage.setItem('hscnotes',JSON.stringify(this.d))}catch(e){}}};
if(/[?&]sync=test\b/.test(location.search))me.set({tester:true});
const canGoogle=()=>!!NOTES_CONFIG.clientId&&(NOTES_CONFIG.openToAll||!!me.d.tester);

// ---- lesson progress. The lessons save it without times, so each value that changed gets a time here.
const flat=d=>{const f={};for(const k in d){const v=d[k];if(k==='snd')continue;if(v&&typeof v==='object'&&!Array.isArray(v)&&k!=='ex')for(const j in v)f[k+'/'+j]=v[j];else f[k]=v}return f};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
let seen;
async function stamp(){let raw=null;try{raw=localStorage.getItem(STORE)}catch(e){}if(raw===seen)return;seen=raw;const rec=(await DB.all('prog',LESSON))[0],f=rec?{...rec.f}:{},now=rec?Date.now():1,F=flat(JSON.parse(raw||'{}'));let ch=!rec;
 for(const k in F)if(!f[k]||!same(f[k][0],F[k])){f[k]=[F[k],now];ch=true}if(ch)await DB.put('prog',[{l:LESSON,store:STORE,f}])}
stamp();setInterval(()=>{if(!document.hidden){stamp();mark()}},4000);addEventListener('pagehide',()=>stamp());
const pickP=(k,a,b)=>!a?b:!b?a:/^max\//.test(k)?(b[0]>a[0]?b:a):b[1]>a[1]||b[1]===a[1]&&JSON.stringify(b[0]??0)>JSON.stringify(a[0]??0)?b:a;
function applyP(store,f){let d={};try{d=JSON.parse(localStorage.getItem(store))||{}}catch(e){}const mine=store===STORE;if(mine)d=Store.d;
 for(const k in f){const i=k.indexOf('/');if(k==='ex'&&d.ex&&!d.ex.over)continue;// never touch an exam that is running
  if(i<0)d[k]=f[k][0];else{const o=k.slice(0,i);(d[o]&&typeof d[o]==='object'?d[o]:d[o]={})[k.slice(i+1)]=f[k][0]}}
 try{localStorage.setItem(store,JSON.stringify(d))}catch(e){}}

// ---- merging
const wins=(a,b)=>!b||a.u>b.u||a.u===b.u&&JSON.stringify(a)>JSON.stringify(b);
const num=v=>typeof v==='number'&&isFinite(v),str=(v,n)=>typeof v==='string'&&v.length<=n;
// A backup can come from anywhere, so only well-formed notes get in
const okItem=n=>n&&str(n.id,40)&&str(n.l,40)&&num(n.u)&&n.u<Date.now()+864e5*2&&(n.x===1||str(n.s,200)&&num(n.t)&&num(n.i)&&Number.isInteger(n.c)&&n.c>=0&&n.c<Notes.INK.length
 &&(n.ty==='H'?str(n.b,60)&&num(n.from)&&num(n.to):n.a&&typeof n.a==='object'&&num(n.a.px)&&num(n.a.py)&&(n.ty==='t'?str(n.x1,2000)&&[0,1,2].includes(n.z)&&Array.isArray(n.o)&&n.o.length===2&&n.o.every(num):(n.ty==='p'||n.ty==='h')&&num(n.w)&&Array.isArray(n.p)&&n.p.length>1&&n.p.length%2===0&&n.p.every(num))));
const KEYS=/^[\w-]{1,40}$/,okPath=k=>!/(^|\/)(__proto__|constructor|prototype)(\/|$)/.test(k);
const clean=f=>({l:f.l,items:(Array.isArray(f.items)?f.items:[]).filter(n=>okItem(n)&&n.l===f.l),store:KEYS.test(f.store||'')&&/^c\dc\dv\d+$/.test(f.store)?f.store:null,prog:Object.fromEntries(Object.entries(f.prog||{}).filter(([k,v])=>okPath(k)&&Array.isArray(v)&&v.length===2&&num(v[1])))});
// Takes the other copies of one lesson in, and returns the merged file and whether they lacked anything
async function merge(l,others){const loc=new Map((await DB.all('items',l)).map(n=>[n.id,n])),rec=(await DB.all('prog',l))[0]||{l,f:{}},add=new Map,all=new Map(loc),f={...rec.f};let store=rec.store,got=0,pch=false;const mine=JSON.stringify(f);
 for(const o of others){for(const n of o.items)if(wins(n,all.get(n.id))){const w=loc.get(n.id);if(!n.x||w&&!w.x)got++;all.set(n.id,n);add.set(n.id,n)}store=store||o.store;for(const k in o.prog){const p=pickP(k,f[k],o.prog[k]);if(p!==f[k]){f[k]=p;pch=true}}}
 if(add.size)await DB.put('items',[...add.values()]);if(pch&&store){await DB.put('prog',[{l,store,f}]);applyP(store,f);if(store===STORE)seen=localStorage.getItem(STORE)}
 const file={v:1,l,store,items:[...all.values()],prog:f};
 const ids=others.length===1?new Map(others[0].items.map(n=>[n.id,n])):null,need=!ids||[...all.values()].some(n=>!same(n,ids.get(n.id)))||Object.keys(f).some(k=>!same(f[k],others[0].prog[k]));
 return {file,need,got,moved:pch&&JSON.stringify(f)!==mine}}
async function lessons(){const s=new Set([LESSON]);(await DB.all('items')).forEach(n=>s.add(n.l));(await DB.all('prog')).forEach(p=>s.add(p.l));return s}
// Show what arrived without moving the person to another screen
async function shown(){await Notes.load();if(App.r==='start')App.start();else if(App.r==='home')App.home()}

// ---- backup file
async function save(){await stamp();const out={app:'hsc-chemistry-notes',v:1,saved:new Date().toISOString(),lessons:[]};for(const l of await lessons())out.lessons.push((await merge(l,[])).file);
 const u=URL.createObjectURL(new Blob([JSON.stringify(out)],{type:'application/json'})),a=el(`<a download="hsc-chemistry-notes-${new Date().toLocaleDateString('en-CA')}.json"></a>`,document.body);a.href=u;a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);say('Backup file saved to your downloads.')}
async function open(file){try{const d=JSON.parse(await file.text());if(d.app!=='hsc-chemistry-notes'||!Array.isArray(d.lessons))throw 0;await stamp();me.set({md:{}});let n=0,pr=false;for(const f of d.lessons)if(f&&KEYS.test(f.l||'')){const m=await merge(f.l,[clean(f)]);n+=m.got;pr=pr||m.moved}await shown();Notes.refresh();say(n||pr?`Backup opened. Added ${[n&&`${n} ${n>1?'notes':'note'}`,pr&&'your progress'].filter(Boolean).join(' and ')}.`:'Backup opened. This device was already up to date.')}catch(e){say('That is not a notes backup file.')}}

// ---- Google. The access token lasts about an hour, so Google may show a quick window again later.
// It is kept for this browser tab, so moving to another lesson does not ask again.
let tok=(()=>{try{const t=JSON.parse(sessionStorage.getItem('hscnotes-tok'));return t&&t.end>Date.now()+6e4?t:null}catch(e){return null}})();
const setTok=t=>{tok=t;try{t?sessionStorage.setItem('hscnotes-tok',JSON.stringify(t)):sessionStorage.removeItem('hscnotes-tok')}catch(e){}},fresh=()=>!!tok&&tok.end>Date.now()+6e4;
let client=null,busy=false,wait=null,msg='';
const gis=()=>wait||(wait=new Promise((ok,no)=>{if(window.google&&google.accounts&&google.accounts.oauth2)return ok();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=()=>ok();s.onerror=()=>{wait=null;s.remove();no()};document.head.append(s)}));
const inApp=/FBAN|FBAV|FB_IAB|Instagram|Messenger|Line\/|; wv\)/.test(navigator.userAgent);
class Expired extends Error{}
async function api(u,o={}){let r;try{r=await fetch(u,{...o,headers:{Authorization:'Bearer '+tok.t,...o.headers}})}catch(e){throw Error('No internet connection. Your notes are still safe on this device.')}
 if(r.status===401){setTok(null);throw new Expired}if(!r.ok){let w='';try{w=(await r.json()).error.errors[0].reason}catch(e){}throw Error(w==='storageQuotaExceeded'?'Your Google Drive is full, so nothing could be saved there.':w==='accessNotConfigured'?'The Google Drive API is not turned on for this site yet.':`Google Drive did not answer properly (${r.status}). Try again in a minute.`)}return r}
const drive={
 async list(){let L=[],p='';do{const r=await(await api(API+'files?spaces=appDataFolder&pageSize=100&fields=nextPageToken,files(id,name,md5Checksum)'+(p&&'&pageToken='+encodeURIComponent(p)))).json();L.push(...r.files);p=r.nextPageToken}while(p);return L},
 async read(id){return(await api(API+`files/${id}?alt=media`)).json()},
 async write(id,l,body){const f='fields=id,md5Checksum';if(id)return(await api(`${UP}/${id}?uploadType=media&${f}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body})).json();
  const b='hscnotes'+Math.random().toString(36).slice(2);return(await api(`${UP}?uploadType=multipart&${f}`,{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body:`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({name:l+'.json',parents:['appDataFolder']})}\r\n--${b}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${b}--`})).json()},
 del(id){return api(API+'files/'+id,{method:'DELETE'})}};
// Lessons that did not change here or in Drive since the last sync are skipped, which keeps auto sync light on data.
async function sync(){await stamp();const t0=Date.now(),last=me.d.last||0,md={...me.d.md},local=new Set;(await DB.all('items')).forEach(n=>n.u>last&&local.add(n.l));(await DB.all('prog')).forEach(p=>Object.values(p.f).some(v=>v[1]>last)&&local.add(p.l));const L=await drive.list(),by={};L.forEach(f=>{const m=f.name.match(/^([\w-]{1,40})\.json$/);if(m)(by[m[1]]=by[m[1]]||[]).push(f)});const all=await lessons();Object.keys(by).forEach(l=>all.add(l));let got=0,moved=false;
 for(const l of all){const F=by[l]||[],others=[];if(F.length===1&&md[l]&&md[l]===F[0].md5Checksum&&!local.has(l))continue;for(const f of F){const d=await drive.read(f.id);others.push(clean({...d,l}))}
  const m=await merge(l,others);got+=m.got;if(l===LESSON&&m.moved)moved=true;let sum=F[0]&&F[0].md5Checksum;if(m.need&&(m.file.items.length||Object.keys(m.file.prog).length))sum=(await drive.write(F[0]&&F[0].id,l,JSON.stringify(m.file))).md5Checksum;md[l]=sum;for(const f of F.slice(1))await drive.del(f.id)}
 me.set({last:t0,md});if(got||moved)await shown();return [got,moved]}
function token(){return new Promise((ok,no)=>{if(fresh())return ok();
 client=google.accounts.oauth2.initTokenClient({client_id:NOTES_CONFIG.clientId,scope:SCOPE,callback:r=>{if(r.error)return no(Error(r.error==='access_denied'?'Google sign-in was cancelled.':'Google sign-in did not work. Try again.'));if(!google.accounts.oauth2.hasGrantedAllScopes(r,SCOPE))return no(Error('Sync needs the Drive permission. Tap Sync now again and allow it.'));setTok({t:r.access_token,end:Date.now()+r.expires_in*1000});ok()},
  error_callback:e=>no(Error(e.type==='popup_failed_to_open'?'Your browser blocked the Google window. Allow pop-ups for this site, then try again.':'The Google window was closed before it finished.'))});
 client.requestAccessToken(me.d.email?{prompt:'',login_hint:me.d.email}:{prompt:'select_account'})})}
// Runs straight from the tap, so the browser allows Google's window
async function now(){if(busy)return;busy=true;const had=tok;msg='Waiting for Google…';paint();try{const p=token();await p;
  if(tok!==had){let w=null;try{w=(await(await api(API+'about?fields=user(emailAddress)')).json()).user.emailAddress}catch(e){if(e instanceof Expired)throw e}
   if(w&&me.d.was&&me.d.was!==w&&!await Notes.ask('Sync with a different account?',[`Notes on this device were last synced with ${me.d.was}.`,`Continuing adds them to ${w} too.`],'Add them')){setTok(null);msg='Nothing was synced.';return}
   if(w!==me.d.was)me.set({md:{},last:0});me.set({email:w||me.d.email||'',on:true,was:w||me.d.was})}
  msg='Syncing…';paint();const [n,moved]=await sync(),w=[n&&`${n} ${n>1?'notes':'note'}`,moved&&'your progress'].filter(Boolean).join(' and ');msg=w?`Done. This device now has ${w} from your other device.`:'Done. Notes and progress are up to date.';mark()}
 catch(e){msg=e instanceof Expired?'Google signed you out. Tap Sync now again.':e.message}finally{busy=false;paint()}}
async function wipe(){if(busy||!await Notes.ask('Delete the Drive copy?',['This deletes your notes, progress and exam scores from Google Drive, for every lesson. It cannot be undone.','What is on this device stays here.','Auto sync turns off here, so the copy is not made again.','Another device uploads its own copy again if it syncs later.'],'Delete Drive copy')||busy)return;busy=true;msg='Deleting…';paint();try{await token();for(const f of await drive.list())await drive.del(f.id);me.set({last:0,md:{},auto:false});msg='The Drive copy is deleted. Auto sync is off.'}catch(e){msg=e instanceof Expired?'Google signed you out. Try again.':e.message}finally{busy=false;paint()}}
// Auto sync. Google only allows its sign-in window after a tap, so this starts once Sync now was pressed and runs while that sign-in lasts.
let tried=0;
const autoOn=()=>me.d.auto!==false;
async function auto(pull){if(busy||!autoOn()||!me.d.on||!canGoogle()||!fresh()||document.hidden||document.body.classList.contains('noting')||Date.now()-tried<(pull?15e3:3e4))return;await stamp();const last=me.d.last||0;
 if(!pull&&!(await DB.all('items')).some(n=>n.u>last)&&!(await DB.all('prog')).some(p=>Object.values(p.f).some(v=>v[1]>last)))return;
 busy=true;tried=Date.now();paint();try{const [n]=await sync();msg='';if(n)say(`${n} ${n>1?'notes':'note'} came in from your other device.`)}catch(e){msg=e instanceof Expired?'Auto sync has stopped. Tap Sync now to start it again.':e.message}finally{busy=false;mark();paint()}}
setInterval(()=>auto(),5000);setInterval(()=>auto(true),12e4);document.addEventListener('visibilitychange',()=>auto(true));setTimeout(()=>auto(true),1500);
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'just now':m<60?`${m} min ago`:new Date(t).toLocaleString([],{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})};
// Where the person got to in this lesson, in words
const where=()=>{const t=TOPICS[Store.d.last-1];if(!t)return null;const n=App.beats(t.id).length,q=Object.values(Store.d.m||{}).filter(v=>v!=null).length,sc=Object.values(Store.d.sc||{});return {t,text:`${t.name}, screen ${Math.min(n,(Store.get('pos',t.id)||0)+1)} of ${n}. ${q} ${q===1?'MCQ':'MCQs'} answered.${sc.length?` Best exam score: ${Math.max(...sc)} out of 25.`:''}`}};
// A dot on the cloud when connected and this device has notes that are not in Drive yet
// Badge at the bottom right: cross = auto sync off, green tick = running, grey tick = on, but waiting for one Sync now. No badge without an account.
const mark=()=>{const c=!!me.d.on&&canGoogle(),a=!c?'':!autoOn()?'off':fresh()?'on':'wait',t={'':'',off:': auto sync is off',on:': auto sync is on',wait:': tap Sync now once to start auto sync'}[a],due=c&&[...Notes.items.values()].some(x=>x.u>(me.d.last||0));Notes.clouds.forEach(b=>{b.classList.toggle('due',due);if(b.dataset.auto!==a){b.dataset.auto=a;b.title='My notes and sync'+t;b.setAttribute('aria-label',b.title)}})};
mark();
let box=null,ready=false;
function fill(b){box=b;msg=busy?msg:'';paint();if(canGoogle()&&!inApp&&!ready)gis().then(()=>{ready=true;paint()},()=>{msg='Could not reach Google. Check your internet, then open this again.';paint()})}
function paint(){mark();if(!box||!box.isConnected)return;const G=canGoogle(),c=me.d.on,W=where(),n=[...Notes.items.values()].filter(x=>x.u>(me.d.last||0)).length;
 box.innerHTML=`${G?`<div class="cd"><h3>Google Drive sync</h3>${inApp?'<p>Google sign-in does not work inside this app. Open the page in Chrome or Safari to sync.</p>':`<p class="ac"></p>${c?`<label class="au"><input type="checkbox" ${autoOn()?'checked':''}><span>Auto sync</span></label><p>${!autoOn()?'Off. Notes sync only when you tap Sync now.':fresh()?'Running. It syncs by itself while a lesson is open.':'Tap Sync now once to start it.'}</p>`:''}<div class="row"><button type="button" class="btn go" ${busy||!ready?'disabled':''}>${c?'Sync now':'Connect Google'}</button>${c?`<button type="button" class="ntl off" ${busy?'disabled':''}>Disconnect</button><button type="button" class="ntl wp" ${busy||!ready?'disabled':''}>Delete Drive copy</button>`:''}</div>`}<p class="ms" role="status"></p></div>`:''}
 <div class="cd"><h3>Backup file</h3><p>${G?'No Google account? Move':'Notes stay in this browser on this device. To move'} your notes and progress with a file${G?'.':', save a backup here and open it on the other device.'}</p><div class="row"><button type="button" class="btn ton sv">Save backup</button><button type="button" class="btn ton op">Open backup</button><input type="file" accept=".json,application/json" hidden></div></div>${W?`<div class="cd pr"><div><h3>Your progress</h3><p>${W.text}</p></div><button type="button" class="ntl ct">Continue</button></div>`:''}`;
 if(W)$('.ct',box).onclick=()=>{Notes.close();App.open(W.t.id)};
 if(G&&!inApp){$('.ac',box).textContent=c?`${me.d.email||'Connected'}. ${me.d.last?`Last synced ${ago(me.d.last)}.`:'Not synced yet.'}${n&&me.d.last?` ${n} new ${n>1?'changes':'change'} here.`:''}`:'Keep the same notes and progress on your phone and laptop. They go to a hidden folder in your own Drive that only this site can open.';$('.go',box).onclick=now;if(c){$('.au input',box).onchange=e=>{me.set({auto:e.target.checked});tried=0;msg='';paint();auto(true)};$('.off',box).onclick=async()=>{if(!await Notes.ask('Disconnect Google?',['Your notes and progress stop syncing on this device.',`${n?`${n} ${n>1?'changes are':'change is'} not in Drive yet. Sync first to keep ${n>1?'them':'it'} safe.`:'New notes will be saved only in this browser.'}`,'Everything already on this device and in your Drive stays.'],'Disconnect')||busy)return;setTok(null);me.set({on:false,email:'',last:0,md:{}});msg='Disconnected on this device. Your notes stay here.';paint()};$('.wp',box).onclick=wipe}}
 if(G)$('.ms',box).textContent=msg;const f=$('input[type=file]',box);$('.sv',box).onclick=save;$('.op',box).onclick=()=>f.click();f.onchange=()=>f.files[0]&&open(f.files[0])}
return {fill,nudge(){if(me.d.on&&!fresh()&&!me.d.nudged){me.set({nudged:1});say('Saved here. Tap the cloud to sync.')}},_:{stamp,merge,clean,lessons}};
})();
