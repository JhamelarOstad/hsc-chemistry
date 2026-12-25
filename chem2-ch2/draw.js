/* Structure drawing.
   Chains:  "CH3-CH(^OH)(vCH3)-CH=CH2"   ^ = group above, v = group below, ^=O = double bond, - = # are the bonds of the main chain
   Rings:   {n:6, ar:1, db:[0,2,4], at:{0:'O'}, s:{0:'CH3',3:'NO2'}, q:{1:'−'}, in:'+'}   corner 0 is at the top (at the bottom with dn:1)
   Alkenes: {alk:['CH3','H','CH3','H']}  top left, bottom left, top right, bottom right
   Cations: {cat:['CH3','CH3','H'], c:'C⁺'}
   Text:    {tx:'+'} */
const SUBS='₀₁₂₃₄₅₆₇₈₉',sb=s=>String(s).replace(/([A-Za-z)\]])(\d+)/g,(_,a,d)=>a+[...d].map(x=>SUBS[x]).join(''));
const Mol=(()=>{
 const Z=22,GO='#F9D27A',IN='#F3EEFF',LK='#B794FF';
 const w=(s,z=Z)=>[...sb(s)].reduce((a,c)=>a+(/[₀-₉⁺⁻]/.test(c)?.38:/[A-Z]/.test(c)?.69:/[−+]/.test(c)?.6:.53),0)*z;
 const col=s=>/^(CH|C$|H|C₂H|C\d|R)/.test(sb(s))&&!/O|N|Cl|Br|Mg|X/.test(s)?IN:GO;
 const t=(x,y,s,c,z=Z,a='middle')=>`<text x="${x.toFixed(1)}" y="${(y+z*.35).toFixed(1)}" font-size="${z}" font-weight="620" fill="${c||col(s)}" text-anchor="${a}">${sb(s)}</text>`;
 const l=(x,y,X,Y,k=1,c='#CDBEEA')=>{const d=Math.hypot(X-x,Y-y)||1,a=-(Y-y)/d*3.6,b=(X-x)/d*3.6,o=k===2?[-1,1]:k===3?[-1.7,0,1.7]:[0];return o.map(q=>`<path d="M${(x+a*q).toFixed(1)} ${(y+b*q).toFixed(1)}L${(X+a*q).toFixed(1)} ${(Y+b*q).toFixed(1)}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`).join('')};
 // The point of a label that a bond meets: its first carbon (or first letter); its last carbon for labels such as H3C
 function chain(s,num){const P=[],B=[];let cur='',i=0,d=0,subs=[],buf='';const push=()=>{P.push([cur,subs]);cur='';subs=[]};
  for(const c of s){if(d){if(c==='('){d++;buf+=c}else if(c===')'){if(--d)buf+=c;else{if(buf[0]==='^'||buf[0]==='v')subs.push(buf);else cur+='('+buf+')';buf=''}}else buf+=c}else if(c==='('){d=1;buf=''}else if('-=#'.includes(c)){push();B.push({'-':1,'=':2,'#':3}[c])}else cur+=c}push();
  const gap=22,up=P.some(p=>p[1].some(x=>x[0]==='^')),dn=P.some(p=>p[1].some(x=>x[0]==='v')),y=(up?Z*2.5:Z*.8)+(num&&!up?18:0);let x=4,o='',mx=0;
  P.forEach(([lb,S],j)=>{const W=w(lb),cx=x+W/2,ci=sb(lb).indexOf('C'),ax=ci>=0&&j<P.length-1||ci>=0?x+w(sb(lb).slice(0,ci))+Z*.34:cx;
   S.forEach(q=>{const u=q[0]==='^',k=q[1]==='='?2:1,L=q.slice(k===2?2:1);if(L==='¨'){o+=`<circle cx="${ax-7}" cy="${y-20}" r="3.6" fill="${GO}"/><circle cx="${ax+7}" cy="${y-20}" r="3.6" fill="${GO}"/>`;return}const Y=y+(u?-1:1)*Z*1.95,lw=w(L),fx=ax-(L[0]==='C'||L.length>1?Z*.36:lw/2);o+=l(ax,y+(u?-1:1)*Z*.62,ax,Y+(u?1:-1)*Z*.6,k)+t(L.length>1?fx:ax,Y,L,0,Z,L.length>1?'start':'middle');mx=Math.max(mx,ax+lw)});
   o+=t(cx,y,lb);if(num&&num[j])o+=t(cx+(S.some(q=>q[0]==='v')?-Z*.75:0),y+Z*1.12,num[j],LK,15);x+=W;if(j<P.length-1){o+=l(x+3,y,x+gap-3,y,B[j]);x+=gap}});
  return{w:Math.max(x+4,mx+2),h:y+(dn?Z*2.5:Z*.8)+(num&&!dn?16:0),o}}
 function ring(p){const n=p.n||6,r=p.r||44,S=p.s||{},A=p.at||{},V=[...Array(n)].map((_,i)=>{const a=-Math.PI/2+(p.dn?Math.PI:0)+(p.rot||0)+i*Math.PI*2/n;return[Math.cos(a),Math.sin(a)]});let o='',box=[-r,-r,r,r];const ext=(x,y,a,b)=>{box=[Math.min(box[0],x),Math.min(box[1],y),Math.max(box[2],a),Math.max(box[3],b)]};
  const at=(i,k)=>[V[i][0]*k,V[i][1]*k];
  for(let i=0;i<n;i++){const j=(i+1)%n;let a=at(i,r),b=at(j,r);const cut=(p1,p2)=>{const d=Math.hypot(p2[0]-p1[0],p2[1]-p1[1]);return[p1[0]+(p2[0]-p1[0])*13/d,p1[1]+(p2[1]-p1[1])*13/d]};const a0=a,b0=b;if(A[i])a=cut(a0,b0);if(A[j])b=cut(b0,a0);o+=l(...a,...b);
   if((p.db||[]).includes(i)){const f=.76,mx=(a0[0]+b0[0])/2,my=(a0[1]+b0[1])/2,q=u=>[mx*f+(u[0]-mx)*.66,my*f+(u[1]-my)*.66];o+=l(...q(a0),...q(b0))}}
  if(p.ar)o+=`<circle r="${r*.56}" fill="none" stroke="#CDBEEA" stroke-width="2.4"/>`;
  if(p.sig)o+=`<path d="M${-r*.47} ${-r*.22}A${r*.54} ${r*.54} 0 1 0 ${r*.47} ${-r*.22}" fill="none" stroke="${GO}" stroke-width="2.6" stroke-dasharray="6 5"/>`+t(0,2,'+',GO,24)+l(0,-r,-20,-r-24)+l(0,-r,20,-r-24)+t(-26,-r-36,p.sig[0],0,20)+t(20,-r-36,p.sig[1],0,20,'start');if(p.sig)ext(-40,-r-50,20+w(p.sig[1]),0);
  if(p.in)o+=t(0,0,p.in,GO,24);
  for(const i in A){const[x,y]=at(i,r);const L=[].concat(A[i]);o+=t(x,y,L[0],GO);if(L[1]){o+=l(x,y+(V[i][1]>0?13:-13),x,y+(V[i][1]>0?24:-24))+t(x,y+(V[i][1]>0?36:-36),L[1]);ext(x-10,y-(V[i][1]>0?0:46),x+10,y+(V[i][1]>0?46:0))}ext(x-12,y-14,x+12,y+14)}
  for(const i in S){const[x,y]=at(i,r+3),[X,Y]=at(i,r+22),D=S[i][0]==='=',s=D?S[i].slice(1):S[i],W=w(s),c=V[i][0];const a=Math.abs(c)<.3?'mid':c>0?'start':'end';o+=l(x,y,X,Y,D?2:1);const lx=a==='mid'?X-(sb(s).length>1?Z*.36:Z*.3):a==='start'?X+3:X-3,ly=Y+V[i][1]*12;o+=t(lx,ly,s,0,Z,a==='end'?'end':'start');ext(a==='end'?lx-W:lx,ly-14,a==='end'?lx:lx+W,ly+14)}
  for(const i in p.q||{}){const[x,y]=at(i,r+(S[i]?0:15));o+=S[i]?'':t(x,y,p.q[i],p.q[i]==='+'?'#FF9AA8':'#7FE7FF',24);ext(x-10,y-12,x+10,y+12)}
  for(const i in p.no||{}){const[x,y]=at(i,r+13);o+=t(x,y,p.no[i],LK,15);ext(x-8,y-9,x+8,y+9)}
  const m=5;return{w:box[2]-box[0]+m*2,h:box[3]-box[1]+m*2,o:`<g transform="translate(${m-box[0]} ${m-box[1]})">${o}</g>`,cy:m-box[1]}}
 function alk(p){const[a,b,c,d]=p.alk,L=Math.max(w(a),w(b)),R=Math.max(w(c),w(d)),x=L+34,X=x+58,y=58,H=p.hi||[];const g=(i,xx,yy,s,an)=>t(xx,yy,s,H.includes(i)?'#F0ABFC':0,Z,an);return{w:X+34+R+6,h:118,o:l(x-9,y-9,L+8,24)+l(x-9,y+9,L+8,92)+l(X+9,y-9,X+26,24)+l(X+9,y+9,X+26,92)+l(x+11,y,X-11,y,2)+t(x,y,'C')+t(X,y,'C')+g(0,L+5,15,a,'end')+g(1,L+5,103,b,'end')+g(2,X+29,15,c,'start')+g(3,X+29,103,d,'start')+(p.ax?`<path d="M0 ${y}H${x-16}M${X+16} ${y}H${X+34+R}" stroke="#F9D27A" stroke-width="1.8" stroke-dasharray="5 6"/>`:'')}}
 function cat(p){const[a,b,c]=p.cat,W=Math.max(w(b),30),x=W+44,y=92;const ar=(x,y,X,Y)=>{const q=Math.atan2(Y-y,X-x);return `<path d="M${x} ${y}L${X} ${Y}M${X-9*Math.cos(q-.5)} ${Y-9*Math.sin(q-.5)}L${X} ${Y}L${X-9*Math.cos(q+.5)} ${Y-9*Math.sin(q+.5)}" fill="none" stroke="#8EE6B0" stroke-width="3" stroke-linecap="round"/>`},k=(s,...q)=>s==='H'||p.pl?l(...q):ar(...q);return{w:x+44+Math.max(w(c),30)+4,h:112,o:k(a,x,28,x,y-19)+k(b,W+6,y,x-17,y)+k(c,x+40,y,x+19,y)+t(x-(a.length>1?Z*.36:0),14,a,0,Z,a.length>1?'start':'middle')+t(W+2,y,b,0,Z,'end')+t(x+44,y,c,0,Z,'start')+t(x+2,y,p.c||'C⁺','#F9D27A',26)}}
 const get=p=>typeof p==='string'?chain(p):p.ch?chain(p.ch,p.num):p.alk?alk(p):p.cat?cat(p):p.tx?{w:w(p.tx,p.z||24)+10,h:30,o:t((w(p.tx,p.z||24)+10)/2,15,p.tx,p.c||IN,p.z||24)}:ring(p);
 return{get,w,t,l,svg:(s,c='')=>{const m=get(s[0]==='{'?JSON.parse(s):s);return `<svg class="${c}" viewBox="0 0 ${m.w} ${m.h}" style="max-width:${m.w/16}em" aria-hidden="true" font-family="'Roboto Flex',Roboto,sans-serif">${m.o}</svg>`}}})();
// «CH3-CHO» in the text is a formula. <name|formula> puts a name under it, ∆ is heat.
const CEX=s=>s.replace(/\\?%/g,'\\%').replace(/\((alc|conc|dil)\.\)/g,'({$1.})').replace(/<([^|<>]+)\|([^<>]+)>/g,(_,a,b)=>`\\underset{\\text{${a}}}{${b}}`).replace(/(\d[\d–.]*) °C/g,'\\text{$1 °C}').replace(/\b(conc|dil|anhyd|alc|liq)\. /g,'{$1. }').replace(/\b(dry ether|dry|dark|light|excess|fuming|dilute|distil|slow|fast|hot|or|soda lime|rearrange)\b(?=[ \]])( ?)/g,(_,a,b)=>`{${a}${b?' ':''}}`).replace(/∆/g,'\\Delta ');
const CEW=(o,k)=>{if(typeof o==='string')return o.replace(/«([^»]+)»/g,(_,x)=>k==='e'?`\\ce{${CEX(x)}}`:`$\\ce{${CEX(x)}}$`);if(Array.isArray(o))return o.map(x=>CEW(x,k));if(o&&typeof o==='object'){for(const i in o)if(!['f','g','pic'].includes(i))o[i]=CEW(o[i],i==='m'?'e':i)}return o};
[TOPICS,AQ,BQ,CQ,MCQS].forEach(x=>CEW(x));
