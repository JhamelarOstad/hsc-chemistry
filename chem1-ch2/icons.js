// Small pictures for the cards. Ico('name') or Ico('fl:#eye:#glass') gives an SVG string.
const Ico=(()=>{
 const P='#F0ABFC',N='#7C5CD6',G='#F9D27A',L='#8E78BF',I='#F3EEFF',D='#5B4A85',R='#FF9AA8';
 const S=(w,h,b)=>`<svg class="ico" viewBox="0 0 ${w} ${h}" aria-hidden="true" font-family="'Roboto Flex',Roboto,sans-serif" font-weight="650" text-anchor="middle">${b}</svg>`;
 const UP='⁰¹²³⁴⁵⁶⁷⁸⁹',T=(x,y,s,c=I,z=13,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" text-anchor="${a}">${s.replace(/^[⁰¹²³⁴-⁹ᵐ]+/,m=>`<tspan dy="${-z*.32}" font-size="${z*.68}">${[...m].map(d=>d==='ᵐ'?'m':UP.indexOf(d)).join('')}</tspan><tspan dy="${z*.32}"></tspan>`).replace(/(<tspan dy="[\d.]+")><\/tspan>(.+)$/,'$1>$2</tspan>')}</text>`;
 const C=(x,y,r,f,s='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s}/>`;
 const ring=(x,y,r,s=L,w=1.8,d='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${s}" stroke-width="${w}" ${d&&`stroke-dasharray="${d}"`}/>`;
 const ln=(d,c=I,w=2.4,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
 const ball=(x,y,r,k)=>C(x,y,r,k==='p'?P:N)+T(x,y+r*.38,k==='p'?'+':'n',k==='p'?'#2B0A36':'#fff',r*1.15);
 const el=(x,y,r=7)=>C(x,y,r,'#22D3EE')+`<rect x="${x-r*.5}" y="${y-1.1}" width="${r}" height="2.2" rx="1" fill="#04212B"/>`;
 // Bars: one row per species, pieces [count, colour, label, highlighted]
 const bars=(rows,u,o='')=>{const h=24,g=9,x0=52;return S(230,rows.length*(h+g)+2,rows.map(([n,ps],i)=>{let x=x0;const y=i*(h+g)+3;return T(44,y+17,n,I,15,'end')+ps.map(([c,f,l,on])=>{const w=c*u,b=`<rect x="${x+1}" y="${y}" width="${w-2}" height="${h}" rx="6" fill="${f}" opacity="${on?1:.42}" ${on?`stroke="${G}" stroke-width="2.6"`:''}/>`+(l?T(x+w/2,y+17,l,f===P?'#2B0A36':'#fff',13):'');x+=w;return b}).join('')}).join('')+o)};
 const flame=(x,c,l)=>c==='none'?`<path d="M${x-15} 74C${x-24} 52 ${x-4} 42 ${x} 14C${x+5} 42 ${x+24} 52 ${x+15} 74Z" fill="none" stroke="${L}" stroke-width="2" stroke-dasharray="4 4"/>${T(x,92,l,'#B9ABD6',12)}`
  :`<path d="M${x-19} 76C${x-31} 50 ${x-5} 38 ${x} 6C${x+6} 38 ${x+31} 50 ${x+19} 76Z" fill="${c}"/><path d="M${x-9} 76C${x-14} 62 ${x-2} 56 ${x} 42C${x+3} 56 ${x+14} 62 ${x+9} 76Z" fill="#fff" opacity=".55"/>${T(x,92,l,'#B9ABD6',12)}`;
 const sine=(x,y,w,a,n)=>{let p='';for(let i=0;i<=60;i++)p+=(i?'L':'M')+(x+w*i/60).toFixed(1)+' '+(y-a*Math.sin(i/60*n*2*Math.PI)).toFixed(1);return p};
 const O={
  temp:()=>S(220,92,ring(56,46,30,P,2.4,'5 6')+C(56,46,19,P,'opacity=".85"')+T(56,52,'e⁺','#2B0A36',17)+ln('M100 46H136M128 38l9 8l-9 8',G,3)+[[160,26,6],[180,46,5],[162,66,5],[198,28,3.5],[202,62,3.5]].map(([x,y,r])=>C(x,y,r,P,`opacity="${r/8}"`)).join('')),
  alpha:()=>S(220,92,ball(96,33,17,'p')+ball(124,33,17,'n')+ball(96,60,17,'n')+ball(124,60,17,'p')+T(160,26,'2+',G,19)),
  deut:()=>S(220,92,ball(96,46,19,'p')+ball(128,46,19,'n')+T(160,28,'1+',G,19)),
  iso1:()=>bars([['¹H',[[1,P,'1 p',1]]],['²H',[[1,P,'1 p',1],[1,N,'1 n']]],['³H',[[1,P,'1 p',1],[2,N,'2 n']]]],56),
  iso2:()=>bars([['⁴⁰Ar',[[18,P,'18 p'],[22,N,'22 n']]],['⁴⁰Ca',[[20,P,'20 p'],[20,N,'20 n']]]],4.2,`<rect x="50.500" y="1" width="171" height="61" rx="9" fill="none" stroke="${G}" stroke-width="2.6"/>${T(136,80,'both 40',G,14)}`).replace(/viewBox="0 0 230 \d+"/,'viewBox="0 0 230 86"'),
  iso3:()=>bars([['¹⁴N',[[7,N,'7 n',1],[7,P,'7 p']]],['¹³C',[[7,N,'7 n',1],[6,P,'6 p']]]],12),
  iso4:()=>bars([['¹¹B',[[5,P,'5 p'],[5,N,'5 n'],[1.6,G,'+1',1]]],['¹⁹F',[[9,P,'9 p'],[9,N,'9 n'],[1.6,G,'+1',1]]]],8.6).replace(/(fill=")#fff("[^>]*>\+1)/g,'$1#2B1B00$2'),
  iso5:()=>bars([['Na⁺',[[10,'#22A6C4','10 e⁻',1]]],['Ne',[[10,'#22A6C4','10 e⁻',1]]],['F⁻',[[10,'#22A6C4','10 e⁻',1]]]],15),
  iso6:()=>S(230,100,[['CO₂',22],['N₂O',72]].map(([n,y])=>T(44,y+7,n,I,17,'end')+`<rect x="58" y="${y-18}" width="166" height="36" rx="10" fill="#33264F" stroke="${G}" stroke-width="2.4"/>`+T(141,y+5,'3 atoms · 22 e⁻ · 4 bonds',I,12.5)).join('')),
  iso7:()=>S(230,100,ln(sine(166,30,52,6,3),G,2.8)+ln('M213 24l7 6l-7 6',G,2.8)+C(60,42,26,N)+T(60,48,'⁹⁹Tc','#fff',16)+C(136,42,26,P)+T(136,48,'⁹⁹ᵐTc','#2B0A36',14)+T(60,88,'stays quiet','#B9ABD6',12)+T(146,88,'gives out γ',G,12)),
  solar:()=>S(220,96,ring(110,48,24)+ring(110,48,42)+C(110,48,12,G)+C(134,48,5,'#7FB2FF')+C(81,18,6.5,'#FF9A6B')),
  atomq:()=>S(220,96,ring(110,48,24)+ring(110,48,42)+C(110,48,12,P)+T(110,53,'+','#2B0A36',16)+el(134,48)+el(81,18)+el(141,77)),
  q:()=>S(220,96,ring(110,48,42,D,1.8,'5 6')+T(110,68,'?',R,58)),
  one:()=>S(220,96,ring(110,48,36)+C(110,48,13,P)+T(110,53,'+','#2B0A36',16)+el(146,48,8)+ln('M176 48l8 9l16-20','#8EE6B0',5)),
  two:()=>S(220,96,ring(110,48,36)+C(110,48,13,P)+T(110,53,'2+','#2B0A36',13)+el(133,20,8)+el(133,76,8)+ln('M133 34V62M127 40l6-7l6 7M127 56l6 7l6-7',R,2.4)+ln('M180 38l18 20M198 38l-18 20',R,5)),
  none:()=>S(220,96,ring(110,48,36,D,1.8,'5 6')+C(110,48,13,P)+T(110,53,'+','#2B0A36',16)+ln('M180 38l18 20M198 38l-18 20',R,5)),
  path:()=>S(220,96,ring(104,48,34)+C(104,48,9,P)+el(128,24,7)+ln('M136 17l24-9M150 5l11 3l-4 10',G,2.6)+T(178,34,'x, v ?',R,17)),
  wav:()=>{let p='';for(let i=0;i<=160;i++){const a=i/160*2*Math.PI,r=33+6*Math.sin(5*a);p+=(i?'L':'M')+(110+r*Math.cos(a)).toFixed(1)+' '+(48+r*Math.sin(a)).toFixed(1)}return S(220,96,C(110,48,9,P)+ln(p+'Z','#22D3EE',3))},
  flat:()=>S(220,96,`<ellipse cx="62" cy="50" rx="40" ry="12" fill="#33264F" stroke="${L}" stroke-width="2"/>`+C(62,50,5,P)+ln('M112 50H132M126 44l7 6l-7 6',G,3)+C(178,48,36,'#4C2A8C')+`<ellipse cx="178" cy="48" rx="36" ry="11" fill="none" stroke="${L}" stroke-width="1.6"/><ellipse cx="178" cy="48" rx="11" ry="36" fill="none" stroke="${L}" stroke-width="1.6"/>`+C(178,48,5,P)),
  fine:()=>S(220,96,`<rect x="22" y="16" width="64" height="64" rx="10" fill="#0B0713"/><rect x="51" y="16" width="6" height="64" fill="#FF4D4D"/>`+ln('M98 48H120M114 42l7 6l-7 6',G,3)+`<rect x="134" y="16" width="64" height="64" rx="10" fill="#0B0713"/>`+[154,161,170,177].map(x=>`<rect x="${x}" y="16" width="2.500" height="64" fill="#FF4D4D"/>`).join('')),
  nir:()=>S(220,96,`<path d="M88 88V70C70 58 74 14 112 14C146 14 150 42 146 50L154 62L145 65V76H128V88Z" fill="#33264F" stroke="${L}" stroke-width="2"/><path d="M90 40C90 24 128 20 132 38C136 54 96 58 90 40Z" fill="${P}" opacity=".85"/>`+ln(sine(30,36,54,5,3),'#FF4D4D',2.8)+ln('M80 31l8 5l-8 5','#FF4D4D',2.8)),
  therm:()=>S(220,96,'<defs><radialGradient id="thg"><stop offset="0" stop-color="#FFF3A0"/><stop offset=".35" stop-color="#FF9A3C"/><stop offset=".7" stop-color="#D8384A"/><stop offset="1" stop-color="#5B3BB5"/></radialGradient></defs>'+`<path d="M110 8C124 8 128 30 120 38C146 42 152 62 154 90H66C68 62 74 42 100 38C92 30 96 8 110 8Z" fill="#5B3BB5"/><circle cx="125" cy="64" r="22" fill="url(#thg)"/>`+T(186,56,'warmer','#FF9A3C',14)+ln('M160 56l-12 5','#FF9A3C',2.4)),
  fir:()=>S(220,96,`<rect x="40" y="52" width="140" height="13" rx="6" fill="#E9B79A"/><rect x="40" y="65" width="140" height="26" rx="8" fill="#A8404C"/>`+[70,110,150].map(x=>`<g transform="translate(${x} 8) rotate(90)">${ln(sine(0,0,66,6,2.5),'#FF9A3C',3)}</g>`+ln(`M${x-6} 68l6 8l6-8`,'#FF9A3C',3)).join('')),
  spin:()=>S(220,96,ln('M110 88V8M101 19l9-12l9 12',G,3.4)+C(110,50,22,P)+T(110,57,'¹H','#2B0A36',18)+ln('M76 62C86 78 134 78 144 62M134 63l11-3l2 11','#22D3EE',2.8)),
  relax:()=>S(220,96,ln('M34 8V86H196',L,2.4)+ln('M36 14C56 66 96 76 190 80','#8EE6B0',3.6)+ln('M36 14C84 30 120 56 190 62',R,3.6)+T(160,48,'tumour',R,14)+T(84,80,'healthy','#8EE6B0',13)),
  scan:()=>S(220,96,`<rect x="66" y="6" width="88" height="84" rx="26" fill="#33264F" stroke="${L}" stroke-width="2"/>`+C(110,48,27,'#0B0713')+C(110,48,14,'#A78BFA')+C(115,44,4.5,G)+`<rect x="36" y="66" width="148" height="9" rx="4.500" fill="${D}"/>`),
  fl:(a,b)=>S(190,96,b?flame(56,a,'eye')+flame(134,b,'blue glass'):flame(95,a,a==='none'?'no colour':'eye'))};
 return k=>{const [n,...a]=k.split(':');return O[n](...a)}})();
