// Coloured-pencil painting helpers, characters and scenes. Everything is drawn in a 390 x 440 space.
const W=390,H=440,K=2;
let R=mul(7);
function mul(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,t)=>{const x=hx(a),y=hx(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const mk=(w,h,k=K)=>{const c=document.createElement('canvas');c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.scale(k,k);return[c,g]};
const el=(x,y,a,b=a)=>{const p=a*.5523,q=b*.5523;return`M${x-a},${y} C${x-a},${y-q} ${x-p},${y-b} ${x},${y-b} C${x+p},${y-b} ${x+a},${y-q} ${x+a},${y} C${x+a},${y+q} ${x+p},${y+b} ${x},${y+b} C${x-p},${y+b} ${x-a},${y+q} ${x-a},${y} Z`};
const bx=(x,y,w,h,r=3)=>`M${x+r},${y} L${x+w-r},${y} Q${x+w},${y} ${x+w},${y+r} L${x+w},${y+h-r} Q${x+w},${y+h} ${x+w-r},${y+h} L${x+r},${y+h} Q${x},${y+h} ${x},${y+h-r} L${x},${y+r} Q${x},${y} ${x+r},${y} Z`;
// fill a shape, then scribble inside it: lo = shadow pencil, hi = light pencil
function P(g,d,c,o={}){
  const p=new Path2D(d),n=d.match(/-?\d+(\.\d+)?/g).map(Number);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(let i=0;i<n.length;i+=2){x0=Math.min(x0,n[i]);x1=Math.max(x1,n[i]);y0=Math.min(y0,n[i+1]);y1=Math.max(y1,n[i+1])}
  const w=x1-x0,h=y1-y0,lo=o.lo||mix(c,'#4b3f86',.38),hi=o.hi||mix(c,'#f6e6d2',.3),an=o.an??-.9;
  g.save();g.fillStyle=c;g.fill(p);g.clip(p);g.lineCap='round';
  const N=Math.min(5200,w*h/(o.den||34)*(o.k??1));
  for(let i=0;i<N;i++){
    const u=R(),v=R(),x=x0+u*w,y=y0+v*h,L=(5+R()*13)*Math.min(1.5,.55+Math.min(w,h)/90),a=an+(R()-.5)*.5;
    const s=(o.side??1)*(u-.5)+(v-.5)*.7; // light comes from the upper left
    g.strokeStyle=R()<.5+s*.75?lo:hi;g.globalAlpha=.08+R()*.2;g.lineWidth=.5+R()*1.2;
    g.beginPath();g.moveTo(x-Math.cos(a)*L/2,y-Math.sin(a)*L/2);g.lineTo(x+Math.cos(a)*L/2,y+Math.sin(a)*L/2);g.stroke();
  }
  g.restore();
  if(o.line!==0){g.save();g.strokeStyle=o.lc||mix(c,'#352b52',.55);g.lineJoin=g.lineCap='round';
    for(let i=0;i<2;i++){g.globalAlpha=.26;g.lineWidth=(o.line||1.1)*(.7+R()*.5);g.translate((R()-.5)*.9,(R()-.5)*.9);g.stroke(p)}g.restore()}
}
function S(g,d,c,w,a=1){g.save();g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(d));g.restore()}
function F(g,d,c,a=1){g.save();g.globalAlpha=a;g.fillStyle=c;g.fill(new Path2D(d));g.restore()}
function sky(g,cs,w=W,h=H){const l=g.createLinearGradient(0,0,0,h);cs.forEach((c,i)=>l.addColorStop(i/(cs.length-1),c));g.fillStyle=l;g.fillRect(0,0,w,h);
  g.save();g.lineCap='round';for(let i=0;i<w*h/60;i++){const x=R()*w,y=R()*h,t=y/h*(cs.length-1),j=Math.min(cs.length-2,t|0),c=mix(cs[j],cs[j+1],t-j);
  g.strokeStyle=mix(c,R()<.5?'#fff1e2':'#2f3868',.22);g.globalAlpha=.08+R()*.16;g.lineWidth=.8+R()*2.4;g.beginPath();g.moveTo(x-14,y+1.5);g.lineTo(x+14,y-1.5);g.stroke()}g.restore()}
const stars=(g,w,h,n=46)=>{for(let i=0;i<n;i++)F(g,el(R()*w,R()*h*.42,.4+R()*.9),'#fff2d8',.3+R()*.6)};
function glow(g,x,y,r,c='#ffb469',a=.6){g.save();g.globalCompositeOperation='screen';const l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,c);l.addColorStop(1,'#000000');g.globalAlpha=a;g.fillStyle=l;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
// ---- light and decoration
const LC=['#ffd76a','#ff7d6b','#7fd8a4','#8fb7ff','#ff9ecb'];
function bokeh(g,y=246,n=34,h=34){for(let i=0;i<n;i++){const x=R()*W,q=y+(R()-.6)*h*2,k=4+R()*8,c=LC[R()*5|0];F(g,el(x,q,k),c,.3);S(g,el(x,q,k),c,.8,.35)}}
function strand(g,x0,y0,x1,y1,sag,n,t=0){const mx=(x0+x1)/2,my=(y0+y1)/2+sag*2;S(g,`M${x0},${y0} Q${mx},${my} ${x1},${y1}`,'#1a1238',1.2,.9);for(let i=1;i<n;i++){const u=i/n,x=(1-u)**2*x0+2*u*(1-u)*mx+u*u*x1,y=(1-u)**2*y0+2*u*(1-u)*my+u*u*y1,c=LC[i%5],tw=.65+.35*Math.sin(t*1.6+i*1.7);F(g,el(x,y+4,8),c,.13*tw);F(g,el(x,y+4,5),c,.22*tw);F(g,el(x,y+4,2.3,3.1),mix(c,'#ffffff',.35),tw)}}
const flake=(g,x,y,k,a)=>{let d='';for(let i=0;i<3;i++){const t=i*Math.PI/3+.3,c=Math.cos(t)*k,s=Math.sin(t)*k;d+=`M${x-c},${y-s} L${x+c},${y+s} `;for(const e of[-1,1])for(const b of[-.6,.6])d+=`M${x+c*e*.55},${y+s*e*.55} L${x+c*e*.55+Math.cos(t+b)*k*.35*e},${y+s*e*.55+Math.sin(t+b)*k*.35*e} `}S(g,d,'#eef5ff',.8,a)};
// scenery
function mount(g,x,w,y,h,c='#5f6c93'){c=mix(c,'#3b3591',.42);
  const l=x-w/2,r=x+w/2,t=y-h,n=7,lp=[],rp=[];
  for(let i=0;i<=n;i++){const u=i/n,j=i&&i<n?(R()-.5)*h*.075:0;lp.push([x+(l-x)*u**1.12,t+h*u**.86+j]);rp.push([x+(r-x)*u**1.08,t+h*u**.9+(i&&i<n?(R()-.5)*h*.075:0)])}
  const mid=[...Array(n+1)].map((_,i)=>[x+(i?((i%2?.05:-.035)+.02*i/n)*w:0),t+h*i/n]),q=p=>p.map(v=>v[0].toFixed(1)+','+v[1].toFixed(1)).join(' L');
  P(g,'M'+q([...lp].reverse())+' L'+q(rp)+' Z',mix(c,'#cdd6f8',.62),{line:0,an:.9});
  P(g,'M'+q(mid)+' L'+q([...rp].reverse())+' Z',mix(c,'#8d99c0',.3),{line:0,an:-1.1});
  for(let i=0;i<9;i++){const u=.22+R()*.7,s=R()<.55?-1:1,px=x+s*w*.5*u*(.15+R()*.7),py=t+h*(u+.04),k=h*(.05+R()*.07);
    P(g,`M${px},${py-k} L${px+k*.7},${py+k*.5} L${px+k*.2},${py+k*.3} L${px-k*.1},${py+k*1.1} L${px-k*.55},${py+k*.2} Z`,s<0?c:mix(c,'#2c3560',.35),{line:0})}
}
function fir(g,x,y,s,c='#2f5f60',snow=1){c=mix(c,'#1f5a5c',.45);
  P(g,bx(x-4*s,y-12*s,8*s,14*s,1),'#6b5470',{line:.6});
  for(const [i,w,t,b] of [[0,34,46,8],[1,27,68,28],[2,19,90,50]]){
    const T=y-t*s,B=y-b*s,q=w*s;
    P(g,`M${x},${T} Q${x-q*.35},${B-9*s} ${x-q},${B} Q${x-q*.6},${B+5*s} ${x-q*.45},${B+1*s} Q${x-q*.1},${B+8*s} ${x+q*.2},${B+2*s} Q${x+q*.6},${B+6*s} ${x+q},${B} Q${x+q*.35},${B-9*s} ${x},${T} Z`,c,{line:.8,den:18});
    if(snow)P(g,`M${x},${T-1} Q${x-q*.3},${B-13*s} ${x-q*.92},${B-1} Q${x-q*.5},${B-7*s} ${x-q*.3},${B-3*s} Q${x-q*.05},${B-15*s} ${x+q*.16},${B-9*s} Q${x+q*.2},${B-18*s} ${x},${T-1} Z`,'#f1f0fb',{line:0,den:14,lo:'#aeb6e0'});
  }
  if(s>.82)for(const[w,b]of[[34,8],[27,28],[19,50]]){const q=w*s,Y=y-b*s;S(g,`M${x-q*.72},${Y-5*s} Q${x},${Y+6*s} ${x+q*.74},${Y-7*s}`,'#eccb86',2.2*s,.75);for(let i=0;i<4;i++){const u=-.6+i*.4,c=LC[R()*5|0],X=x+q*u,V=Y-1*s-(1-Math.abs(u))*2*s+R()*4;F(g,el(X,V,5*s),c,.25);P(g,el(X,V,2.6*s),c,{den:3,line:.6});F(g,el(X-.8*s,V-.9*s,.8*s),'#ffffff',.85)}}
  if(s>.82){F(g,el(x,y-90*s,9*s),'#ffe08a',.3);P(g,star(x,y-90*s,6*s),'#ffd76a',{den:4,line:.7})}
}
function snowman(g,x,y,s){
  P(g,el(x,y-18*s,23*s,20*s),'#f4f3fc',{lo:'#a9b2de',den:16});P(g,el(x,y-48*s,16*s),'#f4f3fc',{lo:'#a9b2de',den:16});
  S(g,`M${x-20*s},${y-26*s} L${x-38*s},${y-40*s} M${x+20*s},${y-26*s} L${x+37*s},${y-44*s}`,'#6b5470',2.2*s);
  P(g,`M${x-15*s},${y-39*s} Q${x},${y-30*s} ${x+15*s},${y-39*s} L${x+15*s},${y-33*s} Q${x},${y-24*s} ${x-15*s},${y-33*s} Z`,'#5b7391',{den:10});
  F(g,el(x-5*s,y-51*s,1.8*s),'#352b52');F(g,el(x+6*s,y-51*s,1.8*s),'#352b52');
  P(g,`M${x},${y-48*s} L${x+15*s},${y-44*s} L${x},${y-43*s} Z`,'#f08a4b',{den:8,line:.5});
  P(g,`M${x-14*s},${y-60*s} Q${x},${y-84*s} ${x+14*s},${y-60*s} Q${x},${y-65*s} ${x-14*s},${y-60*s} Z`,'#9f433d',{den:10});F(g,el(x,y-76*s,4*s),'#fff6ea');
}
const hill=(g,y,a,ph,c,w=W,o={})=>{let d=`M0,${H} L0,${y}`;for(let x=0;x<w;x+=w/6)d+=` Q${x+w/12},${y+Math.sin(ph+x/w*6.283*2)*a-a*.6} ${Math.min(w,x+w/6)},${y}`;P(g,d+` L${w},${H} Z`,c,{an:-.12,line:.7,...o})};
// characters: origin at the feet, about 130 tall, three-quarter view facing right.
// No outlines: fur is built from fine hairs that follow the form, cloth from soft weave and shaded edges.
const INK='#241f33',NS='http://www.w3.org/2000/svg';
const bb=d=>{const n=d.match(/-?\d+(\.\d+)?/g).map(Number),X=n.filter((_,i)=>i%2<1),Y=n.filter((_,i)=>i%2);return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]};
const hollow=(g,p,c,w,al)=>{for(const k of[1,.6,.3]){g.globalAlpha=al;g.lineWidth=w*k;g.strokeStyle=c;g.stroke(p)}};
function fur(g,d,c,o={}){const p=new Path2D(d),[x0,y0,x1,y1]=bb(d),w=x1-x0,h=y1-y0,mx=(x0+x1)/2,my=(y0+y1)/2,lo=o.lo||mix(c,'#2a2140',.5),hi=o.hi||mix(c,'#ffe9cf',.5),len=o.len||4.5;
  const flow=o.flow||((x,y)=>Math.atan2((y-my)/h+.55,(x-mx)/w*1.1));
  g.save();g.lineCap='round';g.fillStyle=mix(c,lo,.18);g.fill(p);g.save();g.clip(p);
  const N=w*h/(o.den||1.5);for(let i=0;i<N;i++){const x=x0+R()*w,y=y0+R()*h,an=flow(x,y)+(R()-.5)*.5,l=len*(.6+R()*.8),s=((mx-x)/w*.9+(my-y)/h*1.15)+(R()-.5)*.55; // lit from upper left
    g.strokeStyle=s>0?mix(c,hi,Math.min(1,s*1.25)):mix(c,lo,Math.min(1,-s*1.3));g.globalAlpha=.38+R()*.3;g.lineWidth=.35+R()*.5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(an)*l*.6,y+Math.sin(an)*l*.6-.4,x+Math.cos(an+.15)*l,y+Math.sin(an+.15)*l);g.stroke()}
  hollow(g,p,lo,o.edge??5,.07);g.restore();
  if(o.fuzz!==0){const e=document.createElementNS(NS,'path');e.setAttribute('d',d);const L=e.getTotalLength();for(let s=0;s<L;s+=.8){const q=e.getPointAtLength(s),an=flow(q.x,q.y)+(R()-.5)*.7,l=(o.fuzz||2.6)*(.4+R()*.8),t=((mx-q.x)/w+(my-q.y)/h);g.strokeStyle=t>0?mix(c,hi,Math.min(1,t*1.1)):mix(c,lo,Math.min(.8,-t));g.globalAlpha=.7;g.lineWidth=.35+R()*.35;g.beginPath();g.moveTo(q.x-Math.cos(an),q.y-Math.sin(an));g.lineTo(q.x+Math.cos(an)*l,q.y+Math.sin(an)*l);g.stroke()}}
  g.restore()}
function wool(g,d,c,o={}){const p=new Path2D(d),[x0,y0,x1,y1]=bb(d),w=x1-x0,h=y1-y0,lo=mix(c,'#1c1730',.55),hi=mix(c,'#f6dfc2',.32);g.save();g.fillStyle=c;g.fill(p);g.clip(p);g.lineCap='round';
  const N=w*h/2.2;for(let i=0;i<N;i++){const u=R(),v=R(),x=x0+u*w,y=y0+v*h,s=(.42-u)*1.3+(.4-v)*.35+(R()-.5)*.6,an=(R()<.5?.75:-.75)+(o.an||0);g.strokeStyle=s>0?hi:lo;g.globalAlpha=Math.min(.42,.1+Math.abs(s)*.42);g.lineWidth=.4+R()*.5;const l=1.4+R()*1.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(an)*l,y+Math.sin(an)*l);g.stroke()}
  hollow(g,p,lo,o.edge??9,.09);g.restore()}
const fold=(g,d,c,w=2.4)=>{S(g,d,mix(c,'#1c1730',.6),w,.16);S(g,d,mix(c,'#1c1730',.6),w*.4,.4)};
const eye=(g,x,y,rx,ry,b)=>{if(b){S(g,`M${x-rx-.6},${y} Q${x},${y+1.8} ${x+rx+.6},${y}`,INK,1.1);return}F(g,el(x,y,rx+1,ry+.9),INK,.18);F(g,el(x,y,rx,ry),INK);F(g,el(x-rx*.35,y-ry*.4,rx*.34),'#fffaf0',.95);F(g,el(x+rx*.3,y+ry*.45,rx*.3,ry*.2),'#b98a68',.6)};
const blur=(g,x,y,rx,ry,c,al)=>{for(let i=5;i;i--)F(g,el(x,y,rx*i/5,ry*i/5),c,al)};
function boots(g,c='#3a2c2c'){for(const x of[-15,4]){const d=`M${x},-13 L${x+11},-13 L${x+12},-5 Q${x+20},-4 ${x+20},1 L${x},1 Z`;wool(g,d,c,{edge:4});S(g,`M${x+1},.6 L${x+19},.6`,'#1c1622',1.3,.7)}}
// one coat pattern, cut differently for each wearer
function coat(g,c,o={}){const k=o.k||1,X=v=>+(v*k).toFixed(1);boots(g,o.boot);
  wool(g,`M${X(-15)},-88 C${X(-24)},-80 ${X(-29)},-52 ${X(-31)},-10 Q${X(-2)},-3 ${X(29)},-10 C${X(29)},-44 ${X(25)},-76 ${X(16)},-88 Z`,c);
  fold(g,`M${X(8)},-80 C${X(10)},-56 ${X(11)},-30 ${X(12)},-7`,c,3);fold(g,`M${X(-19)},-34 C${X(-20)},-24 ${X(-21)},-16 ${X(-20)},-9`,c);fold(g,`M${X(21)},-50 C${X(22)},-34 ${X(23)},-20 ${X(22)},-9`,c);
  if(o.belt)S(g,`M${X(-26)},-47 Q0,-41 ${X(27)},-48`,mix(c,'#1c1730',.5),3.6,.75);
  for(const y of[-66,-52,-38])for(const q of o.brass?[3,14]:[o.toggle?6:5]){F(g,el(X(q),y,1.9),'#1c1730',.3);F(g,el(X(q)-.3,y-.4,1.7),o.brass?'#cfa45c':o.toggle?'#7a5236':'#3a2f33');F(g,el(X(q)-.8,y-.9,.6),'#fff0d0',.6)}
  wool(g,`M${X(-14)},-82 C${X(-28)},-72 ${X(-29)},-48 ${X(-23)},-34 C${X(-18)},-29 ${X(-9)},-31 ${X(-8)},-37 C${X(-13)},-50 ${X(-8)},-68 ${X(-4)},-80 Z`,mix(c,'#fff0dc',.06),{edge:7});fold(g,`M${X(-24)},-34 Q${X(-14)},-27 ${X(-5)},-32`,c,2);
  if(!o.nocollar)wool(g,`M${X(-17)},-91 C${X(-22)},-84 ${X(-14)},-74 ${X(2)},-70 L${X(8)},-79 L${X(16)},-73 C${X(23)},-80 ${X(20)},-90 ${X(15)},-92 Z`,mix(c,'#1c1730',.2),{edge:6})}
function scarf(g,c,k=1,y=0,tail=1){g.save();g.translate(0,y);g.scale(k,1);if(tail){wool(g,'M-9,-80 C-6,-68 -7,-56 -10,-45 L1,-43 C3,-55 5,-66 4,-78 Z',c,{edge:5});for(let i=0;i<6;i++)S(g,`M${-9+i*1.9},-44 l${(R()-.5)*1.5},4`,mix(c,'#1c1730',.15),.9)}
  wool(g,'M-18,-92 Q0,-83 18,-93 Q23,-86 18,-79 Q0,-70 -17,-78 Q-23,-85 -18,-92 Z',c,{edge:6});fold(g,'M-17,-86 Q0,-77 18,-87',c,2);fold(g,'M-14,-81 Q2,-73 15,-82',c,1.4);g.restore()}
const CH={
  hare(g,b){fur(g,el(-28,-22,6,5.5),'#efe9e2',{lo:'#9a93a6',fuzz:3});coat(g,'#a98258',{toggle:1});
    const c='#e4dcd3',q={lo:'#8d8398',hi:'#fffaf2'};fur(g,'M2,-114 C2,-134 9,-152 18,-157 C21,-146 16,-127 9,-112 Z',mix(c,'#8d8398',.25),{...q,flow:()=>-1.2,fuzz:1.6});fur(g,'M13,-150 Q17,-157 18,-157 Q20,-151 18.5,-144 Z','#4a4150',{flow:()=>-1.2,fuzz:1.4});
    fur(g,'M-11,-110 C-24,-132 -24,-157 -15,-165 C-6,-156 -2,-132 0,-115 Z',c,{...q,flow:()=>-1.8,fuzz:1.6});fur(g,'M-10,-116 C-18,-134 -18,-150 -14,-156 C-9,-148 -6,-132 -4,-118 Z','#c4a093',{lo:'#84616a',flow:()=>-1.8,fuzz:0,edge:3});fur(g,'M-20,-152 Q-19,-163 -15,-165 Q-10,-160 -8.5,-152 Q-14,-156 -20,-152 Z','#4a4150',{flow:()=>-1.8,fuzz:1.4});
    fur(g,'M-17,-101 C-18,-118 7,-124 14,-110 C18,-103 21,-98 18,-91 C12,-83 -6,-81 -13,-89 C-16,-93 -17,-97 -17,-101 Z',c,q);fur(g,'M4,-96 C9,-101 20,-98 19,-92 C15,-85 3,-85 1,-90 Z','#faf5ee',{lo:'#b4aab4',fuzz:0,edge:2,len:3});blur(g,-6,-93,6,4,'#d79a86',.07);
    eye(g,0,-103,2.7,3.1,b);eye(g,13.6,-104,1.7,2.6,b);F(g,'M14.5,-97.5 Q17,-99 19.5,-97.5 Q18.5,-94.5 17,-94.5 Q15,-95 14.5,-97.5 Z','#8d5f60');S(g,'M17,-94.5 Q16.5,-91.5 13,-90.8 M17,-94.5 Q17.8,-92.5 19,-92.5','#6d5058',.8,.8);S(g,'M10,-93 L-3,-91 M10,-92 L-2,-88 M18,-94 L27,-95 M18,-93 L26,-91','#fffaf2',.4,.8);scarf(g,'#6d7a5c')},
  bear(g,b){const c='#7d5a43',q={lo:'#35242e',hi:'#c79a72'};coat(g,'#39465c',{k:1.28,boot:'#33272a'});fur(g,el(12,-127,5.5,5.5),mix(c,'#35242e',.2),q);fur(g,el(-15,-125,7,7),c,q);fur(g,el(-14,-124,3.8,3.8),'#4e3636',{fuzz:0,edge:2});
    fur(g,'M-24,-106 C-25,-127 14,-133 21,-114 C24,-105 28,-99 25,-92 C19,-81 -10,-77 -19,-88 C-23,-94 -24,-100 -24,-106 Z',c,{...q,len:5.5});fur(g,'M4,-100 C10,-107 25,-103 26,-95 C24,-86 8,-83 3,-90 C1,-94 2,-97 4,-100 Z','#b9906c',{lo:'#6d4b40',fuzz:0,edge:3,len:3});
    eye(g,1.5,-108,2.1,2.4,b);eye(g,16,-110,1.6,2.1,b);F(g,'M15,-101 Q20,-104.5 25,-101 Q24.5,-96.5 20.5,-96 Q16,-97 15,-101 Z','#241b24');F(g,el(18.5,-101,1.8,.8),'#8d7f88',.6);S(g,'M20.5,-96 L20,-93 Q15,-88.5 9,-91','#3d2930',1,.8);scarf(g,'#a5663f',1.22,-1)},
  fox(g,b){const c='#b5673b',q={lo:'#5a2a2c',hi:'#efb27c'};fur(g,'M-22,-16 C-46,-10 -62,-28 -58,-52 C-56,-64 -50,-70 -46,-74 C-45,-54 -38,-40 -22,-36 Z',c,{...q,len:7,fuzz:4.5,flow:(x,y)=>-2.1+(y+40)*.012});fur(g,'M-58,-54 C-57,-66 -51,-72 -46,-74 C-45,-66 -45,-60 -44,-55 Q-51,-50 -58,-54 Z','#efe4d6',{lo:'#a08c8c',len:6,fuzz:4,flow:()=>-1.4});
    coat(g,'#4d5a45',{belt:1});fur(g,'M6,-117 L12,-139 C18,-131 19,-122 17,-112 Z',mix(c,'#5a2a2c',.2),{...q,flow:()=>-1.4,fuzz:1.6});fur(g,'M-16,-109 L-19,-137 C-9,-133 -2,-125 1,-116 Z',c,{...q,flow:()=>-1.8,fuzz:1.6});fur(g,'M-13,-112 L-15,-129 C-9,-126 -5,-121 -3,-116 Z','#3c2830',{fuzz:0,edge:2,flow:()=>-1.8});
    fur(g,'M-19,-104 C-18,-120 11,-124 17,-112 C20,-105 28,-100 33,-95 C31,-90 21,-88 13,-86 C0,-81 -14,-84 -18,-94 Z',c,q);fur(g,'M-17,-94 C-6,-99 6,-94 13,-99 C20,-98 28,-95 32,-93.5 C27,-89 18,-88 12,-86 C2,-82 -13,-84 -17,-94 Z','#f1e6d8',{lo:'#a4908f',fuzz:0,edge:3});
    eye(g,3,-106,2.1,2.3,b);eye(g,16,-107,1.5,2,b);F(g,el(31.5,-96,2.6,2),'#241b24');F(g,el(30.9,-96.7,.9,.5),'#9c8f98',.7);S(g,'M31,-93.5 Q24,-90 17,-91.5','#4a2f30',.9,.75);scarf(g,'#c9b08a')},
  ibex(g,b){const c='#94745a',q={lo:'#42302f',hi:'#d9b88f'},hp='M-7,-118 C-9,-146 -28,-164 -54,-154 C-38,-151 -25,-138 -17,-114 Z',horn=(dx,dy,cc)=>{g.save();g.translate(dx,dy);wool(g,hp,cc,{edge:4});g.clip(new Path2D(hp));for(let i=0;i<8;i++){const u=i/8,x=-9-u*30,y=-122-Math.sin(u*1.9)*29;S(g,`M${x+5},${y-5} L${x-5+u*2},${y+8-u*3}`,'#2e2326',1.4,.45);S(g,`M${x+6.2},${y-5} L${x-3.8+u*2},${y+8-u*3}`,'#d3b592',.6,.45)}g.restore()};
    coat(g,'#5b4a52',{nocollar:1});fur(g,'M-15,-82 C-16,-98 -15,-114 -8,-126 L9,-120 C11,-106 13,-94 16,-82 Z',mix(c,'#42302f',.14),{...q,flow:()=>1.7,len:6});g.save();g.translate(3,-14);horn(13,1,'#5c483f');
    fur(g,'M-9,-112 Q-21,-119 -31,-112 Q-22,-104 -10,-106 Z',c,{...q,flow:()=>3.1,fuzz:1.8});fur(g,'M-10,-109 Q-20,-114 -26,-111 Q-19,-107 -11,-107 Z','#5d4138',{fuzz:0,edge:2,flow:()=>3.1});horn(3,1,'#7a6453');
    fur(g,'M12,-90 C10,-82 11,-73 15,-67 C19,-74 20,-82 19,-89 Z','#5a4238',{lo:'#2e2026',flow:()=>1.5,len:6,fuzz:2.6});
    fur(g,'M-12,-112 C-11,-126 9,-127 13,-116 C16,-108 24,-102 27,-96 C29,-89 20,-85 13,-88 C5,-90 -11,-97 -12,-112 Z',c,{...q,len:4});fur(g,'M18,-102 C23,-102 28,-98 27.5,-94 C26,-87 18,-86 12,-88.5 C11,-94 14,-100 18,-102 Z','#d3bb9f',{lo:'#7d6152',fuzz:0,edge:2,len:3});
    eye(g,3,-111,2.1,2.3,b);eye(g,13.5,-112,1.4,2,b);S(g,'M23,-97 Q24.8,-98.2 25.6,-96.3',INK,1.1);S(g,'M26.5,-91.5 Q21,-88.5 16,-90.5','#4a3532',.9,.8);g.restore();scarf(g,'#8d3f39')},
  owl(g,b){const c='#8a6d52',q={lo:'#3a2a30',hi:'#d9b98f'},dn=()=>1.6;for(const x of[-9,9]){fur(g,el(x,-7,6,6),'#c9ae8c',{fuzz:1.5});for(const k of[-4,0,4])S(g,`M${x+k},-3 L${x+k*1.4+1},1`,'#4a3a38',2)}
    fur(g,'M-24,-34 C-30,-18 -26,-6 -18,-2 C-12,-10 -10,-22 -10,-34 Z','#6b5141',{...q,flow:dn,len:7});fur(g,'M-29,-62 C-33,-102 -17,-124 3,-124 C25,-124 36,-100 32,-64 C30,-30 18,-9 2,-9 C-16,-9 -27,-30 -29,-62 Z',c,{...q,flow:(x)=>1.57+x*-.006,len:6,fuzz:2.4});
    fur(g,'M-10,-76 C4,-68 24,-70 30,-78 C32,-46 20,-14 4,-12 C-8,-18 -14,-48 -10,-76 Z','#cdb48f',{lo:'#7d624e',flow:dn,len:6,fuzz:0});for(let i=0;i<34;i++){const y=-70+R()*52,x=9+(R()-.5)*(30-(y+70)*.32);S(g,`M${x},${y} l0,${3+R()*3}`,'#4e3a36',1.1,.6)}
    fur(g,'M-28,-76 C-40,-52 -36,-26 -22,-12 C-12,-26 -10,-54 -13,-74 Z','#6f5443',{...q,flow:()=>1.4,len:8});for(let i=0;i<4;i++)fold(g,`M${-31+i*4},${-44+i*6} Q${-24+i*4},${-34+i*7} ${-17+i*2},${-42+i*7}`,'#6f5443',2);for(let i=0;i<9;i++)F(g,el(-28+R()*12,-66+R()*36,1.5,1),'#e0c9a4',.6);
    for(const[x,s]of[[-17,-1],[23,1]])fur(g,`M${x-5},-114 Q${x+s*3},-134 ${x+s*7},-138 Q${x+s*6},-122 ${x+6},-112 Z`,'#5b4439',{...q,flow:()=>-1.5,fuzz:1.5});
    fur(g,el(-5,-100,14,14.5),'#c9ad88',{lo:'#6b5044',len:6,fuzz:0,edge:4,flow:(x,y)=>Math.atan2(y+100,x+5)});fur(g,el(17,-100,11.5,14),'#bfa27e',{lo:'#6b5044',len:5,fuzz:0,edge:4,flow:(x,y)=>Math.atan2(y+100,x-17)});
    for(const[x,w]of[[-3,5],[16,4.2]]){if(b){S(g,`M${x-w},-101 Q${x},-97 ${x+w},-101`,INK,1.4);continue}F(g,el(x,-101,w+1,6),INK,.55);F(g,el(x,-101,w,5.2),'#c98f3c');F(g,el(x+.3,-101,w*.58,3.2),INK);F(g,el(x-1.2,-103,1.1),'#fffaf0');S(g,`M${x-w-1.5},-103 Q${x},-110 ${x+w+1.5},-102.5`,'#4a3630',1.6,.6)}
    wool(g,'M5,-98 Q9,-101 12,-97 Q12,-90 9,-86 Q5,-91 5,-98 Z','#4a4046',{edge:3});g.save();g.translate(3,8);scarf(g,'#54708a',1.55,0,0);g.restore()},
  swan(g,b){const c='#ece8e6',q={lo:'#7f86a6',hi:'#ffffff'};fur(g,'M-62,-32 C-54,-40 -44,-38 -36,-34 L-30,-14 C-44,-14 -56,-22 -62,-32 Z',c,{...q,flow:()=>3.3,len:8,fuzz:2});fur(g,'M-52,-24 C-46,-50 -14,-54 10,-44 C30,-36 38,-22 30,-8 C16,4 -30,4 -44,-6 C-50,-12 -53,-18 -52,-24 Z',c,{...q,flow:(x)=>2.9,len:7,fuzz:1.6});
    fur(g,'M6,-24 C34,-34 6,-68 11,-98 C14,-118 36,-122 42,-108 C44,-99 34,-96 29,-94 C22,-84 26,-68 34,-50 C42,-30 30,-8 10,-8 Z',c,{...q,flow:(x,y)=>1.7,len:5,fuzz:1.3});
    for(const[x,y,w]of[[-46,-30,44],[-42,-24,46],[-34,-18,42]])fur(g,`M${x-8},${y+4} C${x+4},${y-14} ${x+w-10},${y-16} ${x+w},${y-2} C${x+w-8},${y+10} ${x+10},${y+12} ${x-8},${y+4} Z`,'#f4f1ee',{...q,flow:()=>3,len:9,fuzz:1.4,edge:4});
    wool(g,'M39,-111 C46,-109 54,-104 58,-99 C53,-96 44,-97 38,-99 Z','#c9743c',{edge:3});F(g,'M36,-111 Q42,-114 43,-108 L38,-100 Q34,-103 36,-111 Z','#2b2430');F(g,el(41,-113,3,2.2),'#2b2430');eye(g,32,-109,1.7,1.8,b);
    g.save();g.translate(20,18);g.scale(.62,.9);scarf(g,'#a4483f',1,0,1);g.restore()},
  marmot(g,b){const c='#9b7858',q={lo:'#4a322e',hi:'#e2bd8e'};fur(g,'M-26,-16 C-44,-10 -52,-20 -50,-32 Q-36,-34 -24,-30 Z','#6b4d3f',{len:6,fuzz:3,flow:()=>3.3});coat(g,'#344a41',{k:1.2,brass:1});fur(g,el(14,-119,4,4),mix(c,'#4a322e',.25),q);fur(g,el(-17,-116,5.5,5.5),c,q);
    fur(g,'M-23,-101 C-24,-121 13,-126 20,-109 C23,-102 28,-97 25,-90 C19,-80 -9,-76 -18,-86 C-22,-91 -23,-96 -23,-101 Z',c,{...q,len:5});fur(g,'M4,-97 C10,-104 25,-100 26,-93 C24,-84 8,-81 3,-88 Z','#dbc3a2',{lo:'#8b6a55',fuzz:0,edge:3,len:3});blur(g,-9,-91,7,4.5,'#c98a66',.07);
    eye(g,1,-104,2.2,2.5,b);eye(g,16,-106,1.6,2.2,b);F(g,'M17,-98.5 Q21,-101 25,-98.5 Q24,-95 21,-94.5 Q18,-95 17,-98.5 Z','#33242b');F(g,bx(18.7,-91.5,3.6,3.4,.8),'#f3e9d2');S(g,'M21,-94.5 L20.5,-91.5 Q15,-88 9,-90','#4a3230',.9,.8);
    wool(g,'M-23,-113 C-25,-134 12,-139 20,-119 Q0,-124 -23,-113 Z','#344a41',{edge:7});wool(g,'M-23,-114 Q0,-125 20,-120 L20.5,-115 Q0,-120 -22.5,-109 Z','#7d3532',{edge:3});wool(g,'M2,-119 Q18,-121 28,-113 Q16,-111 3,-114.5 Z','#1f1b26',{edge:3});F(g,el(6,-125,2.8),'#cfa45c');F(g,el(5.3,-125.7,1),'#fff0d0',.8);
    S(g,'M-3,-55 Q6,-47 14,-52','#cfa45c',.9,.9);scarf(g,'#7d3532',1.1,-1,0)},
  cat(g,b){const c='#81767f',q={lo:'#38303f',hi:'#cfc2be'},st=(d,w=3)=>{S(g,d,'#3a3140',w,.4);S(g,d,'#3a3140',w*.45,.4)};
    fur(g,'M-56,-7 C-64,-40 -22,-54 8,-47 C44,-46 56,-22 46,-4 C30,4 -42,4 -56,-7 Z',c,{...q,len:6,flow:(x,y)=>2.7+y*.012});st('M-32,-42 Q-29,-30 -36,-19');st('M-20,-46 Q-16,-33 -22,-20');st('M-7,-48 Q-3,-35 -8,-23');st('M6,-47 Q9,-38 6,-30');st('M-45,-33 Q-42,-24 -47,-14');
    fur(g,'M20,-34 L22,-51 C27,-48 31,-43 33,-38 Z',c,{...q,flow:()=>-1.6,fuzz:1.5});fur(g,'M42,-39 L51,-51 C54,-44 54,-37 53,-31 Z',c,{...q,flow:()=>-1.3,fuzz:1.5});fur(g,'M18,-22 C17,-38 34,-43 44,-40 C56,-37 61,-24 57,-14 C50,-3 28,-3 21,-11 C19,-14 18,-18 18,-22 Z','#8d828a',q);
    fur(g,'M31,-15 C36,-20 48,-20 52,-15 C50,-7 35,-6 31,-15 Z','#eee3d9',{lo:'#a4949c',fuzz:0,edge:2,len:3});st('M38,-38 L39,-32',2);st('M33,-37 L35,-32',2);st('M44,-38 L43,-32',2);st('M20,-22 L26,-21',1.6);S(g,b?'M25.5,-20 Q30,-25.5 34.5,-20 M45.5,-20 Q50,-25.5 53.5,-20':'M26,-22 Q30,-19 34,-22 M46,-22 Q50,-19 53,-22',INK,b?1.8:1.3);F(g,'M39.5,-17.5 L44.5,-17.5 L42,-14.8 Z','#9a6266');S(g,'M42,-15 Q41,-12 38,-12.5 M42,-15 Q43,-12 46,-12.5','#54434c',.8);S(g,'M34,-14 L20,-12 M34,-12 L22,-8 M50,-14 L63,-13 M50,-12 L62,-9','#f3eae2',.45,.8);
    fur(g,'M-56,-10 C-50,8 -8,8 16,2 C24,-2 16,-10 6,-8 C-12,-4 -34,-6 -44,-16 Z','#786c76',{...q,flow:()=>.2,len:6});for(const x of[-34,-19,-4])st(`M${x},-5 L${x-1},4`,3.6)}
};
const sp={};
function sprite(k,b){const id=k+(b?1:0);if(!sp[id]){R=mul(k.length*31+5);const[c,g]=mk(200,215,4);g.translate(100,200);CH[k](g,b);sp[id]=c}return sp[id]}
function put(g,k,x,y,s,t,o={}){s*=o.raw?1:.86;const bl=(t+(o.ph||0)*1.7)%5.2<.17,q=1+(o.still?0:Math.sin(t*1.5+(o.ph||0))*.007);g.save();g.translate(x,y-(o.hop||0)*.45);if(!o.noshadow)F(g,el(0,(o.hop||0)*.45+1,33*s,4.5*s),'#232040',.28);g.rotate(o.rot||0);g.scale(s*(o.flip?-1:1),s*q);g.globalAlpha=o.a??1;g.drawImage(sprite(k,bl),-100,-200,200,215);g.restore()}
// cached static layers
const lay={};
const L=(id,fn,w=W,h=H)=>{if(!lay[id]){R=mul([...id].reduce((a,c)=>a*31+c.charCodeAt(0)|0,9));const[c,g]=mk(w,h);fn(g,w,h);lay[id]=c}return lay[id]};
const im=(g,c,x=0,y=0,w=W,h=H)=>g.drawImage(c,x,y,w,h);
const SK={calm:['#1b2059','#4a3b88','#9a6aa8','#dd9aa6'],storm:['#141a46','#33366f','#5d5b92'],sun:['#30357f','#7c55a0','#d77f8a','#f7b684'],fog:['#393a6c','#6c6796','#aa9cb8'],night:['#11164a','#332d78','#7f559c']};
const skyL=(g,w)=>im(g,L('sky'+w,(c)=>{sky(c,SK[w]);if(w!=='storm')stars(c,W,H);if(w==='sun')glow(c,300,170,190,'#e8a060',.55);if(w==='night')for(let i=0;i<46;i++)F(c,el(R()*W,R()*200,.6+R()*1.3),'#fff6ea',.8)}));
function snowTree(g,w,y,n,s,c){for(let i=0;i<n;i++)fir(g,(i+.5+(R()-.5)*.5)*w/n,y+R()*14,s*(.75+R()*.5),c)}
const strip=(g,id,fn,t,v,w=780,h=H)=>{const c=L(id,fn,w,h);const x=-(t*v%w);im(g,c,x,0,w,h);if(x+w<W+2)im(g,c,x+w,0,w,h)};
const far=(g,w)=>{for(const[x,k,h]of[[70,230,150],[230,250,190],[400,260,150],[560,250,200],[715,230,140]])mount(g,x,k,300,h,'#66749c');for(let i=0;i<2;i++){g.save();g.translate(i*390,0);bokeh(g,262,14,18);g.restore()}hill(g,282,14,1,'#8d8fcc',w)};
const mid=(g,w)=>{hill(g,304,12,2,'#a9abdd',w);snowTree(g,w,300,17,.5,'#4f6c94');church(g,215,316,.5);snowTree(g,w,316,13,.62,'#37686c')};
const near=(g,w)=>{hill(g,338,9,3,'#d3d6f4',w);for(const x of[30,250,335,520,700])fir(g,x,350+R()*8,.95+R()*.25,'#34505c');snowman(g,130,360,.8);snowman(g,620,362,.62)};
function pano(g,t,w,v){skyL(g,w);strip(g,'far',far,t,v*.14);strip(g,'mid',mid,t,v*.4);strip(g,'near',near,t,v)}
function trainL(g){ // carriage and engine, 330 wide
  P(g,bx(0,30,150,74,10),'#9f433d',{den:16});P(g,bx(-5,24,160,13,6),'#f3f1fb',{lo:'#a9b2de',den:12});P(g,bx(0,78,150,8,1),'#fbe0c4',{den:10,line:.6});
  for(let i=0;i<3;i++)P(g,bx(12+i*46,44,36,28,5),'#ffd68c',{lo:'#f29a55',den:10});
  P(g,bx(148,92,18,7,2),'#5a4d6e');P(g,bx(164,20,54,84,8),'#9f433d',{den:16});P(g,bx(158,13,66,13,6),'#f3f1fb',{lo:'#a9b2de',den:12});P(g,bx(174,34,34,30,5),'#ffd68c',{lo:'#f29a55',den:10});
  P(g,bx(216,48,76,54,18),'#7f3238',{den:14});P(g,bx(262,22,17,30,3),'#5a4d6e',{den:9});P(g,bx(257,17,27,9,4),'#f3f1fb',{den:9});P(g,bx(228,38,20,14,6),'#f0b25e',{den:8});P(g,el(294,64,8),'#ffe9b0',{den:6});P(g,'M284,96 L312,108 L284,108 Z','#5a4d6e',{den:8});P(g,bx(0,101,292,8,2),'#5a4d6e',{den:9})}
function wheel(g){P(g,el(16,16,14),'#5a4d6e',{den:7});P(g,el(16,16,9),'#fbe0c4',{den:6,line:.6});S(g,'M16,8 L16,24 M8,16 L24,16','#5a4d6e',2.4)}
function train(g,x,y,s,t,go,who='hare'){g.save();g.translate(x,y+(go?Math.sin(t*11)*.7:0));g.scale(s,s);im(g,L('train',c=>{c.translate(10,0);trainL(c)},340,130),-10,0,340,130);
  g.save();g.clip(new Path2D(bx(58,44,36,28,5)));if(who)put(g,who,76,96,.5,t,{noshadow:1});g.restore();
  const w=L('wheel',wheel,32,32);for(const q of[22,52,104,132,184,232,264]){g.save();g.translate(q,110);g.rotate(go?t*7:0);g.drawImage(w,-14,-14,28,28);g.restore()}
  for(let i=0;i<5;i++){const u=(t*.45+i/5)%1;F(g,el(270-u*(go?150:26),12-u*62,7+u*20,6+u*16),'#f7f3fb',.7*(1-u))}g.restore();glow(g,x+296*s,y+64*s,46,'#ffcb82',.55)}
const track=g=>{P(g,`M0,384 L390,384 L390,440 L0,440 Z`,'#eceefa',{an:-.1,line:0});for(let i=0;i<20;i++)P(g,bx(i*21,383,13,7,1),'#7d6679',{den:7,line:.6});P(g,bx(-4,379,400,4,1),'#6a6590',{den:7,line:.5})};

// weather, drawn over outdoor art
const fl=Array.from({length:130},(_,i)=>{const r=mul(i+99);return[r(),r(),r(),r()]});
function weather(g,w,t,x0=0,y0=0,ww=W,hh=H){
  if(w==='sun'){glow(g,x0+ww*.8,y0+hh*.24,ww*.6,'#c9824c',.4)}
  if(w==='fog'){for(let i=0;i<4;i++)F(g,el(x0+ww*(.5+.35*Math.sin(t*.12+i*1.9)),y0+hh*(.42+i*.12),ww*.62,hh*.075),'#f4f1f8',.3)}
  const n=w==='storm'?130:w==='sun'?26:w==='fog'?36:62,vx=w==='storm'?-190:-14,vy=w==='storm'?170:34;
  g.save();g.fillStyle='#ffffff';for(let i=0;i<n;i++){const[a,b,c,d]=fl[i],z=.5+c;let x=(a*ww+t*vx*z+Math.sin(t*.8+d*6)*9)%ww,y=(b*hh+t*vy*z)%hh;if(x<0)x+=ww;g.globalAlpha=.55+c*.4;g.beginPath();g.ellipse(x0+x,y0+y,(1.2+c*2.8)*(w==='storm'?1.5:1),1.2+c*2.6,-.6,0,7);g.fill();if(i%9===0&&w!=='storm')flake(g,x0+x,y0+y,4+c*4,.75)}g.restore()}
const lamp=(g,x,y)=>{P(g,bx(x-2,y,4,92,1),'#4b4570',{den:6});P(g,bx(x-8,y-22,16,22,4),'#ffe0a0',{lo:'#f29a55',den:6});P(g,`M${x-12},${y-21} L${x},${y-33} L${x+12},${y-21} Z`,'#4b4570',{den:6})};
function church(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);const win=(X,Y,w,h)=>{F(g,el(X+w/2,Y+h/2,w*1.5,h*1.1),'#ffb35c',.16);P(g,`M${X},${Y+h} L${X},${Y+w*.6} Q${X+w/2},${Y-w*.35} ${X+w},${Y+w*.6} L${X+w},${Y+h} Z`,'#ffd27a',{lo:'#ee9a4e',den:5,line:.8})};
  F(g,el(14,-34,62,56),'#ffb35c',.1);P(g,'M2,0 L2,-34 L30,-58 L58,-34 L58,0 Z','#e9d3c4',{den:9,line:.8});P(g,'M-3,-31 L30,-62 L63,-31 L58,-27 L30,-52 L2,-27 Z','#eceefb',{lo:'#a3a8dc',den:8,line:.8});for(const v of[12,26,40])win(v,-24,8,16);
  P(g,bx(-20,-78,24,78,1),'#f2dfcf',{den:9,line:.8});P(g,bx(-22,-80,28,5,1),'#eceefb',{den:6,line:.7});win(-13,-66,10,15);P(g,el(-8,-41,5),'#fff3dd',{den:4,line:.8});S(g,'M-8,-41 L-8,-44.5 M-8,-41 L-5.5,-40','#4a3a5c',.9);P(g,'M-13,0 L-13,-15 Q-8,-24 -3,-15 L-3,0 Z','#8a5140',{den:4,line:.8});
  P(g,'M-24,-79 Q-14,-90 -11,-112 L-8,-158 L-5,-112 Q-2,-90 8,-79 Q-8,-83 -24,-79 Z','#5d5aa6',{lo:'#33306e',den:6,line:.8});P(g,'M-24,-79 Q-15,-89 -12,-106 Q-13,-92 -10,-81 Q-18,-82 -24,-79 Z','#eceefb',{den:5,line:0});S(g,'M-8,-157 L-8,-168 M-11.5,-164 L-4.5,-164','#f0cf86',1.5);P(g,'M-24,1 Q18,-6 62,1 L62,5 L-24,5 Z','#eceefb',{den:6,line:0});g.restore()}
// steep wooded shore: rows of firs, smaller and paler further back, with mist between
function slope(g,top,y,n,s0,s1){for(let k=0;k<n;k++){const u=k/(n-1),s=s0+(s1-s0)*u,m=Math.round(15-u*4);for(let i=0;i<m;i++){const x=(i+.5+(R()-.5)*.6)*W/m,Y=top(x)+(y-top(x))*(.25+u*.75)+R()*5;if(Y<y+6)fir(g,x,Y,s*(.8+R()*.4),mix('#2f5f60','#6a68ac',.5*(1-u)))}if(u<1)for(let i=0;i<5;i++)F(g,el(R()*W,top(R()*W)+(y-top(195))*(.3+u*.7),70+R()*60,5+R()*5),'#c3b6e6',.1)}}
function cabin(g,warm){ // opening is transparent
  P(g,'M0,0 L390,0 L390,440 L0,440 Z',warm?'#3f6f78':'#2c4364',{an:1.5,den:26,line:0});for(let i=1;i<8;i++)S(g,`M${i*50},0 L${i*50},300`,'#5d4a6e',1.5,.35);
  P(g,bx(38,70,314,204,20),warm?'#b5834e':'#5e5068',{den:14});g.save();g.globalCompositeOperation='destination-out';g.fill(new Path2D(bx(52,84,286,176,12)));g.restore();
  P(g,bx(190,84,8,176,1),warm?'#b5834e':'#5e5068',{den:10});P(g,bx(30,262,330,16,4),warm?'#c79a60':'#6b5b72',{den:12});
  for(const s of[0,1]){const x=s?300:20;P(g,`M${x},62 L${x+70},62 Q${x+(s?52:62)},150 ${s?x+62:x+8},262 L${s?x+72:x-2},262 Q${s?x+66:x+4},120 ${x},62 Z`,warm?'#e2caa0':'#716988',{den:13,an:1.4})}P(g,bx(10,54,370,12,6),'#b98a55',{den:9});
  P(g,'M-10,330 Q195,304 400,330 L400,440 L-10,440 Z',warm?'#a03f4b':'#583058',{an:.1,den:20});P(g,'M-10,330 Q195,304 400,330 L400,346 Q195,320 -10,346 Z',warm?'#c4646a':'#75446c',{den:12,an:.1});
  if(warm){for(let i=0;i<9;i++){const x=70+i*31;P(g,el(x,70+Math.sin(i/8*3.14)*13,3.5,4.5),['#ffd68c','#f3a08a','#a8c2ee'][i%3],{den:4,line:.7})}}}
const suitcase=(g)=>{P(g,'M44,16 Q44,2 56,2 L74,2 Q86,2 86,16 L78,16 Q78,10 72,10 L58,10 Q52,10 52,16 Z','#7a5560',{den:7});P(g,bx(6,15,118,78,12),'#c08a50',{den:14});P(g,bx(26,15,10,78,1),'#8a5a5c',{den:9});P(g,bx(94,15,10,78,1),'#8a5a5c',{den:9});P(g,bx(46,34,38,26,3),'#fff3e0',{den:8});P(g,el(56,45,5),'#9f433d',{den:5});S(g,'M64,43 L78,43 M64,49 L74,49','#5b7391',2)};
const xtree=g=>{fir(g,195,352,2.35,'#35574f');P(g,star(195,140,15),'#8f88a8',{den:9,line:1});const B=[[160,296],[205,310],[238,300],[178,250],[222,258],[200,212],[184,198],[150,328],[244,330]];B.forEach(([x,y],i)=>{P(g,el(x,y,5),['#9f433d','#ffd68c','#8fa8e6'][i%3],{den:4,line:.8})})};
const star=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.48:r;d+=(i?' L':'M')+(x+Math.cos(a)*q).toFixed(1)+','+(y+Math.sin(a)*q).toFixed(1)}return d+' Z'};
const hut=g=>{ // cosy room: hearth on the right, window on the left
  P(g,'M0,0 L390,0 L390,330 L0,330 Z','#544c6c',{an:1.5,den:22,line:0});for(const y of[60,120,180,240])S(g,`M0,${y} Q100,${y+4} 390,${y-2}`,'#463f6b',2,.45);
  P(g,'M0,318 L390,318 L390,440 L0,440 Z','#b5796d',{an:.05,den:20});for(const y of[340,368,402])S(g,`M0,${y} L390,${y-3}`,'#6d4560',1.6,.4);
  P(g,bx(28,88,104,122,6),'#8c6a72',{den:12});P(g,bx(37,97,86,104,3),'#8fa0da',{den:14});P(g,'M37,180 Q80,164 123,182 L123,201 L37,201 Z','#eceefa',{den:10,line:0});fir(g,62,190,.5,'#557084');fir(g,100,194,.68,'#3f5c6b');P(g,bx(77,97,6,104,1),'#8c6a72',{den:7});P(g,bx(37,145,86,6,1),'#8c6a72',{den:7});P(g,bx(22,208,116,10,3),'#a57f7c',{den:8});
  P(g,'M212,0 L332,0 L340,128 L204,128 Z','#666c96',{den:18});P(g,bx(178,146,190,180,8),'#7a7394',{den:18});
  for(const[x,y]of[[184,152],[184,190],[184,228],[184,266],[332,152],[332,190],[332,228],[332,266]])P(g,bx(x,y,30,33,6),R()<.5?'#a89cc6':'#9a92c2',{den:10});
  P(g,'M216,322 L216,232 Q216,176 273,176 Q330,176 330,232 L330,322 Z','#4a2f4e',{den:12,lo:'#d0623f'});P(g,bx(160,126,226,20,5),'#9b6b66',{den:10});P(g,bx(168,320,212,16,4),'#a79cc4',{den:10});
  P(g,bx(232,298,84,13,6),'#6b4252',{den:8});P(g,bx(244,288,62,13,6),'#7d4c55',{den:8});
  for(const[x,c]of[[190,'#9f433d'],[352,'#5b7391']]){P(g,`M${x-9},148 L${x+11},148 L${x+11},176 Q${x+10},192 ${x-7},194 Q${x-20},192 ${x-16},180 Q${x-8},178 ${x-9},168 Z`,c,{den:9});P(g,bx(x-12,144,26,12,5),'#fff3e4',{den:7})}
  fir(g,238,126,.44,'#35574f');church(g,296,125,.3);P(g,bx(340,102,9,24,2),'#fff3e4',{den:6});
  P(g,'M14,384 C20,346 120,336 200,338 C300,340 372,352 376,386 C370,428 260,436 180,434 C90,434 16,424 14,384 Z','#efe4ee',{an:.3,den:14,lo:'#a99bcf'});
  glow(g,273,270,230,'#d9764a',.62);glow(g,230,390,170,'#c96a48',.4)};
function flame(g,x,y,s,t){for(const[c,k,p]of[['#f0743f',1,0],['#ffab4f',.7,1.3],['#ffe9a6',.4,2.1]]){const w=Math.sin(t*7+p)*5*k,h=(78+Math.sin(t*9+p)*8)*k*s,q=27*k*s;F(g,`M${x-q},${y} C${x-q*1.3},${y-h*.4} ${x-q*.2+w},${y-h*.5} ${x+w},${y-h} C${x+q*.4+w},${y-h*.6} ${x+q*1.3},${y-h*.4} ${x+q},${y} Q${x},${y+6} ${x-q},${y} Z`,c,.95)}}
const mug=g=>{P(g,'M32,14 Q48,12 46,24 Q44,34 30,32 L31,27 Q40,27 40,22 Q40,18 32,19 Z','#fff3e4',{den:6});P(g,'M6,10 L34,10 L32,38 Q20,43 8,38 Z','#fff3e4',{lo:'#b9b2dd',den:9});P(g,el(20,10,14,4.5),'#7a4a48',{den:6})};
const hall=g=>{mount(g,46,280,270,236,'#54628c');mount(g,344,290,270,256,'#4b5983');mount(g,195,230,270,150,'#66749c');const T=x=>250-Math.abs(x-190)**1.35*.085;
  P(g,'M0,268 L0,148 Q80,214 190,250 Q300,214 390,140 L390,268 Z','#575da0',{den:14,line:0});slope(g,T,262,4,.4,.62);P(g,'M0,268 L0,256 Q120,246 200,254 Q300,246 390,256 L390,268 Z','#d9dbf6',{den:12,lo:'#9296d2',line:0});church(g,186,262,.86);for(const[x,s]of[[132,.62],[112,.76],[252,.7],[276,.58]])fir(g,x,266,s);for(const x of[150,238,90,300]){F(g,el(x,257,9),'#ffc070',.22);F(g,el(x,257,2),'#ffe3a4')}};
const lake=(g,w)=>{P(g,`M0,266 L${w},266 L${w},560 L0,560 Z`,'#454a8e',{an:0,den:16,lo:'#2b2d6b',hi:'#8d8fd0',line:0});for(let i=0;i<60;i++){const x=R()*w,y=276+R()*270;S(g,`M${x},${y} L${x+10+R()*26},${y}`,i%3?'#dfe2f8':'#ffcf9a',1.6,.5)}for(let i=0;i<70;i++){const x=R()*w,y=270+R()*R()*120,c=LC[R()*5|0];S(g,`M${x-5-R()*9},${y} L${x+5+R()*9},${y}`,c,1.8,.42)}};
const pier=g=>{for(const x of[14,96,178,246])P(g,bx(x,40,9,44,2),'#4d3a4c',{den:6});P(g,bx(0,30,262,15,2),'#8a5f49',{den:8});P(g,'M8,16 L254,16 L262,31 L0,31 Z','#a87a58',{an:.05,den:7});for(let i=1;i<11;i++)S(g,`M${8+i*22.4},16 L${i*23.8},31 L${i*23.8},44`,'#4d3a4c',1.1,.5);P(g,'M8,17 Q40,9 78,14 Q60,20 30,20 Q12,22 8,17 Z','#eceefb',{den:6,line:0});P(g,'M196,16 Q226,9 254,16 Q240,21 214,19 Z','#eceefb',{den:6,line:0});
  for(const x of[14,244]){P(g,bx(x-2,-26,5,44,1),'#4d3a4c',{den:5});P(g,bx(x-6,-42,13,17,3),'#ffdc92',{lo:'#ee9a4e',den:4});P(g,`M${x-9},-41 L${x},-51 L${x+10},-41 Z`,'#4d3a4c',{den:4})}};
const gate=g=>{mount(g,40,240,300,170,'#66749c');mount(g,360,260,300,200,'#606e98');mount(g,205,240,300,130,'#6f7bb0');const T=x=>236+Math.abs(x-200)**1.2*-.06;P(g,'M0,306 L0,214 Q100,250 200,246 Q300,244 390,206 L390,306 Z','#575da0',{den:14,line:0});slope(g,T,292,4,.42,.66);hill(g,300,5,1,'#cfd2f3');church(g,196,300,.92);for(const[x,s]of[[128,.8],[262,.78],[290,.62],[100,.6]])fir(g,x,304,s);bokeh(g,268,12,22)};
// tunnel mouth: dark opening and far half of the arch sit behind the train, the rock face covers it
const arch=(g,side)=>{for(let i=0;i<9;i++){const q=u=>{const t=Math.PI*(u/9)*.5,c=Math.sin(t),s=Math.cos(t);return[c,s]},A=q(i+.06),Z=q(i+.94),p=(v,rx,ry)=>`${(side*v[0]*rx).toFixed(1)},${(384-v[1]*ry).toFixed(1)}`;P(g,`M${p(A,30,142)} L${p(Z,30,142)} L${p(Z,45,164)} L${p(A,45,164)} Z`,i%2?'#8d83b4':'#7c73a8',{den:5,line:1})}};
const mouth=g=>{g.translate(60,0);P(g,'M-52,384 L-52,250 Q-40,214 0,206 L8,384 Z','#5c5794',{den:9,line:0});F(g,'M-30,384 C-30,190 30,190 30,384 Z','#17143c');arch(g,-1)};
const rock=g=>{g.translate(60,0);P(g,'M0,220 Q18,160 70,128 Q120,60 190,36 Q300,-10 640,-20 L640,440 L30,440 L30,384 C30,300 18,242 0,242 Z','#5c5794',{den:14,line:.8});for(let i=0;i<26;i++){const x=70+R()*520,y=150+R()*220,k=9+R()*16;P(g,`M${x-k},${y} L${x-k*.3},${y-k*.7} L${x+k},${y-k*.2} L${x+k*.4},${y+k*.6} Z`,R()<.5?'#6d68a6':'#4b467f',{den:8,line:0})}
  P(g,'M-4,222 Q18,158 70,126 Q120,58 190,34 Q300,-12 640,-22 L640,14 Q320,14 214,60 Q150,92 104,150 Q60,160 40,206 Q16,206 -4,222 Z','#e4e6fa',{lo:'#a3a8dc',den:9,line:0});for(const[x,y,s]of[[92,140,.6],[150,84,.72],[212,52,.66],[290,34,.8],[370,18,.7]])fir(g,x,y,s);P(g,'M26,440 L26,386 Q120,376 640,386 L640,440 Z','#d3d6f4',{den:12,line:0});arch(g,1);g.save();F(g,el(58,226,14),'#ffc070',.25);P(g,bx(53,218,10,14,3),'#ffdc92',{den:4});g.restore()};
const bore=g=>{ // inside wall, tiles sideways
  P(g,'M0,0 L390,0 L390,300 L0,300 Z','#3d3a72',{den:16,line:0});for(let j=0;j<8;j++)for(let i=0;i<7;i++){const x=i*55.7+(j%2)*27.8;if(x+52>390)continue;P(g,bx(x+2,70+j*26,51,22,4),mix('#5a5592','#474380',R()),{den:7,line:.9})}
  P(g,bx(0,232,390,7,1),'#2c2958',{den:6});for(const x of[98,293]){glow(g,x,140,86,'#e0924e',.75);P(g,bx(x-8,126,16,24,5),'#ffdc92',{lo:'#ee9a4e',den:4});P(g,`M${x-11},127 L${x},116 L${x+11},127 Z`,'#241f45',{den:4})}};
// a small lit bubble holding a good memory; k picks the picture inside
const wisp=(g,x,y,k,t,s=1)=>{const u=.85+.15*Math.sin(t*2+k*2);glow(g,x,y,40*s,'#ffcf80',.75*u);im(g,L('wisp'+k,g=>{F(g,el(20,20,15),'#ffe9bd',.9);S(g,el(20,20,15),'#fff8e6',1.3,.9);const c='#a4553f';
  if(k===0){F(g,el(15,17,1.7),c);F(g,el(25,17,1.7),c);S(g,'M12,22 Q20,31 28,22',c,2.2)}else if(k===1){S(g,'M13,30 L13,11',c,2);F(g,'M13,11 L28,15 L13,20 Z',c)}else if(k===2){F(g,'M7,28 L16,14 L21,21 L25,16 L33,28 Z',c)}else if(k===3){F(g,'M20,30 C6,20 11,9 20,16 C29,9 34,20 20,30 Z',c)}else{S(g,'M12,16 L12,25 Q12,29 16,29 L21,29 Q25,29 25,25 L25,16 Z M25,18 Q31,18 30,22 Q29,25 25,25 M16,13 Q14,10 17,8 M21,13 Q19,10 22,8',c,1.7)}},40,40),x-20*s,y-20*s,40*s,40*s)};
const tag=(g,x,y,k,rot,s=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);im(g,L('tag'+k,g=>{P(g,'M8,10 L15,3 L25,3 L32,10 L32,40 L8,40 Z',['#e8c98f','#dba39a','#a9bfd6','#b9c79c'][k],{den:7,line:1});F(g,el(20,10,2.4),'#5a3a3a');S(g,'M13,20 L27,20 M13,26 L27,26 M13,32 L22,32','#5a3a3a',1.4,.55)},40,44),-20,-8,40,44);g.restore()};
// the player's suitcase with one tag for each thing being carried
const bagpic=(g,x,y,s,tags,t,sway=1)=>{g.save();g.translate(x,y);g.scale(s,s);im(g,L('case',suitcase,130,100),0,0,130,100);tags.forEach((k,i)=>{const X=[38,66,94][i]??66;S(g,`M${X},12 L${X},24`,'#4d3040',1.6);tag(g,X,26,k,Math.sin(t*2.2+i)*.09*sway)});g.restore()};
const OPENX=(n,i)=>195+(i-(n-1)/2)*86;
const THING=[
 g=>{for(const[x,y,q,c]of[[14,40,-.16,'#e9d3ae'],[20,24,.1,'#dba39a'],[12,8,-.05,'#f6ead4']]){g.save();g.translate(x+28,y+20);g.rotate(q);P(g,bx(-29,-19,58,38,3),c,{den:8,line:1.1});S(g,'M-28,-17 L0,5 L28,-17',mix(c,'#5a3a3a',.6),1.5,.8);P(g,el(0,3,5),'#9f433d',{den:4,line:.8});g.restore()}},
 g=>{P(g,bx(12,6,58,78,5),'#c2675a',{den:9,line:1.2});P(g,bx(20,12,46,66,2),'#fbf2df',{den:8,line:.8});for(let i=0;i<7;i++)S(g,`M10,${14+i*10} L20,${14+i*10}`,'#5a4a5e',2.4,.8);for(let i=0;i<4;i++){S(g,`M26,${27+i*13} l4,4 l6,-8`,'#5f8a5c',2.2);S(g,`M42,${27+i*13} L${59-i%2*6},${27+i*13}`,'#6a5560',1.8,.6)}},
 g=>{for(const[x,y,q]of[[14,18,-.07],[17,12,.06],[13,5,-.02]]){g.save();g.translate(x+25,y+34);g.rotate(q);P(g,bx(-26,-34,52,68,2),'#eef0f6',{den:9,line:1,lo:'#a3a8c4'});g.restore()}for(let i=0;i<5;i++)S(g,`M20,${19+i*10} L${54-(i%3)*8},${19+i*10}`,'#5b6a8a',1.8,.55);S(g,'M42,52 L58,52',"#9f433d",3,.8);for(let i=0;i<4;i++)P(g,el(64,82-i*6,13,5),'#e2b04e',{den:4,line:1})},
 g=>{P(g,bx(6,8,70,74,4),'#b07f4c',{den:8,line:1.2});P(g,bx(14,16,54,56,2),'#cfd9ea',{den:9,line:.8});g.save();g.clip(new Path2D(bx(14,16,54,56,2)));P(g,'M10,62 Q40,52 74,62 L74,80 L10,80 Z','#eef0f8',{den:9,line:0});put(g,'hare',31,86,.42,1,{still:1,noshadow:1});put(g,'fox',52,86,.42,1,{still:1,noshadow:1,flip:1});g.restore();S(g,'M60,16 L68,24',"#fff6ea",2.4,.7)}];
const LIDIN=g=>{P(g,bx(4,4,292,150,16),'#c08a50',{den:16,line:1.3});P(g,bx(16,16,268,138,9),'#8c4650',{den:12,line:1});for(let i=0;i<10;i++)S(g,`M${30+i*27},17 L${30+i*27},152`,'#e0b59a',1.3,.28);for(let i=0;i<5;i++)S(g,`M17,${34+i*26} L283,${34+i*26}`,'#e0b59a',1.3,.28)};
const TRAY=g=>{P(g,bx(4,6,292,92,14),'#c08a50',{den:16,line:1.3});P(g,bx(4,4,292,13,5),'#e0b070',{den:9,line:1});for(const x of[52,224])P(g,bx(x,6,24,92,1),'#8a5a5c',{den:9,line:1});for(const x of[57,229])P(g,bx(x,12,14,17,3),'#e2b85f',{den:5,line:1});P(g,'M118,36 Q118,58 150,58 Q182,58 182,36 L173,36 Q173,49 150,49 Q127,49 127,36 Z','#7a5560',{den:7,line:1})};
const thing=(g,k,x,y,s,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);im(g,L('thing'+k,THING[k],84,92),-42,-46,84,92);g.restore()};
// the opened suitcase, small, with whatever is still inside; (x,y) is its bottom middle
const openbag=(g,x,y,s,T)=>{g.save();g.translate(x,y);g.scale(s,s);F(g,el(0,-2,152,12),'#232040',.3);im(g,L('lidin',LIDIN,300,160),-150,-258,300,160);T.forEach((k,i)=>thing(g,k,OPENX(T.length,i)-195,-128,1.05,(i-(T.length-1)/2)*.06));im(g,L('tray',TRAY,300,104),-150,-104,300,104);g.restore()};
const gift=(g,x,y,open,t)=>{const o=ease(open);if(o)glow(g,x,y-22,70*o,'#ffd78e',.95);im(g,L('gift',g=>{P(g,bx(8,18,44,32,3),'#9f433d',{den:9});P(g,bx(26,18,8,32,1),'#f0cf86',{den:5})},60,54),x-30,y-50,60,54);
  if(o)for(let i=0;i<7;i++){const u=(t*.35+i/7)%1;F(g,star(x+Math.sin(i*2.4+t)*18*u,y-30-u*62,4.5*(1-u)+1),'#ffe3a0',(1-u)*o)}
  g.save();g.translate(x-24,y-32);g.rotate(-1.05*o);g.translate(24,-6*o);im(g,L('lid',g=>{P(g,bx(4,14,52,11,3),'#b8524a',{den:7});P(g,bx(26,14,8,11,1),'#f0cf86',{den:4});P(g,'M30,14 C14,12 14,-2 24,3 Q29,6 30,14 C31,6 36,-1 42,3 C48,10 40,14 30,14 Z','#f0cf86',{den:5})},60,30),-30,-19,60,30);g.restore()};
const stool=g=>{P(g,bx(6,14,4,20,1),'#6b4636',{den:4});P(g,bx(28,14,4,20,1),'#6b4636',{den:4});P(g,el(19,12,18,5),'#a5744f',{den:5})};
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SC={
  platform(g,t,s){skyL(g,s.w);im(g,L('gate',gate));if(s.w!=='night')weather(g,s.w,t);im(g,L('plat0',track));train(g,20,262,1,t,0,'');im(g,L('plat1',c=>{P(c,'M0,396 Q200,390 390,396 L390,440 L0,440 Z','#f4f3fc',{an:-.05,den:16,lo:'#a9b2de'});lamp(c,350,314)}));glow(g,350,304,60,'#ffc070',.6);put(g,'marmot',258,418,.95,t,{ph:2,hop:s.hop});put(g,'hare',158,420,.85,t,{hop:s.hop2});if(s.w==='night')weather(g,'calm',t);strand(g,-10,86,205,104,16,12,t);strand(g,205,104,400,78,14,11,t+2)},
  travel(g,t,s){pano(g,t,s.w,120);weather(g,s.w,t);im(g,L('plat0',track));train(g,34,264,1,t,1)},
  cabin(g,t,s){pano(g,t,s.w,90);weather(g,s.w,t);(s.smile||[]).forEach((k,i)=>wisp(g,[112,262][i]+Math.sin(t*.7+i*2)*9,[150,134][i]+Math.sin(t*1.1+i)*7,k,t,1.25));im(g,L('cabW',c=>cabin(c,1)));glow(g,195,100,220,'#d9764a',.3);
    if(s.q===2)s.empty?bagpic(g,232,330-(s.bump||0)*.9,.74,[],t):bagpic(g,206,296+Math.sin(t*9)*.6-(s.bump||0)*.3,1.08,s.tags||[],t);
    put(g,'hare',s.q===2?122:s.q===1?200:138,398,1.08,t,{hop:s.hop2})},
  enter(g,t,s){const u=still?.45:Math.min(1,(t-s.at)/6.2),x=470-620*u;pano(g,t,s.w,120);weather(g,s.w,t);im(g,L('plat0',track));im(g,L('mouth',mouth,120,H),x-60,0,120,H);train(g,34,264,1,t,1);im(g,L('rock',rock,700,H),x-60,0,700,H);const d=ease((u-.72)/.28);if(d){F(g,'M0,0 L390,0 L390,440 L0,440 Z','#14123a',d*.94);glow(g,330,328,90,'#ffcb82',.35*d)}},
  exit(g,t,s){const u=still?.55:Math.min(1,(t-s.at)/6.2),x=440-600*u;pano(g,t,s.w,120);weather(g,s.w,t);im(g,L('plat0',track));g.save();g.translate(x,0);g.scale(-1,1);im(g,L('mouth',mouth,120,H),-60,0,120,H);g.restore();train(g,34,264,1,t,1);g.save();g.translate(x,0);g.scale(-1,1);im(g,L('rock',rock,700,H),-60,0,700,H);g.restore();const d=1-ease(u/.3);if(d){F(g,'M0,0 L390,0 L390,440 L0,440 Z','#14123a',d*.94);glow(g,370,250,200,'#ffe9cf',.6*d)}},
  tunnel(g,t,s){const w=L('bore',bore),x=-(t*150%390);im(g,w,x);im(g,w,x+390);
    // the lamp catches, dips, then fills the carriage over about five seconds
    const e=s.litAt==null?(s.lit?1:0):Math.max(0,(t-s.litAt)/5.2),li=e<=0?0:still?1:e<.1?e*1.3:e<.22?.13-(e-.1)*.7:.046+.954*ease((e-.22)/.78),fk=1+Math.sin(t*9)*.05*(1.4-li)+Math.sin(t*23)*.07*(1-li);
    if(li){glow(g,195,190,190,'#e08a55',.5*li);put(g,'hare',128,268,1.15,t,{a:.62*Math.max(0,li*1.3-.3),noshadow:1})}im(g,L('cabN',c=>cabin(c,0)));put(g,'hare',140,404,1.05,t,{hop:s.hop2});
    const X=280,Y=330;if(li<1)F(g,'M0,0 L390,0 L390,440 L0,440 Z','#120f33',.74*(1-li));if(!li)glow(g,X,Y,46+Math.sin(t*2.4)*8,'#8f86d0',.5);
    im(g,L('lamp',c=>{P(c,'M20,14 Q20,2 30,2 Q40,2 40,14 L37,14 Q37,6 30,6 Q23,6 23,14 Z','#c0905a',{den:5});P(c,bx(14,13,32,8,3),'#b98a55',{den:6});P(c,bx(17,20,26,34,6),'#cfd4f0',{den:8});P(c,bx(12,52,36,10,4),'#b98a55',{den:6})},60,66),X-30,Y-10,60,66);
    if(li){flame(g,X,Y+36,(.07+.27*Math.sqrt(li))*fk,t);glow(g,X,Y+26,(16+190*li)*fk,'#f3a25c',.35+.45*li);glow(g,X,Y+26,(10+330*li)*fk,'#a85a44',.4*li)}},
  lake(g,t,s){skyL(g,s.w);im(g,L('gil',c=>{mount(c,80,280,276,200,'#596791');mount(c,310,280,276,170,'#66749c');P(c,'M0,250 L390,250 L390,350 L0,350 Z','#5a5fa6',{an:0,den:14,hi:'#a3a6e0',line:0});const T=x=>246-Math.abs(x-195)*.22;slope(c,T,262,3,.4,.56);church(c,318,264,.56);bokeh(c,240,14,18)}));weather(g,s.w,t);
    im(g,L('gil2',c=>{hill(c,342,8,1,'#f1f0fb');xtree(c);snowman(c,338,392,.85)}));const u=.6+Math.sin(t*2.5)*.25;glow(g,195,250,110,'#ffb060',.45*u);for(const[x,y]of[[160,296],[205,310],[238,300],[178,250],[222,258],[200,212],[150,328],[244,330]])glow(g,x,y,15,'#ffc56e',.8*u);
    (s.smile||[]).forEach((k,i)=>wisp(g,[172,224][i],[272,236][i]+Math.sin(t*1.3+i)*1.5,k,t,1));
    if(s.star){const u=ease((t-s.at)/1.6)*s.star,b=1+Math.sin(t*3)*.06;glow(g,195,140,130*u*b,'#ffd98c',.95);g.save();g.globalCompositeOperation='screen';for(let i=0;i<8;i++){const n=i*Math.PI/4+t*.12;S(g,`M${195+Math.cos(n)*20},${140+Math.sin(n)*20} L${195+Math.cos(n)*58*u},${140+Math.sin(n)*58*u}`,'#ffe6ae',2,.5*u)}g.restore();g.globalAlpha=Math.min(1,.35+u);im(g,L('star',c=>P(c,star(20,20,16),'#ffd76a',{den:7,line:1}),40,40),175,120,40,40);g.globalAlpha=1}
    put(g,'hare',118,412,.95,t,{hop:s.hop2});put(g,'marmot',262,412,.95,t,{ph:2,hop:s.hop,flip:1});strand(g,-10,96,195,150,10,11,t);strand(g,195,150,400,92,10,11,t+2)},
  church(g,t,s){skyL(g,s.w);im(g,L('wolf',c=>{mount(c,300,300,256,170,'#66749c');mount(c,90,260,256,130,'#596791');P(c,'M0,262 L0,214 Q120,236 200,232 Q300,226 390,200 L390,300 L0,300 Z','#575da0',{den:14,line:0});slope(c,x=>232-Math.abs(x-190)*.12,252,4,.42,.64);P(c,'M0,266 L0,250 Q190,240 390,250 L390,300 L0,300 Z','#d3d6f4',{den:12,line:0});church(c,134,254,1);for(const[x,s]of[[88,.8],[212,.66],[234,.86],[312,.8]])fir(c,x,258,s);bokeh(c,236,10,20)}));weather(g,s.w,t);im(g,L('cabW',c=>cabin(c,1)));glow(g,195,100,220,'#c9824c',.24);
    put(g,'hare',122,400,1.08,t,{hop:s.hop2});if(!s.ans)glow(g,262,350,64+Math.sin(t*2)*6,'#ffc070',.6);else{const u=ease((t-s.at)/.9);glow(g,240,330,120*u,'#ffc070',.35);put(g,'marmot',262+(1-u)*60,400,1.04,t,{ph:2,flip:1,a:u,hop:s.hop})}},
  open(g,t,s){im(g,L('hut',hut));flame(g,273,296,1.05,t);glow(g,273,270,200+Math.sin(t*6)*8,'#f08a4b',.42);F(g,'M0,0 L390,0 L390,440 L0,440 Z','#1d1232',.56);glow(g,195,300,230,'#c9824c',.42);
    const u=s.open==null?0:still?1:(t-s.open),lid=still&&s.open!=null?1:ease((u-.15)/.75),T=s.tags||[];F(g,el(195,420,150,13),'#120b26',.4);
    if(!lid){const w=s.open==null&&t%3.4<.5?Math.sin(t*38)*1.6:0,q=s.open==null?0:Math.sin(u*60)*1.5;bagpic(g,59+w+q,206+Math.sin(t*1.8)*1.5,2.1,T,t);return}
    // lid swings up behind, then the contents rise one after another
    g.save();g.translate(195,326);g.scale(1,.12+.88*lid);im(g,L('lidin',LIDIN,300,160),-150,-156,300,160);g.restore();
    glow(g,195,300,150*lid,'#ffc983',.6*lid);
    T.forEach((k,i)=>{const p=still?1:Math.max(0,Math.min(1,(u-.75-i*.24)/.5)),back=p===0?0:1+2.2*(p-1)**3+1.2*(p-1)**2,on=s.sel===k,v=on?ease((t-s.selAt)/.35):0,x=OPENX(T.length,i),y=362-back*104-v*24+Math.sin(t*1.7+i*2)*1.6;if(!p)return;if(v)glow(g,x,y+44,78*v,'#ffdc9a',.8);g.save();g.translate(x,y+45);g.rotate((i-(T.length-1)/2)*.05*(1-v));const z=1+v*.16;g.scale(z,z);g.globalAlpha=s.sel!=null&&!on?.62:1;im(g,L('thing'+k,THING[k],84,92),-42,-46,84,92);g.restore()});
    im(g,L('tray',TRAY,300,104),45,322,300,104)},
  hut(g,t,s){im(g,L('hut',hut));strand(g,140,112,392,112,7,14,t);g.save();g.clip(new Path2D(bx(37,97,86,104,3)));weather(g,s.w,t,37,97,86,104);g.restore();const lf=s.life??1,fresh=(s.q===6||s.q===8)&&s.ans?ease((t-s.at-.4)/1.6):1,was=s.q===8?lf-((s.down||[]).length?.2:0):1,fs=was+(lf-was)*fresh;flame(g,273,296,fs,t);if(fs<.7)for(let i=0;i<6;i++)F(g,el(250+i*9,297+(i%2)*2,2.4),i%2?'#ff9a4a':'#ffd07a',.5+.4*Math.sin(t*3+i*2));glow(g,273,270,(120+75*fs)+Math.sin(t*6)*8,'#f08a4b',.26+.17*fs);
    const p=t%9,on=Math.max(ease((p-1.2)/.8)*(1-ease((p-5.4)/1)),s.pet<3?ease(s.pet*3)*(1-ease((s.pet-2)/1)):0),st=Math.sin(t*2.6);
    put(g,'hare',116,398,.98,t,{hop:s.hop2});put(g,'marmot',332,398,.95,t,{ph:2,flip:1,hop:s.hop});
    // the cat: breathes, flicks its tail, and now and then stretches in its sleep
    const c=L(on>.5?'cat2':'cat1',c=>{c.translate(66,66);CH.cat(c,on>.5)},130,80),tail=L('tail',c=>{c.translate(8,30);fur(c,'M0,0 C-12,-8 -10,-26 4,-26 C0,-18 0,-10 10,-4 Z','#786c76',{lo:'#38303f',hi:'#cfc2be',len:5,fuzz:2.4,flow:()=>-1.6})},24,40);
    F(g,el(184,411,30,4),'#232040',.25);g.save();g.translate(184+(on?Math.sin(t*46)*.35*on:0),408);g.rotate(.03*st*on);g.scale(.5*(1+.06*on*st),.5*(1+Math.sin(t*1.5)*.025+on*.04));{g.save();g.translate(-46,-6);g.rotate(-.35+Math.sin(t*1.3)*.12+Math.sin(t*4.2)*.4*on);g.drawImage(tail,-8,-30,24,40);g.restore()}g.drawImage(c,-66,-66,130,80);g.restore();
    if(s.q>=7&&!s.empty){const D=s.down||[],T=s.tags||[],u=s.q===8&&s.ans&&!still?t-s.at-.25:99,go=i=>ease((u-i*.45)/1),n=D.length;
      openbag(g,62,420,.28,T.filter(k=>!D.includes(k)||go(D.indexOf(k))<=0));
      // each thing is lifted out of the case, carried over in an arc and set down by the fire
      D.forEach((k,i)=>{const v=go(i);if(v<=0)return;const X0=62+(OPENX(T.length,T.indexOf(k))-195)*.29,X1=(n>2?238:252)+(i-(n-1)/2)*31,X=X0+(X1-X0)*v,Y=384+(341-384)*v-Math.sin(v*Math.PI)*78,z=.31+.17*v+.14*Math.sin(v*Math.PI);if(v>.9)F(g,el(X1,363,17,3),'#232040',.3);thing(g,k,X,Y,z,(1-v)*-.3+(i-(n-1)/2)*.07)})}
    if(s.q===9){const u=s.ans?ease((t-s.at)/.5):0,lift=u*17,near=u*8;for(const[x,f]of[[136+near,1],[312-near,-1]]){const y=348-lift;g.save();g.translate(x,y);g.scale(f*.62,.62);im(g,L('mug',mug,52,46),-20,-20,52,46);g.restore();for(let i=0;i<3;i++){const v=(t*.3+i/3)%1;F(g,el(x+Math.sin(v*6+i)*3,y-14-v*26,2.2+v*4),'#fff6ea',.42*(1-v))}}
      if(s.ans){const v=(t-s.at-.3)/1.8;if(v>0&&v<1)for(let i=0;i<12;i++){const n=i*.52;F(g,star(224+Math.cos(n)*70*v,318+Math.sin(n)*34*v,4.5*(1-v)+.5),'#ffe3a0',1-v)}}}},
  boat(g,t,s){if(s.ani){const e=Math.min(1,s.pan||0);g.translate(0,-106*e*e*(3-2*e))}skyL(g,s.done?'night':s.w);im(g,L('hall',hall));if(s.done)fire(g,t,150,46);strip(g,'lk',lake,t,5,780,560);if(!s.done)weather(g,s.w,t);
    if(s.ani){g.save();g.translate(Math.sin(t*2)*1.5,388);g.scale(1,-1);if(s.rv<1)put(g,'hare',150,0,1.05,t,{a:.7*(1-(s.rv||0)),noshadow:1,still:1});put(g,s.ani,150,0,1.05,t,{a:.88*(s.rv||0),noshadow:1,still:1});put(g,'marmot',246,0,.95,t,{a:.5,noshadow:1,still:1,flip:1});g.restore();for(let i=0;i<7;i++){const y=398+i*13,k=16+((i*37)%20);S(g,`M${150-k+Math.sin(t*1.3+i)*7},${y} l${k*1.5},0`,'#c9c6f2',1.3,.32)}}
    im(g,L('pier',c=>{c.translate(0,54);pier(c)},262,142),64,302,262,142);for(const x of[78,308])glow(g,x,322,52+Math.sin(t*3+x)*3,'#ffc070',.6);
    gift(g,199,379,s.ani?1:s.ans?(t-s.at)/.9:0,t);
    put(g,'hare',150,379,.98,t,{hop:s.hop2});put(g,'marmot',246,379,.95,t,{ph:2,flip:1,hop:s.hop});
    if(s.rv>0&&s.rv<1)glow(g,150,440,120*Math.sin(s.rv*3.14),'#ffe0a8',.8);
    if(s.done)weather(g,'calm',t)}
};
function fire(g,t,y0=48,h=92,n=5){g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
  for(let i=0;i<n;i++){const T=t*.3+i/n+7,k=Math.floor(T),u=T-k,r=mul(k*17+i*5+3),x=45+(i+.15+r()*.7)*300/n,y=y0+r()*h,c=['#ffb27a','#ff9aa8','#ffe0a0','#a9bcff','#c9a6ff'][r()*5|0],c2=mix(c,'#ffffff',.22),big=40+r()*22;
    if(u<.2){const v=u/.2,Y=y+130*(1-v)**1.6;S(g,`M${x+Math.sin(v*9)*1.5},${Y+16*(1-v)+4} L${x},${Y}`,'#ffe6b8',1.6,.8*(1-v*.5));continue}
    const v=(u-.2)/.8,q=(1-(1-v)**3)*big,f=v<.6?1:1-(v-.6)/.4;if(v<.16)glow(g,x,y,70,c,.9*(1-v/.16));g.globalCompositeOperation='lighter';
    for(let j=0;j<34;j++){const an=j/34*6.283+k,z=[1,.72,.42][j%3],R1=q*z,R0=Math.max(0,R1-(16*(1-v)+3)),d=v*v*26*z,tw=.7+.3*Math.sin(t*22+j*2.7),ca=Math.cos(an),sa=Math.sin(an);
      g.globalAlpha=f*.55;g.strokeStyle=c;g.lineWidth=1.3;g.beginPath();g.moveTo(x+ca*R0,y+sa*R0+d*.7);g.lineTo(x+ca*R1,y+sa*R1+d);g.stroke();g.globalAlpha=f*tw;g.fillStyle=c2;g.beginPath();g.arc(x+ca*R1,y+sa*R1+d,1.7*(1-v*.45),0,7);g.fill()}}
  g.restore()}
