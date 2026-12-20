// ===== GODLY HOOPERS: GOD MODE v2 (cinematic) =====
// P1: press F (or tap the GOD MODE button). P2 in 2-player: press L.
// Works in every mode: vs CPU, 2 players local, online, tournament, boss battles.
(()=>{
const TAU=Math.PI*2,rn=(a,b)=>a+R()*(b-a),lp=(a,b,t)=>a+(b-a)*t,sg=(t,a,b)=>cl((t-a)/(b-a),0,1),es=t=>t*t*(3-2*t),eo=t=>1-(1-t)*(1-t)*(1-t);
const bz=(a,b,c,d,s)=>{const m=1-s;return m*m*m*a+3*m*m*s*b+3*m*s*s*c+s*s*s*d};
const TL={B:80,C:180,D:330,E:450,F:540,G:600,FIN:760};
const GOLD=['#ffd60a','#fff6a0','#ffffff','#ffb703','#ff3d81','#a855f7'],FIRE=['#ff7a1a','#ffd60a','#ffffff','#ff3d81'];
const FONT=s=>s+'px "Press Start 2P",monospace';
const LINE='You Think Yo Can Challenge A God?';

// ---------- audio (respects the mute button) ----------
const mut=()=>{const e=document.getElementById('mt');return !!e&&e.textContent=='\u{1F507}'};
const actx=()=>{try{AC=AC||new AudioContext();if(AC.state=='suspended')AC.resume();return AC}catch(e){return null}};
function tone(f0,f1,d,ty,v,dl,at){if(mut())return;const a=actx();if(!a)return;try{const t=a.currentTime+(dl||0),o=a.createOscillator(),n=a.createGain(),A=at||Math.min(.03,d/4);o.type=ty||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(1,f1),t+d);n.gain.setValueAtTime(.0001,t);n.gain.exponentialRampToValueAtTime(v,t+A);n.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(n);n.connect(a.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
function noise(d,v,f0,f1,dl){if(mut())return;const a=actx();if(!a)return;try{const t=a.currentTime+(dl||0),n=a.sampleRate*d|0,bf=a.createBuffer(1,n,a.sampleRate),da=bf.getChannelData(0);for(let i=0;i<n;i++)da[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.5);const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=bf;fl.type='lowpass';fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);g.gain.value=v;s.connect(fl);fl.connect(g);g.connect(a.destination);s.start(t)}catch(e){}}
const SF={
charge(){tone(50,700,2.4,'sawtooth',.05,0,1.2);tone(100,1500,2.4,'triangle',.04,0,1.4);noise(2.4,.05,200,5000)},
drone(){tone(46,40,3,'sine',.12,0,.5);tone(92,80,3,'triangle',.03,0,.8)},
boom(){tone(120,26,1,'sine',.3);noise(.9,.2,2500,60)},
zap(){tone(2000,180,.2,'sawtooth',.05);noise(.18,.1,7000,400)},
thunder(){noise(1.4,.22,1500,50);tone(70,28,1.2,'sawtooth',.05)},
choir(){[261.6,329.6,392,523.3,659.3].forEach((f,i)=>{tone(f,f*1.005,2.6,'triangle',.035,i*.05,.7);tone(f/2,f/2,2.6,'sine',.03,i*.05,.7)})},
type(){tone(110+Math.random()*30,55,.1,'sawtooth',.05);tone(55,40,.12,'sine',.08)},
tick(n){tone(400+n*70,400+n*70,.09,'square',.045)},
whoosh(){noise(.7,.12,300,4000);tone(200,900,.7,'sawtooth',.03)},
land(){tone(90,35,.4,'sine',.25);noise(.4,.12,1200,80)}};

// ---------- trigger ----------
const can=i=>{const p=M&&M.p&&M.p[i];return !!(p&&M.live&&cur=='play'&&!M.done&&!M.gm&&M.cd<=0&&!p.ai&&(p.b.god||(ADM&&i==0)))};
const mkBtn=(txt,pos,bg)=>{const b=document.createElement('button');b.textContent=txt;b.style.cssText='position:fixed;top:calc(8px + env(safe-area-inset-top,0px));'+pos+';z-index:30;display:none;background:'+bg+';color:#111;font-size:8px;padding:7px 9px;margin:0;box-shadow:3px 3px 0 #000';document.body.appendChild(b);return b};
const b0=mkBtn('F: GOD MODE','left:8px','#ffd60a'),b1=mkBtn('L: P2 GOD MODE','right:58px','#ff9ad5'),bs=mkBtn('SKIP \u25B6\u25B6','right:58px','#fff');
b0.onclick=()=>{start(0);b0.blur()};b1.onclick=()=>{start(1);b1.blur()};bs.onclick=()=>skip();
setInterval(()=>{const g=M&&M.gm&&M.live;b0.style.display=can(0)?'block':'none';b1.style.display=(M&&M.o&&M.o.m=='2p'&&can(1))?'block':'none';bs.style.display=g&&g.t<TL.G&&!M.done?'block':'none'},150);
addEventListener('keydown',e=>{if(!M||!M.live)return;
if(M.gm){if((e.code=='Escape'||e.code=='Enter')&&!e.repeat)skip();e.preventDefault();e.stopImmediatePropagation();return}
if(e.repeat)return;if(e.code=='KeyF')start(0);else if(e.code=='KeyL'&&M.o&&M.o.m=='2p')start(1)},true);
['mousedown','pointerdown','click'].forEach(v=>addEventListener(v,e=>{if(M&&M.live&&M.gm&&e.target!==bs){e.stopImmediatePropagation();e.preventDefault()}},true));
function skip(){const g=M&&M.gm;if(!g||g.t>=TL.G-1)return;g.t=TL.G-.5;M.sk=0;g.flash=.9}

// ---------- fx ----------
function spawn(g,x,y,vx,vy,l,s,c,gr,add){g.fx.push({k:0,x,y,vx,vy,l,m:l,s,c,gr:gr||0,add:add==null?1:add})}
function ring(g,x,y,r,dr,l,c,w,ry){g.fx.push({k:1,x,y,r,dr,l,m:l,c,w:w||4,ry:ry==null?.42:ry})}
function zig(x0,y0,x1,y1,j){const n=11,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,m=[[x0,y0]],pl=[];for(let i=1;i<n;i++){const k=i/n,o=rn(-j,j);m.push([x0+dx*k+nx*o,y0+dy*k+ny*o])}m.push([x1,y1]);pl.push(m);
for(let b=0;b<2;b++){const s=m[2+F(R()*6)],pts=[s];let a=Math.atan2(dy,dx)+rn(-1,1),px=s[0],py=s[1];for(let i=0;i<4;i++){px+=Math.cos(a)*rn(10,24)+rn(-8,8);py+=Math.sin(a)*rn(10,24)+rn(-8,8);pts.push([px,py])}pl.push(pts)}return pl}
function bolt(g,x0,y0,x1,y1,l,j){g.fx.push({k:2,pl:zig(x0,y0,x1,y1,j||22),l,m:l})}
function glow(x,y,r,rgb,a){const gr=X.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba('+rgb+','+a+')');gr.addColorStop(1,'rgba('+rgb+',0)');X.fillStyle=gr;X.fillRect(x-r,y-r,r*2,r*2)}
function burst(g,x,y,n,v,cols){for(let i=0;i<n;i++){const a=rn(0,TAU),s=rn(1,v);spawn(g,x,y,Math.cos(a)*s,Math.sin(a)*s,rn(20,50),rn(2,5),(cols||GOLD)[F(R()*(cols||GOLD).length)],.12)}}

// ---------- start ----------
function start(i){if(!can(i))return;const p=M.p[i],o=M.p[1-i],dir=i?-1:1,hx=HX[i];
give(i);M.ball.vx=M.ball.vy=0;
[p,o].forEach(q=>{q.fk=q.sh=0;q.vy=0;q.mvT=0;q.dk=0;q.heat=0;q.spr2=0;q.fs=null;q.em=null;q.g=0;q.cd=0;q.spr=0});
p.stun=0;o.stun=99;o.has=0;o.f=p.x>o.x?1:-1;
const cr=[];for(let k=0;k<10;k++){let a=k/10*TAU+rn(-.2,.2),x=0,y=0;const pl=[[0,0]];for(let s=0;s<7;s++){a+=rn(-.35,.35);const l=rn(14,30);x+=Math.cos(a)*l;y+=Math.sin(a)*l*.34;pl.push([x,y])}cr.push(pl)}
const sc=[];for(let k=0;k<14;k++){let a=k/14*TAU+rn(-.2,.2),x=400,y=225;const pl=[[x,y]];for(let q=0;q<9;q++){a+=rn(-.3,.3);const l=rn(30,70);x+=Math.cos(a)*l;y+=Math.sin(a)*l;pl.push([x,y])}sc.push(pl)}
const g=M.gm={t:0,rate:1,fx:[],hs:0,flash:0,zp:0,gi:i,oi:1-i,dir,hx,ex:hx-dir*7,ey:HY+86,x0:p.x,y0:cl(p.y,230,FL),yA:190,ox0:o.x,oy0:cl(o.y,200,FL),s0:M.s[i],cr,sc,tr:[],tD:TL.F+4+cl(Math.abs(o.x-hx)/13,2,52),cam:null,ps:null,nt:0};
p.f=dir;g.ps=pose(g);g.cam={x:g.ps.x,y:g.ps.y-45,z:1};p.x=g.ps.x;p.y=5000;M.msgT=0;M.sk=0;
SF.charge();SF.boom()}

// ---------- choreography ----------
function pose(g){const t=g.t,dir=g.dir;let x=g.x0,y=g.y0,rot=0,a=2,sp=1;
if(t<TL.B){y=g.y0-34*es(sg(t,14,TL.B));sp=es(sg(t,22,TL.B))}
else if(t<TL.E){y=lp(g.y0-34,g.yA,eo(sg(t,TL.B,160)))+Math.sin(t*.07)*5;a=t<TL.D?2:1}
else if(t<TL.F){const s=es(sg(t,TL.E,TL.F));x=bz(g.x0,lp(g.x0,g.ex,.12),lp(g.x0,g.ex,.7),g.ex,s);y=bz(g.yA,g.yA-150,g.ey-190,g.ey,s);rot=dir*TAU*es(sg(t,TL.E+16,TL.F-8));a=1}
else if(t<TL.G){x=g.ex;y=g.ey+Math.sin((t-TL.F)*.3)*3*(1-sg(t,TL.F,TL.G));a=1}
else{const k=eo(sg(t,TL.G,650));x=lp(g.ex,g.hx-dir*230,k);y=t>=650?FL:lp(g.ey,FL,k);a=1}
return{x,y,rot,a,sp}}
function ballAt(g){const t=g.t,ps=g.ps,dir=g.dir,hy=HY+4,orb=[ps.x+Math.cos(t*.2)*42,ps.y-46+Math.sin(t*.2)*16],c=Math.cos(ps.rot),s=Math.sin(ps.rot),dx=dir*6,dy=-66,hold=[ps.x+dx*c-dy*s,ps.y-32+dx*s+dy*c];
if(t<TL.D-30)return orb;if(t<TL.D){const k=es(sg(t,TL.D-30,TL.D));return[lp(orb[0],hold[0],k),lp(orb[1],hold[1],k)]}
if(t<TL.F)return hold;const k=es(sg(t,TL.F,TL.F+8));return[lp(hold[0],g.hx,k),lp(hold[1],hy,k)]}
function camT(g){const t=g.t,ps=g.ps,o=M.p[g.oi];let z=1,x=400,y=225;
if(t<TL.B){z=lp(1,1.32,es(sg(t,0,TL.B)));x=ps.x;y=ps.y-45}
else if(t<TL.C){z=lp(1.32,1.05,es(sg(t,TL.B,TL.C)));x=ps.x;y=lp(ps.y-45,205,sg(t,140,TL.C))}
else if(t<TL.D){z=1;x=400;y=225}
else if(t<TL.E){const dx=Math.abs(ps.x-g.ox0),zm=Math.min(1.28,W*.84/(dx+140));z=lp(1,zm,es(sg(t,TL.D,TL.E)));x=(ps.x+g.ox0)/2;y=215}
else if(t<TL.F){z=lp(1.15,1.5,es(sg(t,TL.E,TL.F)));x=lp(ps.x,g.hx,.4);y=ps.y}
else if(t<TL.G){z=1.12;x=g.hx;y=HY+30}
else{z=lp(1.2,1.04,es(sg(t,TL.G,TL.G+90)));x=lp(g.hx,ps.x,.65);y=lp(HY+40,235,es(sg(t,TL.G,TL.G+70)))}
return[x,y,z]}
function strike(g,o){const oy=o.y-44;bolt(g,o.x+rn(-30,30),-20,o.x,oy,9,26);bolt(g,o.x+rn(-70,70),-20,o.x,oy,7,30);ring(g,o.x,oy,6,11,22,'#ffffff',5,1);burst(g,o.x,oy,30,9);g.flash=.7;g.zp+=.06;M.sk=14;g.hs=3;g.hit=g.t;SF.zap();SF.thunder()}
function impact(g){const hx=g.hx,dir=g.dir,hy=HY+4;g.flash=1;M.sk=34;g.zp=.3;g.hs=7;M.net[g.gi]=60;SF.boom();SF.thunder();SF.choir();
ring(g,hx,hy,0,15,36,'#ffffff',7,1);ring(g,hx,hy,-30,19,40,'#ffd60a',5,1);ring(g,hx,hy,-60,23,44,'#ff3d81',4,1);ring(g,hx,FL,6,24,60,'#ffd60a',8,.42);ring(g,hx,FL,-30,26,60,'#ffffff',4,.42);
for(let i=0;i<190;i++){const a=rn(0,TAU),v=rn(2,16);spawn(g,hx,hy,Math.cos(a)*v,Math.sin(a)*v,rn(40,90),rn(3,7),GOLD[F(R()*6)],.18)}
const bb=hx+24*dir;for(let i=0;i<46;i++)spawn(g,bb+rn(-4,4),HY-rn(0,66),dir*rn(1,9)+rn(-3,3),-rn(2,12),rn(50,95),rn(3,6),i%2?'#e9ecef':'#b4bac2',.5,0)}
function snap(g,o){const c=document.createElement('canvas');c.width=140;c.height=170;const x=c.getContext('2d',{willReadFrequently:true});try{dP(x,70,150,o.f,o.b,{t:M.fr,air:1,a:2});g.snap=c;g.sx=o.x-70;g.sy=o.y-150;g.idat=x.getImageData(0,0,140,170).data}catch(e){g.snap=null}}
const dis=(g,r,k)=>{const h=((r*73)%97)/97,th=(1-r/170)*.55+h*.4;return[(k-th)/.28,h]};

const _step=step;
step=function(){const g=M.gm;if(!g)return _step();
if(g.hs>0){g.hs--;return}
const gp=M.p[g.gi],o=M.p[g.oi],dir=g.dir,pv=g.t;g.t+=g.rate;const t=g.t;M.fr++;
const cr=a=>pv<a&&t>=a,ev=n=>F(t/n)>F(pv/n);
g.rate=(t>=505&&t<538)?.45:(t>=546&&t<570)?.6:1;
if(M.sk>0)M.sk=Math.max(0,M.sk-.6);if(g.flash>0)g.flash=Math.max(0,g.flash-.05);g.zp*=.9;
const ps=g.ps=pose(g);gp.x=ps.x;gp.y=5000;gp.f=dir;
if(t>=TL.E&&t<TL.F+6){if(ev(2)){g.tr.push({x:ps.x,y:ps.y,rot:ps.rot});if(g.tr.length>7)g.tr.shift()}}else if(g.tr.length)g.tr.shift();
// ---- phase A: charge ----
if(t<TL.B){for(let i=0;i<4;i++){const a=rn(0,TAU),r=rn(160,360),cx=ps.x,cy=ps.y-40,l=rn(26,46);spawn(g,cx+Math.cos(a)*r,cy+Math.sin(a)*r*.62,-Math.cos(a)*r/l,-Math.sin(a)*r*.62/l,l,rn(2,4),GOLD[F(R()*3)],0)}
if(t>=24&&ev(16)){bolt(g,ps.x+rn(-260,260),-20,ps.x+rn(-120,120),FL-4,8);SF.zap();M.sk=Math.max(M.sk,6)}
if(cr(14)){ring(g,g.x0,FL,10,9,40,'#ffd60a',5)}}
// ---- phase B: ascend ----
if(cr(TL.B)){ring(g,g.x0,FL,10,14,50,'#ffffff',6);ring(g,g.x0,FL,0,18,50,'#ffd60a',5);burst(g,g.x0,FL-30,60,10);g.flash=.6;M.sk=12;g.zp=.06;SF.boom();SF.choir()}
if(t>=TL.B&&t<TL.C){spawn(g,ps.x+rn(-34,34),ps.y+rn(-10,40),rn(-.4,.4),-rn(.6,2.2),rn(30,60),rn(2,4),GOLD[F(R()*4)],0);spawn(g,ps.x+rn(-34,34),ps.y+rn(-10,40),rn(-.4,.4),-rn(.6,2.2),rn(30,60),rn(2,4),GOLD[F(R()*4)],0);
if(ev(20)){bolt(g,ps.x+rn(-220,220),-20,ps.x+rn(-90,90),FL-4,8);SF.zap()}
if(cr(150)){ring(g,ps.x,ps.y-40,10,9,36,'#ffd60a',5,1);SF.whoosh()}}
// ---- phase C: the words ----
if(cr(TL.C-8))SF.drone();
if(t>=TL.C+42&&t<TL.C+42+2.2*LINE.length+2){const n=F((t-TL.C-42)/2.2),np=F((pv-TL.C-42)/2.2);if(n>np&&n<=LINE.length){SF.type();if(n==LINE.length)SF.boom()}}
if(cr(318)){g.flash=1;SF.thunder()}
// ---- phase D: judgment ----
if(cr(TL.D)){g.flash=1;SF.thunder();SF.boom();ring(g,o.x,o.y,6,12,40,'#ffffff',5)}
if(t>=TL.D&&t<TL.F){o.y=lp(g.oy0,235,eo(sg(t,TL.D,TL.D+45)))+Math.sin(t*.1)*4;o.x=g.ox0+Math.sin(t*.9)*2;o.f=g.ps.x>o.x?1:-1}
if(t>=TL.D&&t<TL.E){const b=M.ball;for(let i=0;i<2;i++){const a=rn(0,TAU),r=rn(50,110),l=rn(14,24);spawn(g,b.x+Math.cos(a)*r,b.y+Math.sin(a)*r,-Math.cos(a)*r/l,-Math.sin(a)*r/l,l,rn(2,4),GOLD[F(R()*3)],0)}
[352,374,396,418,436].forEach(ts=>{if(cr(ts))strike(g,o)});if(cr(442))SF.whoosh()}
// ---- phase E: divine dive ----
if(cr(TL.E)){ring(g,ps.x,ps.y-40,10,13,30,'#ffffff',6,1);burst(g,ps.x,ps.y-40,50,11,FIRE);g.flash=.5;g.zp=.1;M.sk=9;SF.whoosh();SF.boom()}
if(t>=TL.E&&t<TL.F)for(let i=0;i<5;i++)spawn(g,ps.x+rn(-10,10),ps.y-32+rn(-26,26),rn(-1,1),rn(-1,1),rn(14,30),rn(3,6),FIRE[F(R()*4)],.02);
// ---- phase F: impact ----
if(cr(TL.F)){impact(g)}
if(t>=TL.F)M.pause=999;
if(t>=TL.F+8){if(!g.bl){g.bl=1;g.bx=g.hx;g.by=HY+6;g.bvy=2;g.bvx=-dir*.3}g.by+=g.bvy;g.bvy+=.5;g.bx+=g.bvx;if(g.by>FL-9){g.by=FL-9;g.bvy*=-.55;if(Math.abs(g.bvy)<1.1)g.bvy=0;g.bvx*=.8}M.ball.x=g.bx;M.ball.y=g.by}else{const bp2=ballAt(g);M.ball.x=bp2[0];M.ball.y=bp2[1]}
M.ball.rot=t*.3;M.ball.vx=M.ball.vy=0;
if(M.net[g.gi]>0)M.net[g.gi]--;
if(t>=TL.F+8){const tg=Math.min(11,g.s0+1+F((t-TL.F-8)/5));if(tg>M.s[g.gi]){M.s[g.gi]=tg;SF.tick(tg)}}
// opponent is judged: disintegrates when the shockwave reaches him
if(t>=g.tD&&o.y<1000){snap(g,o);o.y=5000;SF.thunder();g.flash=Math.max(g.flash,.4);M.sk=Math.max(M.sk,10)}
if(g.snap&&t>=g.tD&&t<g.tD+56){const k=sg(t,g.tD,g.tD+48);for(let n=0;n<12;n++){const r=F(R()*85)*2,d=dis(g,r,k);if(d[0]>0&&d[0]<1){let c='#ffd60a';if(g.idat){const px=F(rn(20,120)),id=(r*140+px)*4;if(g.idat[id+3]>40)c='rgb('+g.idat[id]+','+g.idat[id+1]+','+g.idat[id+2]+')'}spawn(g,g.sx+rn(20,120),g.sy+r,rn(-.5,2.5),-rn(.4,2.6),rn(30,60),rn(2,4),c,-.02)}}}
// ---- phase G: victory ----
if(t>=TL.G&&t<TL.FIN+60)for(let i=0;i<3;i++)spawn(g,rn(0,W),-10,rn(-1,1),rn(1.5,3.5),rn(120,170),rn(3,6),GOLD[F(R()*6)],.01,0);
if(cr(TL.G)){g.flash=.3;SF.choir()}
if(cr(650)){ring(g,ps.x,FL,8,11,44,'#ffffff',5);ring(g,ps.x,FL,0,15,44,'#ffd60a',5);for(let i=0;i<26;i++)spawn(g,ps.x+rn(-14,14),FL-3,rn(-5,5),-rn(.5,3),rn(20,40),rn(3,6),'#e9e3d0',.1,0);SF.land();M.sk=12;g.zp=.1;g.flash=.3}
if(t>=TL.G)M.pause=999;
if(cr(TL.FIN)&&!M.done){M.s[g.gi]=Math.max(11,M.s[g.gi]);fin(g.gi);M.pause=999}
// ---- fx update + camera ----
for(let i=g.fx.length-1;i>=0;i--){const q=g.fx[i];if(--q.l<=0){g.fx.splice(i,1);continue}if(q.k==0){q.x+=q.vx;q.y+=q.vy;q.vy+=q.gr}else if(q.k==1)q.r+=q.dr}
if(g.fx.length>1300)g.fx.splice(0,250);
const ct=camT(g),c=g.cam;c.x+=(ct[0]-c.x)*.12;c.y+=(ct[1]-c.y)*.12;c.z+=(ct[2]-c.z)*.15};

// ---------- drawing ----------
const _tag=tagDraw;tagDraw=function(p){if(M&&M.gm)return;_tag(p)};
function wings(g,x,y,sp){if(sp<=.02)return;const fl=Math.sin(g.t*.09)*.16+Math.sin(g.t*.31)*.025;X.save();
for(const d of[-1,1])for(let L=0;L<2;L++)for(let k=0;k<7;k++){const base=-1.55+k*.3+fl*(1+k*.08)*(L?.7:1),len=((L?34:56-k*2.5)*sp+8),ang=d>0?base:Math.PI-base,rx=x+d*6,ry=y-58,tx=rx+Math.cos(ang)*len*1.05,ty=ry+Math.sin(ang)*len*1.05,w=L?4.5:5.5,nx=-Math.sin(ang)*w,ny=Math.cos(ang)*w;
X.beginPath();X.moveTo(rx+nx,ry+ny);X.lineTo(tx,ty);X.lineTo(rx-nx,ry-ny);X.closePath();X.fillStyle=L?'rgba(255,255,255,.95)':'rgba(255,238,170,'+(.95-k*.03)+')';X.fill();X.strokeStyle='rgba(255,196,40,.9)';X.lineWidth=1;X.stroke()}
X.restore()}
function drawGod(g){const ps=g.ps,p=M.p[g.gi],x=ps.x,y=ps.y,t=g.t;const sh=cl(30-(FL-y)/10,10,30);X.fillStyle='rgba(0,0,0,.35)';X.fillRect(x-sh/2,FL-2,sh,5);
X.save();if(ps.rot){X.translate(x,y-32);X.rotate(ps.rot);X.translate(-x,-(y-32))}
wings(g,x,y,ps.sp*(t>=650?.88+.12*Math.sin(t*.06):1));
X.globalCompositeOperation='lighter';glow(x,y-40,t<TL.B?50+50*es(sg(t,0,TL.B)):80,'255,225,110',.3);X.globalCompositeOperation='source-over';
dP(X,x,y,g.dir,p.b,{t:M.fr,air:y<FL-4?1:0,a:ps.a});
X.globalCompositeOperation='lighter';X.strokeStyle='rgba(255,240,150,.5)';X.lineWidth=7;X.beginPath();X.ellipse(x,y-104,15,4.5,0,0,TAU);X.stroke();X.globalCompositeOperation='source-over';X.strokeStyle='#fff7b0';X.lineWidth=2.5;X.beginPath();X.ellipse(x,y-104,15,4.5,0,0,TAU);X.stroke();
X.restore()}
function world(g){const t=g.t,ps=g.ps,o=M.p[g.oi],dir=g.dir,hx=g.hx;X.save();
// atmosphere
let col,al;if(t<TL.D){col='18,0,46';al=.6*es(sg(t,0,70))}else if(t<TL.F){col='40,0,22';al=.62}else if(t<TL.G){col='40,16,70';al=.3}else{col='255,190,60';al=lp(.22,.1,sg(t,TL.G,TL.G+80))}
X.fillStyle='rgba('+col+','+al+')';X.fillRect(0,0,W,H);
if(t>=TL.B&&t<TL.C){const k=es(sg(t,TL.B,130))*(1-sg(t,160,TL.C)),gr=X.createLinearGradient(0,0,0,300);gr.addColorStop(0,'rgba(255,214,10,'+.38*k+')');gr.addColorStop(1,'rgba(255,214,10,0)');X.fillStyle=gr;X.fillRect(0,0,W,300)}
X.globalCompositeOperation='lighter';
// god rays
if(t<TL.C||t>=TL.D){const rc=t<TL.C?es(sg(t,10,80))*.1:t>=TL.F?.07:.085,cx=ps.x,cy=ps.y-40;X.fillStyle='rgba(255,214,10,'+rc+')';for(let i=0;i<14;i++){const a=i*TAU/14+t*.014;X.beginPath();X.moveTo(cx,cy);X.lineTo(cx+Math.cos(a)*1000,cy+Math.sin(a)*1000);X.lineTo(cx+Math.cos(a+.11)*1000,cy+Math.sin(a+.11)*1000);X.fill()}}
// floor cracks + rune circle
if(t<TL.C){const cp=es(sg(t,14,70)),fa=1-sg(t,150,TL.C);X.strokeStyle='rgba(255,200,40,'+.9*fa+')';X.lineWidth=2;for(const pl of g.cr){const n=Math.floor(pl.length*cp);if(n<2)continue;X.beginPath();for(let i=0;i<n;i++){const q=pl[i];i?X.lineTo(g.x0+q[0],FL+6+q[1]):X.moveTo(g.x0+q[0],FL+6+q[1])}X.stroke()}}
const ra=t<TL.C?es(sg(t,8,60))*(1-sg(t,150,TL.C)):(t>=650&&t<720?1-sg(t,650,720):0);
if(ra>0){const cx=t<TL.C?g.x0:ps.x,cy=FL+2,R1=120*ra;X.strokeStyle='rgba(255,214,10,'+ra*.9+')';X.lineWidth=2;for(const k of[1,.78]){X.beginPath();X.ellipse(cx,cy,R1*k,R1*k*.24,0,0,TAU);X.stroke()}
for(let i=0;i<12;i++){const a=i*TAU/12+t*.03;X.beginPath();X.moveTo(cx+Math.cos(a)*R1*.78,cy+Math.sin(a)*R1*.19);X.lineTo(cx+Math.cos(a)*R1,cy+Math.sin(a)*R1*.24);X.stroke()}
for(let k=0;k<2;k++){X.beginPath();for(let j=0;j<=3;j++){const a=t*.02+k*TAU/6+j*TAU/3;j?X.lineTo(cx+Math.cos(a)*R1*.72,cy+Math.sin(a)*R1*.72*.24):X.moveTo(cx+Math.cos(a)*R1*.72,cy+Math.sin(a)*R1*.72*.24)}X.stroke()}}
// judgment beam + binding rings
if(t>=TL.D&&t<TL.F&&o.y<1000){const x0=ps.x+dir*8,y0=ps.y-60,y1=o.y-44,pu=.6+.4*Math.sin(t*.5);X.lineCap='round';X.strokeStyle='rgba(255,214,10,'+.22*pu+')';X.lineWidth=16;X.beginPath();X.moveTo(x0,y0);X.lineTo(o.x,y1);X.stroke();X.strokeStyle='rgba(255,250,200,'+.7*pu+')';X.lineWidth=3;X.stroke();
X.setLineDash([6,6]);X.lineDashOffset=-t*2;X.strokeStyle='rgba(255,214,10,.9)';X.lineWidth=2;for(let h=0;h<3;h++){X.beginPath();X.ellipse(o.x,o.y-18-h*28,24,6,0,0,TAU);X.stroke()}X.setLineDash([])}
X.globalCompositeOperation='source-over';
// opponent stays bright above the tint
if(t>=TL.D&&o.y<1000){dP(X,o.x,o.y,o.f,o.b,{t:M.fr,air:1,a:2,st:1});if(g.hit!=null&&t-g.hit<5){X.fillStyle='rgba(255,255,255,'+(.8-(t-g.hit)*.16)+')';X.fillRect(o.x-15,o.y-92,30,96)}}
// disintegration
if(g.snap&&t<g.tD+56){const k=sg(t,g.tD,g.tD+48);for(let r=0;r<170;r+=2){const d=dis(g,r,k),kk=d[0];if(kk>=1)continue;const jx=kk>0?kk*kk*(d[1]-.3)*80:(R()-.5)*1.5,jy=kk>0?-kk*46*(.4+d[1]):0;X.globalAlpha=1-Math.max(0,kk);X.drawImage(g.snap,0,r,140,2,g.sx+jx,g.sy+r+jy,140,2)}X.globalAlpha=1}
g.tr.forEach((q,i)=>{X.save();X.globalAlpha=.1+.3*i/g.tr.length;if(q.rot){X.translate(q.x,q.y-32);X.rotate(q.rot);X.translate(-q.x,-(q.y-32))}dP(X,q.x,q.y,g.dir,M.p[g.gi].b,{t:M.fr,air:1,a:1});X.restore()});
drawGod(g);
// ball + hoop glow
X.globalCompositeOperation='lighter';
if(t>=TL.C&&t<TL.F+30)glow(M.ball.x,M.ball.y,28+(t>=TL.D?36*sg(t,TL.D,TL.E):0),'255,214,10',.5);
if(t>=TL.F&&t<TL.F+60)glow(hx,HY,150*(1-sg(t,TL.F,TL.F+60)),'255,255,255',.85);
if(t>=TL.F&&t<TL.F+90){const k=1-sg(t,TL.F,TL.F+90),w=70*k+6,gr=X.createLinearGradient(hx-w,0,hx+w,0);gr.addColorStop(0,'rgba(255,230,120,0)');gr.addColorStop(.5,'rgba(255,255,255,'+.8*k+')');gr.addColorStop(1,'rgba(255,230,120,0)');X.fillStyle=gr;X.fillRect(hx-w,0,w*2,FL+20)}
// particles
for(const q of g.fx){const a=cl(q.l/q.m*1.4,0,1);
if(q.k==0){X.globalCompositeOperation=q.add?'lighter':'source-over';X.globalAlpha=a;X.fillStyle=q.c;X.fillRect(q.x|0,q.y|0,q.s,q.s)}
else if(q.k==1){if(q.r<=0)continue;X.globalCompositeOperation='lighter';X.globalAlpha=a;X.strokeStyle=q.c;X.lineWidth=q.w*a+1;X.beginPath();X.ellipse(q.x,q.y,q.r,q.r*q.ry,0,0,TAU);X.stroke()}
else{X.globalCompositeOperation='lighter';X.lineCap='round';X.lineJoin='round';const f=.55+.45*R();for(const pl of q.pl){X.beginPath();pl.forEach((s,i)=>i?X.lineTo(s[0],s[1]):X.moveTo(s[0],s[1]));X.globalAlpha=a*f*.28;X.strokeStyle='#ffd60a';X.lineWidth=11;X.stroke();X.globalAlpha=a*f*.85;X.strokeStyle='#fff6b0';X.lineWidth=3.5;X.stroke();X.globalAlpha=a*f;X.strokeStyle='#fff';X.lineWidth=1.3;X.stroke()}}}
X.globalAlpha=1;X.globalCompositeOperation='source-over';X.restore()}
function title(txt,x,y,size,a,col){X.save();X.globalAlpha=a;X.font=FONT(size);X.textAlign='center';X.fillStyle='#ff2a6d';X.fillText(txt,x-3,y);X.fillStyle='#05d9ff';X.fillText(txt,x+3,y);X.fillStyle='#000';X.fillText(txt,x+4,y+5);X.fillStyle=col||'#ffd60a';X.fillText(txt,x,y);X.restore()}
function dlg(g){const t=g.t,lt=t-TL.C,k=es(sg(t,TL.C-8,TL.C+6));X.fillStyle='rgba(0,0,0,'+k+')';X.fillRect(0,0,W,H);if(k<.5)return;
X.save();if(lt>60)X.translate((R()-.5)*lt*.02,(R()-.5)*lt*.02);
X.globalCompositeOperation='lighter';for(let i=0;i<46;i++){const x=(i*131+Math.sin(t*.03+i)*24+W)%W,y=H-((t*(.5+(i%5)*.25)+i*53)%(H+30));X.fillStyle=i%3?'rgba(255,200,60,.55)':'rgba(255,255,255,.5)';X.fillRect(x|0,y|0,2,2)}
const o=eo(sg(lt,12,42)),cy=190+Math.sin(t*.05)*2;
for(const d of[-1,1]){const x=400+d*92,h=22*o*(1+.4*sg(lt,100,138));glow(x,cy,(110+60*sg(lt,100,138))*o+10,'255,214,10',.5*o);X.save();X.translate(x,cy);X.rotate(d*.2);X.globalCompositeOperation='source-over';X.fillStyle='#ffd60a';X.beginPath();X.moveTo(-64,0);X.quadraticCurveTo(0,-h*1.7,64,0);X.quadraticCurveTo(0,h*1.7,-64,0);X.fill();X.fillStyle='#fff7c0';X.beginPath();X.moveTo(-40,0);X.quadraticCurveTo(0,-h,40,0);X.quadraticCurveTo(0,h,-40,0);X.fill();X.fillStyle='#000';X.fillRect(-3,-h*1.05,6,h*2.1);X.restore();X.globalCompositeOperation='lighter'}
X.globalCompositeOperation='source-over';
const n=cl(F((lt-42)/2.2),0,LINE.length),shk=lt>110?(lt-110)*.09:0;
X.font=FONT(24);X.textAlign='left';
[[0,16,300],[17,33,346]].forEach(([a0,b0,yy],li)=>{const full=LINE.slice(a0,b0),x0=400-X.measureText(full).width/2;for(let j=0;j<full.length;j++){const idx=a0+j;if(idx>=n)break;const age=lt-42-idx*2.2,pop=1+Math.max(0,1-age/7)*1.6,cx=x0+X.measureText(full.slice(0,j)).width;X.save();X.translate(cx+(R()-.5)*shk,yy+(R()-.5)*shk);X.scale(pop,pop);const ch=full[j];X.fillStyle='#ff2a6d';X.fillText(ch,-2,0);X.fillStyle='#05d9ff';X.fillText(ch,2,0);X.fillStyle=age<5?'#fff':li?(lt>110&&F(lt/4)%2?'#fff':'#ffd60a'):'#fff';X.fillText(ch,0,0);X.restore()}});
X.textAlign='center';
if(lt>=115){const cp=sg(lt,115,138);X.globalCompositeOperation='lighter';X.strokeStyle='rgba(255,255,255,'+(.4+.6*cp)+')';X.lineWidth=1.5;for(const pl of g.sc){const m=Math.floor(pl.length*cp);if(m<2)continue;X.beginPath();pl.slice(0,m).forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.stroke()}X.globalCompositeOperation='source-over'}
if(lt>60&&R()<.25){X.fillStyle='rgba(255,214,10,.5)';X.fillRect(0,F(R()*H),W,1+F(R()*2))}X.restore()}
function scr(g){const t=g.t;X.save();
if(!g.vg){g.vg=X.createRadialGradient(400,225,170,400,225,520);g.vg.addColorStop(0,'rgba(0,0,0,0)');g.vg.addColorStop(1,'rgba(0,0,0,.6)')}
X.fillStyle=g.vg;X.fillRect(0,0,W,H);
if(t>=TL.C-8&&t<TL.D)dlg(g);
if(g.flash>0){X.fillStyle='rgba(255,255,255,'+cl(g.flash,0,1)+')';X.fillRect(0,0,W,H)}
const bh=46*es(sg(t,0,22))*(1-es(sg(t,TL.G+10,TL.G+50)));X.fillStyle='#000';X.fillRect(0,0,W,bh);X.fillRect(0,H-bh,W,bh);
if(t>=6&&t<125){const sz=40+44*(1-eo(sg(t,6,22)));title('GOD MODE',400,96+(sz-40)*.2,sz,es(sg(t,6,12))*(1-sg(t,100,125))*(.85+.15*Math.sin(t*1.3)),'#ffd60a')}
if(t>=TL.D+6&&t<TL.D+90)title('JUDGMENT',400,92,26,es(sg(t,TL.D+6,TL.D+16))*(1-sg(t,TL.D+70,TL.D+90)),'#ff5a5a');
if(t>=TL.E+4&&t<TL.E+60)title('DIVINE SLAM',400,92,26,es(sg(t,TL.E+4,TL.E+12))*(1-sg(t,TL.E+40,TL.E+60)),'#fff6a0');
if(t>=TL.G+8){const k=eo(sg(t,TL.G+8,TL.G+24)),sz=lp(120,46,k),sh=(1-k)*10;X.save();X.translate((R()-.5)*sh,(R()-.5)*sh);title('DEFEATED',400,160,sz,es(sg(t,TL.G+8,TL.G+12)),'#ff3d3d');X.restore()}
if(t>=TL.G+44){const n=F((t-TL.G-44)/2),s='THE GOD WINS'.slice(0,n);if(n>0)title(s,400,204,16,1,'#fff')}
if(t>=TL.G+80){const w=g.gi?M.o.bn:M.o.an;title(String(w||'').toUpperCase().slice(0,12)+' ASCENDS',400,232,9,es(sg(t,TL.G+80,TL.G+100)),'#ffd60a')}
if(t<TL.G-1&&!M.done){X.font=FONT(7);X.textAlign='right';X.fillStyle='rgba(255,255,255,.45)';X.fillText('ESC = SKIP',790,H-12)}
X.restore()}
const _draw=draw;
draw=function(){const g=M.gm;if(!g)return _draw();
const c=g.cam,z=c.z+g.zp,cx=cl(c.x,W/2/z,W-W/2/z),cy=cl(c.y,H/2/z,H-H/2/z),sk=M.sk;
X.save();X.translate(W/2+(R()-.5)*sk*1.4,H/2+(R()-.5)*sk*1.4);X.scale(z,z);X.translate(-cx,-cy);
M.sk=0;try{_draw()}finally{M.sk=sk}
world(g);X.restore();scr(g)};
})();
