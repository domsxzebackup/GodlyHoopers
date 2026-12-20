// ===== GODLY HOOPERS: 10 MORE GOD ANIMATIONS + THE KAI vs LARRY TRAILER =====
// Loads BEFORE god.js so it can intercept the F key / GOD MODE button and pick a random cinematic.
// Animations share one "stage" (Z) so the same code runs inside a real match AND inside the trailer.
(function(){
const TAU=Math.PI*2,rn=(a,b)=>a+Math.random()*(b-a),lp=(a,b,t)=>a+(b-a)*t,sg=(t,a,b)=>cl((t-a)/(b-a),0,1),es=t=>t*t*(3-2*t),eo=t=>1-(1-t)*(1-t)*(1-t);
const GOLD=['#ffd60a','#fff6a0','#ffffff','#ffb703','#ff3d81','#a855f7'],FIRE=['#ff7a1a','#ffd60a','#ffffff','#ff3d81'],ICE=['#9fe8ff','#ffffff','#5ac8fa','#c8f1ff'],GRN=['#00ff7a','#9affc8','#ffffff','#00c2ff'];
const FONT=s=>s+'px "Press Start 2P",monospace';
const pk=a=>a[Math.floor(Math.random()*a.length)];
const snd=(Z,k)=>{if(Z.mute)return;try{({boom(){ns(.9,.2);bp(60,.35)},zap(){ns(.15,.1);bp(1800,.06)},rise(){for(let i=0;i<10;i++)setTimeout(()=>bp(180+i*90,.09),i*70)},whoosh(){ns(.5,.1)},hit(){ns(.25,.15);bp(120,.15)},chime(){[880,1109,1319].forEach((f,i)=>setTimeout(()=>bp(f,.2),i*90))},tick(){bp(900,.03)}})[k]()}catch(e){}};
const once=(Z,k,f)=>{if(!Z.ev[k]){Z.ev[k]=1;f()}};

// ---------- fx ----------
function sp(Z,x,y,vx,vy,l,s,c,gr,add){if(Z.fx.length<1400)Z.fx.push({k:0,x,y,vx,vy,l,m:l,s,c,gr:gr||0,add:add==null?1:add})}
function rg(Z,x,y,r,dr,l,c,w,ry){Z.fx.push({k:1,x,y,r,dr,l,m:l,c,w:w||4,ry:ry==null?.42:ry})}
function bt(Z,x0,y0,x1,y1,l,j){const n=10,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,m=[[x0,y0]];for(let i=1;i<n;i++){const k=i/n,o=rn(-j,j);m.push([x0+dx*k+nx*o,y0+dy*k+ny*o])}m.push([x1,y1]);Z.fx.push({k:2,pl:[m],l,m:l})}
function bu(Z,x,y,n,v,cols){for(let i=0;i<n;i++){const a=rn(0,TAU),s=rn(1,v);sp(Z,x,y,Math.cos(a)*s,Math.sin(a)*s,rn(20,50),rn(2,5),pk(cols||GOLD),.12)}}
function gl(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function ttl(c,txt,x,y,size,a,col){c.save();c.globalAlpha=a;c.font=FONT(size);c.textAlign='center';c.fillStyle='#ff2a6d';c.fillText(txt,x-3,y);c.fillStyle='#05d9ff';c.fillText(txt,x+3,y);c.fillStyle='#000';c.fillText(txt,x+4,y+5);c.fillStyle=col||'#ffd60a';c.fillText(txt,x,y);c.restore()}
function drawFx(Z){const c=Z.c;for(const q of Z.fx){const a=cl(q.l/q.m*1.4,0,1);
if(q.k==0){c.globalCompositeOperation=q.add?'lighter':'source-over';c.globalAlpha=a;c.fillStyle=q.c;c.fillRect(q.x|0,q.y|0,q.s,q.s)}
else if(q.k==1){if(q.r<=0)continue;c.globalCompositeOperation='lighter';c.globalAlpha=a;c.strokeStyle=q.c;c.lineWidth=q.w*a+1;c.beginPath();c.ellipse(q.x,q.y,q.r,q.r*q.ry,0,0,TAU);c.stroke()}
else{c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';const f=.55+.45*Math.random();for(const pl of q.pl){c.beginPath();pl.forEach((s,i)=>i?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1]));c.globalAlpha=a*f*.28;c.strokeStyle=q.col||'#ffd60a';c.lineWidth=11;c.stroke();c.globalAlpha=a*f*.85;c.strokeStyle='#fff6b0';c.lineWidth=3.5;c.stroke();c.globalAlpha=a*f;c.strokeStyle='#fff';c.lineWidth=1.3;c.stroke()}}}
c.globalAlpha=1;c.globalCompositeOperation='source-over'}

// ---------- stage ----------
function snapOp(Z){try{const e=document.createElement('canvas');e.width=140;e.height=170;const x=e.getContext('2d');dP(x,70,150,-Z.dir,Z.ob,{t:0,air:1,a:2});return e}catch(e){return null}}
function mkZ(c,o){const Z={c,fr:0,t:0,fx:[],ev:{},flash:0,shake:0,tint:null,cam:{x:400,y:225,z:1},gb:o.gb,ob:o.ob,dir:o.dir,hx:o.hx,mute:o.mute,
gx0:o.gx,ox0:o.ox,gx:o.gx,gy:FL,ga:1,gair:0,gr:0,gcr:0,grot:0,gal:1,gw:0,gwc:0,gd:1,gha:1,ox:o.ox,oy:FL,ov:1,orot:0,oal:1,osx:1,osy:1,otint:null,bx:o.gx+o.dir*6,by:FL-66,br:0,bv:1,net:0,ms:[],gh:[],cl:[],bf:null,hole:null,extra:{}};
Z.opS=snapOp(Z);return Z}
const hold=Z=>{Z.bx=Z.gx+Z.dir*6;Z.by=Z.gy-66};
function fall(Z){if(!Z.bf)Z.bf={y:HY+6,v:2};const b=Z.bf;b.y+=b.v;b.v+=.5;if(b.y>FL-9){b.y=FL-9;b.v*=-.55;if(Math.abs(b.v)<1.1)b.v=0}Z.bx=Z.hx;Z.by=b.y}
function dunk(Z,t,a,b,x0,y0,apex){const s=sg(t,a,b),e=es(s);Z.gx=lp(x0,Z.hx-Z.dir*7,e);Z.gy=lp(y0,HY+86,e)-(apex==null?110:apex)*Math.sin(Math.PI*s);Z.gair=1;Z.ga=1;Z.gr=0;hold(Z);if(s>.55){Z.bx=lp(Z.bx,Z.hx,sg(s,.8,1));Z.by=lp(Z.by,HY+10,sg(s,.8,1))}}
function slam(Z,x){Z.net=40;rg(Z,Z.hx,HY+4,0,15,36,'#ffffff',7,1);rg(Z,Z.hx,HY+4,-30,19,40,'#ffd60a',5,1);rg(Z,Z.hx,FL,6,24,60,'#ffd60a',8,.42);for(let i=0;i<130;i++){const a=rn(0,TAU),v=rn(2,14);sp(Z,Z.hx,HY+4,Math.cos(a)*v,Math.sin(a)*v,rn(40,90),rn(3,6),pk(x||GOLD),.18)}Z.flash=1;Z.shake=30;snd(Z,'boom')}
function rest(Z,t,sc){Z.gx=lp(Z.hx-Z.dir*7,Z.hx-Z.dir*120,es(sg(t,sc+20,sc+80)));Z.gy=lp(HY+86,FL,eo(sg(t,sc+18,sc+60)));Z.gair=t<sc+55?1:0;Z.ga=1;fall(Z)}
function embers(Z,t,t0,cols){if(t>t0&&t%2==0)sp(Z,rn(0,W),FL+rn(-10,10),rn(-.5,.5),-rn(.6,2.4),rn(50,110),rn(2,4),pk(cols||FIRE),-.01)}

// ---------- sprites ----------
function wing(Z,x,y,s,wc){const c=Z.c,fl=Math.sin(Z.fr*.09)*.16+Math.sin(Z.fr*.31)*.025;c.save();
for(const d of[-1,1])for(let L=0;L<2;L++)for(let k=0;k<7;k++){const base=-1.55+k*.3+fl*(1+k*.08)*(L?.7:1),len=((L?34:56-k*2.5)*s+8),ang=d>0?base:Math.PI-base,rx=x+d*6,ry=y-58,tx=rx+Math.cos(ang)*len*1.05,ty=ry+Math.sin(ang)*len*1.05,w=L?4.5:5.5,nx=-Math.sin(ang)*w,ny=Math.cos(ang)*w;
c.beginPath();c.moveTo(rx+nx,ry+ny);c.lineTo(tx,ty);c.lineTo(rx-nx,ry-ny);c.closePath();
c.fillStyle=wc?(L?'rgba(255,214,10,.95)':'rgba(255,'+Math.floor(120+k*12)+',20,'+(.95-k*.03)+')'):(L?'rgba(255,255,255,.95)':'rgba(255,238,170,'+(.95-k*.03)+')');c.fill();c.strokeStyle=wc?'rgba(255,90,0,.9)':'rgba(255,196,40,.9)';c.lineWidth=1;c.stroke()}c.restore()}
function gAt(Z,x,y,o){o=o||{};const c=Z.c;c.save();c.globalAlpha=o.al==null?1:o.al;if(o.rot){c.translate(x,y-32);c.rotate(o.rot);c.translate(-x,-(y-32))}
if(o.sy){c.translate(x,y);c.scale(o.sx||1,o.sy);c.translate(-x,-y)}
if(o.w>0)wing(Z,x,y,o.w,o.wc);
if(!o.noaura){c.globalCompositeOperation='lighter';gl(c,x,y-40,o.gr||70,'255,225,110',.28);c.globalCompositeOperation='source-over'}
dP(c,x,y,o.f||Z.dir,Z.gb,{t:Z.fr,air:o.air?1:0,a:o.a==null?1:o.a,r:o.r||0,cr:o.cr||0,hx:Z.bx,hy:Z.by});
if(Z.gha&&!o.noaura){c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,240,150,.5)';c.lineWidth=7;c.beginPath();c.ellipse(x,y-104,15,4.5,0,0,TAU);c.stroke();c.globalCompositeOperation='source-over';c.strokeStyle='#fff7b0';c.lineWidth=2.5;c.beginPath();c.ellipse(x,y-104,15,4.5,0,0,TAU);c.stroke()}
c.restore()}
const drawGod=Z=>{if(Z.gd)gAt(Z,Z.gx,Z.gy,{al:Z.gal,rot:Z.grot,a:Z.ga,air:Z.gair,r:Z.gr,cr:Z.gcr,w:Z.gw,wc:Z.gwc})};
function tinted(Z,k,col){Z.ti=Z.ti||{};if(!Z.ti[k]&&Z.opS){const e=document.createElement('canvas');e.width=140;e.height=170;const x=e.getContext('2d');x.drawImage(Z.opS,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=col;x.fillRect(0,0,140,170);Z.ti[k]=e}return Z.ti[k]}
function drawOp(Z,img){if(!Z.ov||!Z.opS)return;const c=Z.c;c.save();c.globalAlpha=cl(Z.oal,0,1);c.translate(Z.ox,Z.oy-32);if(Z.orot)c.rotate(Z.orot);c.scale(Z.osx,Z.osy);c.imageSmoothingEnabled=false;c.drawImage(img||Z.opS,-70,-118);
if(Z.otint){const t=tinted(Z,Z.otint[0],Z.otint[0]);if(t){c.globalAlpha=cl(Z.oal,0,1)*Z.otint[1];c.drawImage(t,-70,-118)}}c.restore()}
function hoopNet(Z){if(Z.net>0){const c=Z.c;c.fillStyle='rgba(255,255,255,.95)';for(let y=0;y<30;y+=3)for(const k of[-12,-6,0,6,12])c.fillRect(Z.hx+k*(1-y/40)+Math.sin(Z.fr*.5+y*.2)*Z.net*.14*(y/30)-1,HY+6+y,2,3)}}
function ballD(Z){if(!Z.bv)return;const c=Z.c;c.globalCompositeOperation='lighter';gl(c,Z.bx,Z.by,26,'255,214,10',.4);c.globalCompositeOperation='source-over';ball(c,Z.bx,Z.by,Z.br,Z.gb.bk)}

// ---------- the 10 animations ----------
const A=[
// 0 -------------------------------------------------------------
{n:'METEOR STRIKE',c:'#ff7a1a',d:380,sc:262,
u(Z,t){const d=Z.dir,hx=Z.hx;Z.tint=['50,8,0',.5*es(sg(t,0,40))*(1-sg(t,300,350))];if(t==1)snd(Z,'rise');
if(t<190){Z.gx=Z.gx0;Z.gy=FL-34*es(sg(t,8,50))+Math.sin(t*.12)*3;Z.gair=1;Z.ga=1;hold(Z)}
if(t>=30&&t<230&&t%8==0)Z.ms.push({x:rn(60,740)-d*160,y:-30,vx:d*5,vy:13,r:rn(8,14)});
if(t==150)Z.ms.push({big:1,x0:Z.ox0-d*260,y0:-200,r:40,x:Z.ox0-d*260,y:-200});
for(let i=Z.ms.length-1;i>=0;i--){const m=Z.ms[i];if(m.big){const s=sg(t,150,186);m.x=lp(m.x0,Z.ox0,s);m.y=lp(m.y0,FL-34,s*s)}else{m.x+=m.vx;m.y+=m.vy;if(m.y>FL-8){bu(Z,m.x,FL-6,12,6,FIRE);rg(Z,m.x,FL,4,6,18,'#ff7a1a',3);Z.ms.splice(i,1);continue}}sp(Z,m.x,m.y,rn(-1,1),rn(-1,1),18,rn(3,7),pk(FIRE),0)}
if(t==186){Z.ms=Z.ms.filter(m=>!m.big);rg(Z,Z.ox0,FL,6,22,50,'#ffffff',8,.42);rg(Z,Z.ox0,FL,-20,26,50,'#ff7a1a',6,.42);bu(Z,Z.ox0,FL-30,90,13,FIRE);Z.flash=1;Z.shake=34;snd(Z,'boom');Z.of={vx:d*10,vy:-13};Z.otint=['#ff5a00',.55]}
if(Z.of){Z.ox+=Z.of.vx;Z.oy+=Z.of.vy;Z.of.vy+=.7;Z.orot+=.35*d;Z.oal=1-sg(t,186,250)}
if(t>=190&&t<240){const s=es(sg(t,190,240));Z.gx=lp(Z.gx0,hx-d*110,s);Z.gy=FL;Z.gair=0;Z.gr=t*.9;Z.ga=4;Z.bx=Z.gx+d*15;Z.by=FL-10-Math.abs(Math.sin(t*.4))*34}
if(t>=240&&t<=Z.sc)dunk(Z,t,240,262,hx-d*110,FL,100);
if(t==Z.sc)slam(Z,FIRE);
if(t>Z.sc)rest(Z,t,Z.sc);embers(Z,t,Z.sc,FIRE)},
w(Z){const c=Z.c,t=Z.t;if(t>=150&&t<186){const s=sg(t,150,186),r=lp(5,64,s);c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(Z.ox0,FL+2,r,r*.25,0,0,TAU);c.fill()}
for(const m of Z.ms){c.globalCompositeOperation='lighter';gl(c,m.x,m.y,m.r*3,'255,122,26',.5);c.globalCompositeOperation='source-over';c.fillStyle='#7a2a0a';c.beginPath();c.arc(m.x,m.y,m.r,0,TAU);c.fill();c.fillStyle='#ff7a1a';c.beginPath();c.arc(m.x-m.r*.2,m.y-m.r*.2,m.r*.7,0,TAU);c.fill()}
drawOp(Z);drawGod(Z);ballD(Z);hoopNet(Z)}},
// 1 -------------------------------------------------------------
{n:'BLACK HOLE',c:'#a855f7',d:380,sc:268,
u(Z,t){const d=Z.dir,hx=Z.hx,hr=t<200?90*es(sg(t,0,70)):90*(1-es(sg(t,200,226)));Z.hole={x:400,y:185,r:hr};Z.tint=['10,0,30',.55*es(sg(t,0,50))*(1-sg(t,240,300))];if(t==1)snd(Z,'rise');
if(t<225){Z.gx=Z.gx0;Z.gy=FL-20*es(sg(t,40,70))+Math.sin(t*.1)*3;Z.gair=1;Z.ga=1;hold(Z)}
if(t>=60&&t<200){const s=sg(t,60,200),H0=Z.hole,ang0=Math.atan2(FL-H0.y,Z.ox0-H0.x),dist=Math.hypot(Z.ox0-H0.x,FL-H0.y),ang=ang0+s*s*TAU*2.5,r=dist*(1-es(s));Z.ox=H0.x+Math.cos(ang)*r;Z.oy=H0.y+Math.sin(ang)*r+32;Z.osx=1-.75*s;Z.osy=1+1.2*s;Z.orot=ang+Math.PI/2;Z.oal=1-s*s*s;Z.otint=['#a855f7',.5*s]}
if(t==200){Z.ov=0;rg(Z,Z.hole.x,Z.hole.y,5,10,40,'#ffffff',6,1);bu(Z,Z.hole.x,Z.hole.y,60,10,['#a855f7','#ffffff','#ff2ad4']);Z.flash=.8;Z.shake=22;snd(Z,'boom')}
if(t>60&&t<205){const a=rn(0,TAU),r=rn(140,360),H0=Z.hole;sp(Z,H0.x+Math.cos(a)*r,H0.y+Math.sin(a)*r*.7,-Math.cos(a)*r/30-Math.sin(a)*2,-Math.sin(a)*r*.7/30+Math.cos(a)*2,30,rn(2,4),pk(['#a855f7','#ff2ad4','#ffffff','#05d9ff']),0)}
if(t>=226&&t<=Z.sc){const x0=Z.gx0,s=es(sg(t,226,Z.sc));if(t<250){Z.gx=lp(Z.gx0,hx-d*200,es(sg(t,226,250)));Z.gy=lp(FL-20,260,es(sg(t,226,250)));Z.gair=1;hold(Z)}else dunk(Z,t,250,Z.sc,hx-d*200,260,60);if(t%2==0)sp(Z,Z.gx,Z.gy-40,rn(-1,1),rn(-1,1),24,rn(4,7),pk(['#ff3d81','#ffd60a','#05d9ff','#a855f7']),0)}
if(t==226){rg(Z,400,185,10,18,40,'#a855f7',6,1);Z.flash=.7}
if(t==Z.sc)slam(Z,['#a855f7','#ffffff','#ffd60a']);
if(t>Z.sc)rest(Z,t,Z.sc)},
w(Z){const c=Z.c,H0=Z.hole,t=Z.t;if(H0&&H0.r>2){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){c.strokeStyle=['#ff2ad4','#a855f7','#05d9ff','#ffffff','#ffd60a'][i];c.globalAlpha=.55;c.lineWidth=3;c.beginPath();c.ellipse(H0.x,H0.y,H0.r*(1.3+i*.22),H0.r*(.45+i*.08),t*.03*(i%2?-1:1),0,TAU);c.stroke()}c.restore();const g=c.createRadialGradient(H0.x,H0.y,0,H0.x,H0.y,H0.r*1.1);g.addColorStop(0,'#000');g.addColorStop(.8,'#000');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(H0.x,H0.y,H0.r*1.1,0,TAU);c.fill()}
drawOp(Z);drawGod(Z);ballD(Z);hoopNet(Z)}},
// 2 -------------------------------------------------------------
{n:'TIME FREEZE',c:'#9fe8ff',d:360,sc:252,
u(Z,t){const d=Z.dir,hx=Z.hx;Z.tint=['20,40,80',.5*es(sg(t,0,40))*(1-sg(t,262,330))];if(t==1)snd(Z,'tick');if(t<70){Z.gx=Z.gx0;Z.gy=FL;Z.ga=1;Z.gair=0;hold(Z)}
if(t%12==0&&t<250)snd(Z,'tick');
if(t==50){Z.otint=['#9fe8ff',.55];Z.orot=.08*-d;rg(Z,Z.ox0,FL-40,5,14,30,'#9fe8ff',5,1);bu(Z,Z.ox0,FL-40,30,6,ICE);snd(Z,'zap')}
if(t>=70&&t<210){const s=es(sg(t,70,210));Z.gx=lp(Z.gx0,hx-d*150,s);Z.gy=FL;Z.gair=0;Z.gr=t*.6;Z.ga=4;Z.bx=Z.gx+d*15;Z.by=FL-10-Math.abs(Math.sin(t*.25))*30}
if(t>=210&&t<=Z.sc)dunk(Z,t,210,Z.sc,hx-d*150,FL,70);
if(t==Z.sc){Z.net=40;rg(Z,hx,HY+4,0,12,36,'#9fe8ff',6,1);Z.flash=.5}
if(t==Z.sc+10){Z.ov=0;Z.shatter=1;for(let i=0;i<90;i++){const a=rn(0,TAU),v=rn(2,12);sp(Z,Z.gx0<0?0:400,225,Math.cos(a)*v,Math.sin(a)*v,rn(40,90),rn(3,7),pk(ICE),.15)}bu(Z,Z.ox0,FL-40,80,12,ICE);Z.flash=1;Z.shake=26;snd(Z,'boom')}
if(t<Z.sc+10&&t%3==0)sp(Z,rn(0,W),rn(0,FL),0,.05,60,rn(2,4),pk(ICE),0);
if(t>Z.sc)rest(Z,t,Z.sc)},
w(Z){const c=Z.c,t=Z.t;if(t<Z.sc+10){const r=150*es(sg(t,8,50)),cx=Z.gx,cy=Z.gy-50,sp2=t<Z.sc?-1:1;c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(159,232,255,.8)';c.lineWidth=4;c.beginPath();c.arc(cx,cy,r,0,TAU);c.stroke();c.lineWidth=2;for(let i=0;i<12;i++){const a=i*TAU/12;c.beginPath();c.moveTo(cx+Math.cos(a)*r*.88,cy+Math.sin(a)*r*.88);c.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);c.stroke()}
c.lineWidth=5;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(-t*.35*-sp2)*r*.8,cy+Math.sin(-t*.35*-sp2)*r*.8);c.stroke();c.lineWidth=7;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(-t*.03*-sp2)*r*.55,cy+Math.sin(-t*.03*-sp2)*r*.55);c.stroke();c.restore()}
if(Z.ov&&t>=50){c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(159,232,255,.35)';for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.28,h=40+((i*37)%5)*10;c.beginPath();c.moveTo(Z.ox+Math.cos(a)*14,FL);c.lineTo(Z.ox+Math.cos(a)*(14+h*.35),FL-h);c.lineTo(Z.ox+Math.cos(a)*14+10,FL);c.fill()}c.restore()}
drawOp(Z);drawGod(Z);ballD(Z);hoopNet(Z)}},
// 3 -------------------------------------------------------------
{n:'TSUNAMI',c:'#5ac8fa',d:390,sc:300,
u(Z,t){const d=Z.dir,hx=Z.hx,xs=Z.gx0-d*520;Z.wf=lp(xs,hx+d*90,sg(t,30,265));Z.wa=t<265?1:1-sg(t,285,350);Z.tint=['0,30,70',.4*es(sg(t,0,40))*(1-sg(t,300,360))];if(t==1)snd(Z,'rise');
const hAt=x=>{const rel=(Z.wf-x)*d;if(rel<0)return 0;return(34+Math.sin(x*.05+t*.2)*5+120*Math.exp(-rel/150))*Z.wa};Z.hAt=hAt;
if(t<75){Z.gx=Z.gx0;Z.gy=FL;Z.ga=1;Z.gair=0;hold(Z)}
else if(t<250){const gx=Math.min(Math.max(Z.wf-d*60,-100),hx-d*100);Z.gx=t<95?lp(Z.gx0,gx,es(sg(t,75,95))):gx;Z.gy=lp(FL,FL-hAt(Z.gx)*.92,es(sg(t,70,95)));Z.gair=1;Z.ga=1;hold(Z)}
if(!Z.ev.hit&&(Z.wf-Z.ox0)*d>=0&&t>40){Z.ev.hit=t;Z.of={vx:d*9,vy:-14};Z.otint=['#5ac8fa',.5];bu(Z,Z.ox0,FL-40,70,10,ICE);rg(Z,Z.ox0,FL,6,18,40,'#ffffff',6);Z.flash=.5;Z.shake=22;snd(Z,'hit')}
if(Z.of){Z.ox+=Z.of.vx;Z.oy+=Z.of.vy;Z.of.vy+=.6;Z.orot+=.3*d;Z.oal=1-sg(t,Z.ev.hit,Z.ev.hit+70)}
if(t>=250&&t<=Z.sc){const x0=hx-d*100,y0=FL-hAt(x0)*.92;dunk(Z,t,250,Z.sc,x0,Math.min(y0,FL-50),90)}
if(t==Z.sc)slam(Z,ICE);if(t>Z.sc)rest(Z,t,Z.sc);
if(t<350&&t%2==0){const x=Z.wf-d*rn(0,60),y=FL-hAt(x);sp(Z,x,y,-d*rn(0,3),-rn(1,5),30,rn(2,4),'#ffffff',.25)}},
w(Z){const c=Z.c,d=Z.dir,t=Z.t;if(Z.wa>0.01&&Z.hAt){const x0=Z.wf-d*560,step=8*d;c.save();c.globalAlpha=.85*Z.wa;const g=c.createLinearGradient(0,FL-150,0,FL+60);g.addColorStop(0,'#5ac8fa');g.addColorStop(1,'#0a4fa8');c.fillStyle=g;c.beginPath();c.moveTo(x0,H);for(let i=0;i<=70;i++){const x=x0+i*step;c.lineTo(x,FL-Z.hAt(x))}c.lineTo(Z.wf+d*2,H);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=3;c.beginPath();for(let i=0;i<=70;i++){const x=x0+i*step,y=FL-Z.hAt(x);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.restore()}
drawOp(Z);drawGod(Z);ballD(Z);hoopNet(Z)}},
// 4 -------------------------------------------------------------
{n:'DRAGON RIDER',c:'#ffb703',d:410,sc:300,
u(Z,t){const d=Z.dir,hx=Z.hx;Z.tint=['40,10,0',.35*es(sg(t,0,40))*(1-sg(t,320,380))];if(t==1)snd(Z,'rise');
const K=[[Z.gx0-d*300,-50,0],[Z.gx0,FL-120,70],[Z.gx0+d*50,170,105],[Z.ox0-d*80,210,160],[Z.ox0-d*60,215,205],[hx-d*220,130,250],[hx-d*100,HY-30,280],[hx+d*260,-120,360],[hx+d*300,-200,420]];
Z.dpath=T2=>{const tt=Math.max(0,T2);let i=0;while(i<K.length-2&&tt>K[i+1][2])i++;const a=K[i],b=K[i+1],s=es(cl((tt-a[2])/(b[2]-a[2]),0,1));return[lp(a[0],b[0],s),lp(a[1],b[1],s)+Math.sin(tt*.12)*14]};
Z.dh=Z.dpath(t);
if(t<95){Z.gx=Z.gx0;Z.gy=FL;Z.ga=1;Z.gair=0;hold(Z)}
else if(t<280){const s3=Z.dpath(t-9);Z.gx=s3[0];Z.gy=s3[1]+30;Z.gair=1;Z.ga=1;hold(Z)}
if(t>=150&&t<205){const hd=Z.dh,a=Math.atan2(FL-40-hd[1],Z.ox0-hd[0]);for(let i=0;i<4;i++){const s=rn(7,11),aa=a+rn(-.14,.14);sp(Z,hd[0]+Math.cos(a)*30,hd[1]+Math.sin(a)*30,Math.cos(aa)*s,Math.sin(aa)*s,rn(14,26),rn(4,9),pk(FIRE),0)}if(t%10==0)snd(Z,'whoosh')}
if(t>=175&&t<215){Z.otint=['#ff3d00',.2+.6*sg(t,175,215)]}
if(t==215){Z.ov=0;bu(Z,Z.ox0,FL-40,70,9,['#555','#777','#ff7a1a']);for(let i=0;i<40;i++)sp(Z,Z.ox0+rn(-20,20),FL-rn(0,80),rn(-1,1),-rn(.5,2.5),rn(60,110),rn(2,4),'#666',-.01,0);rg(Z,Z.ox0,FL,6,16,40,'#ff7a1a',6);Z.flash=.6;Z.shake=20;snd(Z,'boom')}
if(t>=280&&t<=Z.sc){const s3=Z.dpath(280-9);dunk(Z,t,280,Z.sc,s3[0],s3[1]+30,60)}
if(t==Z.sc)slam(Z,FIRE);if(t>Z.sc)rest(Z,t,Z.sc);embers(Z,t,Z.sc,FIRE)},
w(Z){const c=Z.c,t=Z.t,n=28;c.save();for(let i=n;i>=0;i--){const p=Z.dpath(t-i*3.4),r=lp(20,5,i/n),y0=p[1];c.fillStyle=i%2?'#ffb703':'#ff7a1a';c.beginPath();c.arc(p[0],p[1],r,0,TAU);c.fill();c.strokeStyle='#7a2a0a';c.lineWidth=1.5;c.stroke();if(i%3==0&&i>1){c.fillStyle='#fff6a0';c.beginPath();c.moveTo(p[0]-4,p[1]-r);c.lineTo(p[0],p[1]-r-8);c.lineTo(p[0]+4,p[1]-r);c.fill()}
if(i==5||i==6){const f=Math.sin(t*.25)*18;c.fillStyle='rgba(255,122,26,.85)';c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]-Z.dir*50,p[1]-48+f);c.lineTo(p[0]+Z.dir*20,p[1]-6);c.fill();c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]-Z.dir*50,p[1]+48-f);c.lineTo(p[0]+Z.dir*20,p[1]+6);c.fill()}}
const h=Z.dh;c.fillStyle='#ffd60a';c.beginPath();c.arc(h[0],h[1],26,0,TAU);c.fill();c.strokeStyle='#7a2a0a';c.lineWidth=2;c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(h[0]+Z.dir*8,h[1]-6,6,0,TAU);c.fill();c.fillStyle='#111';c.beginPath();c.arc(h[0]+Z.dir*10,h[1]-6,3,0,TAU);c.fill();c.fillStyle='#ff3d00';c.beginPath();c.moveTo(h[0]-Z.dir*6,h[1]-24);c.lineTo(h[0]-Z.dir*14,h[1]-46);c.lineTo(h[0]+Z.dir*4,h[1]-26);c.fill();c.restore();
drawOp(Z);drawGod(Z);ballD(Z);hoopNet(Z)}},
// 5 -------------------------------------------------------------
{n:'SUPERNOVA',c:'#fff6a0',d:350,sc:178,
u(Z,t){const d=Z.dir,hx=Z.hx;Z.tint=['0,0,16',.7*es(sg(t,0,40))*(1-sg(t,100,150))];if(t==1)snd(Z,'rise');
Z.wr=t<80?0:lp(0,980,es(sg(t,80,118)));Z.wal=t<118?1:1-sg(t,118,200);
if(t<116){Z.gx=Z.gx0;Z.gy=FL-90*es(sg(t,10,80))+Math.sin(t*.1)*3;Z.gair=1;Z.ga=1;hold(Z)}
if(t<80){const a=rn(0,TAU),r=rn(120,380),cx=Z.gx0,cy=FL-130,l=26;sp(Z,cx+Math.cos(a)*r,cy+Math.sin(a)*r*.6,-Math.cos(a)*r/l,-Math.sin(a)*r*.6/l,l,rn(2,4),pk(GOLD),0)}
if(t==116){Z.ov=0;Z.gx=hx-d*7;Z.gy=HY+170;Z.flash=1;Z.shake=30;snd(Z,'boom');for(let i=0;i<70;i++)sp(Z,Z.ox0+rn(-24,24),FL-rn(0,90),rn(-.6,.6),rn(.3,1.6),rn(80,140),rn(2,4),'#777',.02,0)}
if(t>116&&t<160){const s=es(sg(t,118,160));Z.gx=hx-d*7;Z.gy=lp(HY+170,HY+86,s);Z.gair=1;Z.ga=1;hold(Z);Z.by=Z.gy-100}
if(t>=160&&t<=Z.sc){Z.ga=1;Z.gy=HY+86;Z.bx=lp(Z.gx+d*6,hx,sg(t,160,Z.sc));Z.by=lp(Z.gy-100,HY+10,sg(t,160,Z.sc))}
if(t==Z.sc)slam(Z,GOLD);if(t>Z.sc)rest(Z,t,Z.sc);
if(t>=Z.sc&&(t-Z.sc)%40==0)rg(Z,hx,HY+30,10,14,50,'#ffd60a',5,1);embers(Z,t,Z.sc,GOLD)},
w(Z){const c=Z.c,t=Z.t;if(t>=116){c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,214,10,.1)';for(let i=0;i<14;i++){const a=i*TAU/14+t*.014;c.beginPath();c.moveTo(Z.hx,HY+40);c.lineTo(Z.hx+Math.cos(a)*1000,HY+40+Math.sin(a)*1000);c.lineTo(Z.hx+Math.cos(a+.11)*1000,HY+40+Math.sin(a+.11)*1000);c.fill()}c.restore()}
if(t<116){c.save();c.globalCompositeOperation='lighter';gl(c,Z.gx,Z.gy-40,30+120*es(sg(t,0,80)),'255,246,160',.55);c.restore()}
drawOp(Z);drawGod(Z);ballD(Z);hoopNet(Z)},
w2(Z){if(Z.wr>0&&Z.wal>0){const c=Z.c,g=c.createRadialGradient(Z.gx0,FL-130,0,Z.gx0,FL-130,Z.wr);g.addColorStop(0,'rgba(255,255,255,'+Z.wal+')');g.addColorStop(.85,'rgba(255,255,255,'+Z.wal+')');g.addColorStop(1,'rgba(255,230,120,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}}},
// 6 -------------------------------------------------------------
{n:'CLONE ARMY',c:'#ffd60a',d:370,sc:262,
u(Z,t){const d=Z.dir,hx=Z.hx,N=8;Z.tint=['20,10,40',.35*es(sg(t,0,30))*(1-sg(t,270,330))];if(t==1)snd(Z,'rise');
if(t<170){Z.gx=Z.gx0;Z.gy=FL;Z.ga=1;Z.gair=0}if(t<40)hold(Z);
if(t==40){Z.flash=.8;Z.shake=14;snd(Z,'boom');for(let i=0;i<N;i++){const x=lp(Z.gx0,hx-d*60,(i+1)/(N+1));rg(Z,x,FL,4,10,26,'#ffd60a',4)}}
Z.cl=[];if(t>=40&&t<235){for(let i=0;i<N;i++){let x=lp(Z.gx0,hx-d*60,(i+1)/(N+1)),y=FL,air=0;const ph=(t-40-i*6);
if(t>=100&&t<150){const s=es(sg(t,100,150)),a=i/N*TAU+t*.06,ca=Z.ox0+Math.cos(a)*100,cb=FL-Math.max(0,Math.sin(a))*0+Math.sin(a)*0;x=lp(x,ca,s);y=FL-8*Math.abs(Math.sin(a)*s)}
if(t>=150&&t<175){const a=i/N*TAU+t*.06,s=sg(t,150,175);x=lp(Z.ox0+Math.cos(a)*100,Z.ox0,es(s))}
if(t>=175){const s=es(sg(t,175,230));x=lp(Z.ox0,hx-d*70,s)+Math.cos(i)*(1-s)*40}
if(ph>0&&t<100)air=Math.sin(ph*.15)>.7?1:0;Z.cl.push({x,y:air?FL-40:y,air,al:.7*(1-sg(t,215,240)),a:i%2?4:1})}}
if(t==150){Z.of={vx:d*8,vy:-10};Z.otint=['#ffd60a',.5];Z.flash=1;Z.shake=26;bu(Z,Z.ox0,FL-40,60,10,GOLD);snd(Z,'hit');Z.ofs=t}
if(Z.of){Z.ox+=Z.of.vx;Z.oy+=Z.of.vy;Z.of.vy+=.6;Z.orot+=.25*d;Z.oal=1-sg(t,150,215)}
if(t>=170&&t<235){const s=es(sg(t,170,235));Z.gx=lp(Z.gx0,hx-d*70,s);Z.gair=0;Z.gr=t*.9;Z.ga=4;Z.bx=Z.gx+d*15;Z.by=FL-10-Math.abs(Math.sin(t*.4))*34}
else if(t>=40&&t<170){const k=Math.floor((t-60)/12),a=Z.cl[cl(k,0,N-1)],b=Z.cl[cl(k+1,0,N-1)],s=((t-60)%12)/12;if(t>=60&&a&&b){Z.bx=lp(a.x,b.x,s);Z.by=lp(a.y-70,b.y-70,s)-40*Math.sin(Math.PI*s)}else{hold(Z)}}
if(t>=235&&t<=Z.sc)dunk(Z,t,235,Z.sc,hx-d*70,FL,100);
if(t==235){for(let i=0;i<N;i++)bu(Z,hx-d*70,FL-50,8,7,GOLD);Z.flash=.5}
if(t==Z.sc)slam(Z,GOLD);if(t>Z.sc)rest(Z,t,Z.sc)},
w(Z){for(const q of Z.cl)gAt(Z,q.x,q.y,{al:q.al,a:q.a,air:q.air,noaura:1,r:Z.t*.8});drawOp(Z);drawGod(Z);ballD(Z);hoopNet(Z)}},
// 7 -------------------------------------------------------------
{n:'EARTHQUAKE',c:'#c98a4a',d:370,sc:244,
u(Z,t){const d=Z.dir,hx=Z.hx;Z.tint=['40,20,0',.3*es(sg(t,0,40))*(1-sg(t,260,330))];if(t==1)snd(Z,'boom');
if(!Z.cr){Z.cr=[];for(let k=0;k<7;k++){let x=Z.gx0,y=FL+6;const pl=[[x,y]],dir=k<3?d:k<5?-d:d,tg=k<3?Z.ox0:hx;for(let s=0;s<14;s++){x+=dir*rn(20,46);y+=rn(-6,10);pl.push([x,Math.min(H-4,Math.max(FL+2,y))])}Z.cr.push(pl)}}
if(t<130)Z.shake=Math.max(Z.shake,5+4*Math.sin(t*.8));
Z.pit=t>=90?lp(0,78,es(sg(t,90,125))):0;
if(t>=108){const s=t-108;Z.oy=FL+Math.min(400,s*s*.5);Z.orot=.25*s/40*d;Z.oal=1-sg(t,150,200);if(t==108)snd(Z,'hit');if(t<160&&t%2==0)sp(Z,Z.ox0+rn(-60,60),FL,rn(-2,2),-rn(2,8),rn(30,60),rn(3,6),pk(['#8a5a2a','#555','#c98a4a']),.4,0)}
if(t<130){Z.gx=Z.gx0;Z.gy=FL;Z.ga=1;Z.gair=0;hold(Z);Z.gcr=t>110?6:0}
if(t==150){rg(Z,Z.gx0,FL,6,22,50,'#ffffff',8,.42);rg(Z,Z.gx0,FL,-20,26,50,'#ffb703',6,.42);Z.flash=1;Z.shake=32;snd(Z,'boom');for(let i=0;i<60;i++)sp(Z,Z.gx0+rn(-20,20),FL-4,rn(-8,8),-rn(2,11),rn(30,70),rn(3,7),pk(['#8a5a2a','#555','#c98a4a','#ffd60a']),.4,0)}
if(t>=130&&t<150){Z.gx=Z.gx0;Z.gy=FL;Z.gcr=6;Z.ga=1;hold(Z)}
Z.gcr=t>=130&&t<150?6:0;
if(t>=150&&t<=Z.sc)dunk(Z,t,150,Z.sc,Z.gx0,FL,250);
if(t==Z.sc)slam(Z,['#ffd60a','#c98a4a','#ffffff']);if(t>Z.sc)rest(Z,t,Z.sc)},
w(Z){const c=Z.c,t=Z.t;c.save();c.globalCompositeOperation='lighter';c.lineCap='round';if(Z.cr)for(const pl of Z.cr){const n=Math.floor(pl.length*es(sg(t,6,110)));if(n<2)continue;c.beginPath();for(let i=0;i<n;i++)i?c.lineTo(pl[i][0],pl[i][1]):c.moveTo(pl[i][0],pl[i][1]);c.strokeStyle='rgba(255,100,20,.35)';c.lineWidth=9;c.stroke();c.strokeStyle='#ffb703';c.lineWidth=2.5;c.stroke()}c.restore();
if(Z.pit>1){c.fillStyle='#000';c.beginPath();c.ellipse(Z.ox0,FL+6,Z.pit,Z.pit*.24,0,0,TAU);c.fill();c.strokeStyle='#8a5a2a';c.lineWidth=3;c.stroke()}
drawOp(Z);drawGod(Z);ballD(Z);hoopNet(Z)}},
// 8 -------------------------------------------------------------
{n:'PHOENIX RISING',c:'#ff5a1a',d:390,sc:276,
u(Z,t){const d=Z.dir,hx=Z.hx;Z.tint=['60,10,0',.45*es(sg(t,0,40))*(1-sg(t,300,370))];if(t==1)snd(Z,'rise');
Z.gw=t<30?0:Z.t<Z.sc?2.1*es(sg(t,30,90)):2.1*(1-sg(t,Z.sc+20,Z.sc+90));Z.gwc=1;
if(t<60){Z.gx=Z.gx0;Z.gy=FL;Z.ga=1;Z.gair=0;hold(Z);if(t%8==0)rg(Z,Z.gx0,FL,10,6,36,'#ff7a1a',5)}
if(t>=60&&t<150){Z.gx=Z.gx0;Z.gy=lp(FL,170,es(sg(t,60,150)))+Math.sin(t*.2)*4;Z.gair=1;Z.ga=1;hold(Z)}
if(t==110)Z.ev.wv=1;
if(t>=110&&t<200){const fx=Z.gx0+d*(t-110)*9;for(let i=0;i<3;i++)sp(Z,fx,FL-rn(0,16),rn(-1,1),-rn(1,4),rn(14,26),rn(4,9),pk(FIRE),-.05);if((fx-Z.ox0)*d>=0&&!Z.ev.ig){Z.ev.ig=t;Z.otint=['#ff5a00',.6];snd(Z,'hit')}}
if(Z.ev.ig){const s=sg(t,Z.ev.ig,Z.ev.ig+50);Z.oal=1-s*s;Z.oy=FL-s*12;if(t%2==0)sp(Z,Z.ox0+rn(-18,18),FL-rn(0,80),rn(-.6,.6),-rn(1,3),rn(40,80),rn(2,5),pk(FIRE),-.03);if(t==Z.ev.ig+50){Z.ov=0;bu(Z,Z.ox0,FL-40,50,8,FIRE);Z.flash=.5;Z.shake=18}}
if(t>=150&&t<=Z.sc){const s=es(sg(t,150,Z.sc));Z.gx=lp(Z.gx0,hx-d*7,s);Z.gy=lp(170,HY+86,s)-90*Math.sin(Math.PI*s);Z.gair=1;Z.ga=1;hold(Z);if(t>=Z.sc-24){Z.bx=lp(Z.bx,hx,sg(t,Z.sc-24,Z.sc));Z.by=lp(Z.by,HY+10,sg(t,Z.sc-24,Z.sc))}if(t%2==0)for(let i=0;i<3;i++)sp(Z,Z.gx-d*10,Z.gy-30+rn(-20,20),rn(-1,1)-d*2,rn(-1,1),rn(16,30),rn(4,9),pk(FIRE),-.02)}
if(t==Z.sc){slam(Z,FIRE);for(let i=0;i<60;i++)sp(Z,hx,HY,rn(-9,9),-rn(2,12),rn(60,110),rn(5,9),pk(['#ff7a1a','#ffd60a']),.2)}
if(t>Z.sc)rest(Z,t,Z.sc);embers(Z,t,Z.sc,FIRE)},
w(Z){const c=Z.c,t=Z.t;if(t>=Z.sc&&t<Z.sc+80){const k=es(sg(t,Z.sc,Z.sc+20))*(1-sg(t,Z.sc+40,Z.sc+80));c.save();c.globalAlpha=.4*k;c.fillStyle='#ff5a1a';c.beginPath();c.moveTo(Z.hx,HY);c.lineTo(Z.hx-Z.dir*300,HY-190);c.lineTo(Z.hx-Z.dir*120,HY+10);c.lineTo(Z.hx-Z.dir*330,HY+90);c.lineTo(Z.hx,HY+30);c.fill();c.restore()}
drawOp(Z);drawGod(Z);ballD(Z);hoopNet(Z)}},
// 9 -------------------------------------------------------------
{n:'SYSTEM GLITCH',c:'#00ff7a',d:340,sc:252,
u(Z,t){const d=Z.dir,hx=Z.hx;Z.tint=['0,20,10',.35*es(sg(t,0,20))*(1-sg(t,262,320))];if(t==1)snd(Z,'zap');
if(t%7==0&&t<120)snd(Z,'zap');
Z.gl=t>=20&&t<235&&(t%23<6||(t>=100&&t<140&&t%5<2))?1:0;
if(t<100){Z.gx=Z.gx0;Z.gy=FL;Z.ga=1;Z.gair=0;hold(Z)}
if(t>=30&&t<110){Z.pixN=t<60?2:t<80?4:t<95?8:16}else Z.pixN=0;
if(t==110){Z.ov=0;snd(Z,'boom');Z.flash=.7;Z.shake=20;if(Z.opS){const x=Z.opS.getContext('2d').getImageData(0,0,140,170).data;for(let i=0;i<110;i++){const px=Math.floor(rn(20,120)),py=Math.floor(rn(20,150)),id=(py*140+px)*4;if(x[id+3]>40)sp(Z,Z.ox0-70+px,FL-150+py,rn(-3,3),-rn(1,6),rn(40,90),rn(4,8),'rgb('+x[id]+','+x[id+1]+','+x[id+2]+')',.3,0)}}}
const P=[[Z.gx0,FL],[Z.gx0+d*120,FL-90],[hx-d*260,FL],[hx-d*150,FL-130],[hx-d*7,HY+86]],T0=[100,128,156,184,212];
if(t>=100&&t<212){let k=0;while(k<4&&t>=T0[k+1])k++;if(t==T0[k]||(t%9==0)){const o=Z.gx!=null?[Z.gx,Z.gy]:[0,0];Z.gh.push({x:Z.gx,y:Z.gy,l:16})}Z.gx=P[k][0];Z.gy=P[k][1];Z.gair=P[k][1]<FL-20?1:0;hold(Z);Z.gal=t%4<3?1:.35;if(t==T0[k]){Z.flash=.35;rg(Z,Z.gx,Z.gy-40,4,10,20,'#00ff7a',4,1);snd(Z,'zap')}}
if(t>=212&&t<=Z.sc){Z.gal=1;dunk(Z,t,212,Z.sc,hx-d*7,HY+86+0,0);Z.gx=hx-d*7;Z.gy=HY+86;hold(Z);Z.bx=lp(Z.gx+d*6,hx,sg(t,236,Z.sc));Z.by=lp(Z.gy-100,HY+10,sg(t,236,Z.sc))}
if(t==Z.sc)slam(Z,GRN);if(t>Z.sc){Z.gal=1;rest(Z,t,Z.sc)}
Z.gh=Z.gh.filter(g=>--g.l>0)},
w(Z){const c=Z.c,t=Z.t;
for(const g of Z.gh){gAt(Z,g.x,g.y,{al:g.l/32,noaura:1})}
if(Z.ov&&Z.opS){if(Z.pixN>1){const n=Z.pixN,w=Math.ceil(140/n),h=Math.ceil(170/n);if(!Z.tmp){Z.tmp=document.createElement('canvas')}Z.tmp.width=w;Z.tmp.height=h;const x=Z.tmp.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(Z.opS,0,0,w,h);c.save();c.imageSmoothingEnabled=false;c.drawImage(Z.tmp,0,0,w,h,Z.ox-70+(Math.random()-.5)*10,Z.oy-150,w*n,h*n);c.restore()}else drawOp(Z)}
c.save();c.font='10px monospace';c.textAlign='center';if(t<230){const a=.55*es(sg(t,0,25))*(1-sg(t,200,230));for(let i=0;i<40;i++){const x=i*20+10,y=((t*(3+i%5)+i*97)%(H+120))-60;for(let j=0;j<9;j++){c.globalAlpha=a*(1-j/9);c.fillStyle=j?'#00c26a':'#d8ffe8';c.fillText(((i*7+j*13+Math.floor(t/4))%2)+'',x,y-j*12)}}}c.restore();
if(t>=30&&t<115){ttl(c,'ERROR 404',Z.ox0,FL-130,11,Math.abs(Math.sin(t*.4)),'#00ff7a');ttl(c,'OPPONENT NOT FOUND',Z.ox0,FL-112,8,Math.abs(Math.sin(t*.4)),'#05d9ff')}
drawGod(Z);ballD(Z);hoopNet(Z)},
w2(Z){const c=Z.c,t=Z.t;if(t>=215&&t<310){ttl(c,'SYSTEM OVERRIDE',400,200,16,Math.abs(Math.sin(t*.3)),'#00ff7a')}
c.save();c.fillStyle='rgba(0,0,0,.16)';for(let y=0;y<H;y+=3)c.fillRect(0,y,W,1);c.restore();
if(Z.gl&&c.canvas){for(let k=0;k<5;k++){const sy=Math.floor(rn(0,H-40)),hh=Math.floor(rn(6,34)),dx=Math.floor(rn(-34,34));try{c.drawImage(c.canvas,0,sy,W,hh,dx,sy,W,hh)}catch(e){}}c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,0,80,.07)';c.fillRect(-4,0,W,H);c.fillStyle='rgba(0,200,255,.07)';c.fillRect(4,0,W,H);c.restore()}}}
];
const NAMES=['ORIGINAL'].concat(A.map(a=>a.n));

// ---------- stage runner ----------
function stepZ(Z,An){Z.t++;Z.fr++;const t=Z.t;if(Z.flash>0)Z.flash=Math.max(0,Z.flash-.05);Z.shake*=.9;if(Z.net>0)Z.net--;An.u(Z,t);Z.br=Z.br+.2;
for(let i=Z.fx.length-1;i>=0;i--){const q=Z.fx[i];if(--q.l<=0){Z.fx.splice(i,1);continue}if(q.k==0){q.x+=q.vx;q.y+=q.vy;q.vy+=q.gr}else if(q.k==1)q.r+=q.dr}
if(Z.fx.length>1300)Z.fx.splice(0,250);
const s1=sg(t,An.sc-40,An.sc-10)*(1-sg(t,An.sc+20,An.sc+70)),k=es(s1),cm=Z.cam;
const tx=lp(400,Z.hx,.6*k),ty=lp(225,HY+40,.6*k),tz=lp(1,1.28,k);cm.x+=(tx-cm.x)*.12;cm.y+=(ty-cm.y)*.12;cm.z+=(tz-cm.z)*.12}
function drawZ(Z,An,scene){const c=Z.c,cm=Z.cam,z=cm.z,cx=cl(cm.x,W/2/z,W-W/2/z),cy=cl(cm.y,H/2/z,H-H/2/z),sk=Z.shake;
c.save();c.translate(W/2+(Math.random()-.5)*sk*1.4,H/2+(Math.random()-.5)*sk*1.4);c.scale(z,z);c.translate(-cx,-cy);
scene();if(Z.tint){c.fillStyle='rgba('+Z.tint[0]+','+Z.tint[1]+')';c.fillRect(0,0,W,H)}
An.w(Z);drawFx(Z);c.restore();if(An.w2)An.w2(Z);
const t=Z.t;if(Z.flash>0){c.fillStyle='rgba(255,255,255,'+cl(Z.flash,0,1)+')';c.fillRect(0,0,W,H)}
const bh=40*es(sg(t,0,16))*(1-es(sg(t,An.d-30,An.d)));c.fillStyle='#000';c.fillRect(0,0,W,bh);c.fillRect(0,H-bh,W,bh);
if(t>=8&&t<90)ttl(c,An.n,400,92,An.n.length>12?22:28,es(sg(t,8,16))*(1-sg(t,70,90)),An.c);
if(t>=An.sc+30&&t<An.d-10)ttl(c,'GODLY!',400,H-70,22,es(sg(t,An.sc+30,An.sc+40)),'#ffd60a')}

// ---------- real match integration ----------
const canG=i=>{const p=M&&M.p&&M.p[i];return !!(p&&M.live&&cur=='play'&&!M.done&&!M.gm&&!M.gx&&M.cd<=0&&!p.ai&&(p.b.god||(ADM&&i==0)))};
const pick=()=>{const v=S&&S.gan!=null?S.gan:'r';if(v=='o')return -1;if(v=='r'){const k=Math.floor(Math.random()*11);return k==10?-1:k}return +v};
function gxStart(i,k){const p=M.p[i],o=M.p[1-i],dir=i?-1:1;give(i);M.ball.vx=M.ball.vy=0;
[p,o].forEach(q=>{q.fk=q.sh=0;q.vy=0;q.mvT=0;q.dk=0;q.heat=0;q.spr2=0;q.fs=null;q.em=null;q.g=0;q.cd=0;q.spr=0;q.stun=0});o.has=0;
const Z=mkZ(X,{gb:p.b,ob:o.b,dir,hx:HX[i],gx:cl(p.x,120,680),ox:o.x});M.gx={Z,A:A[k],i,s0:M.s[i]};M.pause=999;M.msgT=0;M.sk=0}
function gxSkip(){const g=M&&M.gx;if(!g||g.Z.t>=g.A.sc+10)return;while(g.Z.t<g.A.sc+10)stepZ(g.Z,g.A);g.Z.flash=.8}
const _step=step;step=function(){const g=M&&M.gx;if(!g)return _step();if(M.done)return;const Z=g.Z,An=g.A;M.fr++;stepZ(Z,An);
M.p.forEach(p=>{p.y=5000;p.stun=0});M.ball.x=Z.bx;M.ball.y=Z.by;M.ball.rot=Z.br;M.ball.vx=M.ball.vy=0;M.pause=999;M.sk=0;M.msgT=0;M.net[g.i]=Z.net;
if(Z.t>=An.sc){const tg=Math.min(11,g.s0+1+Math.floor((Z.t-An.sc)/5));if(tg>M.s[g.i]){M.s[g.i]=tg;snd(Z,'tick')}}
if(Z.t>=An.d-1){M.s[g.i]=Math.max(11,M.s[g.i]);fin(g.i)}};
const _draw=draw;draw=function(){const g=M&&M.gx;if(!g)return _draw();drawZ(g.Z,g.A,()=>{M.sk=0;_draw()})};
const _tag=tagDraw;tagDraw=function(p){if(M&&M.gx)return;_tag(p)};
function tryStart(e,i){if(!canG(i))return;if(M.o&&M.o.rm)return;const k=pick();if(k<0)return;e.stopImmediatePropagation();e.preventDefault();gxStart(i,k)}
addEventListener('keydown',e=>{if(!M||!M.live)return;
if(M.gx){if((e.code=='Escape'||e.code=='Enter')&&!e.repeat)gxSkip();e.preventDefault();e.stopImmediatePropagation();return}
if(e.repeat)return;if(e.code=='KeyF')tryStart(e,0);else if(e.code=='KeyL'&&M.o&&M.o.m=='2p')tryStart(e,1)},true);
['mousedown','pointerdown','click'].forEach(v=>addEventListener(v,e=>{if(!M||!M.live)return;const t=e.target&&e.target.textContent||'';
if(M.gx){if(e.target!==gxb){e.stopImmediatePropagation();e.preventDefault()}return}
if(v=='click'){if(t=='F: GOD MODE')tryStart(e,0);else if(t=='L: P2 GOD MODE')tryStart(e,1)}},true));
const gxb=document.createElement('button');gxb.textContent='SKIP \u25B6\u25B6';gxb.style.cssText='position:fixed;top:calc(8px + env(safe-area-inset-top,0px));right:58px;z-index:30;display:none;background:#fff;color:#111;font-size:8px;padding:7px 9px;margin:0;box-shadow:3px 3px 0 #000';gxb.onclick=gxSkip;document.body.appendChild(gxb);
setInterval(()=>{gxb.style.display=M&&M.gx&&!M.done&&M.gx.Z.t<M.gx.A.sc?'block':'none'},150);

// ---------- THE TRAILER: KAI (#9, red) vs LARRY (#3, yellow) ----------
const KAI={n:'KAI',st:{spd:90,sho:88,hnd:86,def:78,stl:80,jmp:90},sk:'#c68642',j:'#e63946',jt:'#ffffff',num:9,hcol:'#14110f',hst:2,ac:'hb',shc:'#ffffff',sg:'#e63946'};
const LARRY={n:'LARRY',st:{spd:80,sho:84,hnd:82,def:84,stl:70,jmp:78},sk:'#f1c27d',j:'#ffd60a',jt:'#1b1b2f',num:3,hcol:'#e6c35c',hst:0,ac:'',shc:'#1b1b2f',sg:'#ffd60a'};
const POS=[{o:0,t:'drive',pts:2,mv:'CROSSOVER!'},{o:1,t:'three',pts:3},{o:1,t:'steal',sc:0,pts:2},{o:1,t:'drive',pts:2,mv:'SPIN MOVE!'},{o:0,t:'three',pts:3,mv:'GREEN!'},{o:1,t:'block',pts:0},{o:0,t:'drive',pts:2,mv:'STEP BACK!'},{o:1,t:'drive',pts:2},{o:0,t:'drive',pts:2,mv:'GAME POINT!'}];
const DUR={drive:130,three:150,steal:140,block:120},GAP=14;
let TS=0;POS.forEach(p=>{p.d=DUR[p.t];p.t0=TS;TS+=p.d+GAP;p.sc=p.sc==null?p.o:p.sc});
const T_INTRO=0,T_CARDS=170,T_GAME=440,T_WIN=T_GAME+TS,T_GOD=T_WIN+130;
function mkp(){return{x:0,y:FL,f:1,air:0,r:0,a:0,cr:0}}
function possession(P,s){const o=P.o,e=1-o,d=o?-1:1,hxo=HX[o],pp=[mkp(),mkp()],O=pp[o],E=pp[e],out={pp,ball:{x:0,y:0},net:0,sco:-1,txt:'',txtAt:0};
O.f=d;E.f=-d;const ball=out.ball,dr=(x,k)=>{ball.x=x+d*14;ball.y=FL-10-Math.abs(Math.sin(k*.19))*34};
if(P.t=='drive'||P.t=='three'||P.t=='block'){const far=P.t=='three',x0=far?400-d*40:400-d*130,x1=far?hxo-d*290:hxo-d*130,ap=far?150:92,rel=far?.38:.45;
if(s<.3){O.x=x0+d*Math.sin(s*20)*6;E.x=O.x+d*70+Math.sin(s*9)*3;dr(O.x,s*300);O.a=4;E.a=2}
else if(s<(far?.55:.6)){const u=es((s-.3)/((far?.55:.6)-.3));O.x=lp(x0,x1,u);E.x=O.x+d*(70-45*u)+(far?0:d*u*10);O.r=s*300;E.r=s*300;dr(O.x,s*300);O.a=4;E.a=2;if(s>.4&&P.mv&&s<.46){out.txt=P.mv;out.txtAt=1}}
else if(s<.9){const j0=far?.55:.6,j=(s-j0)/(.9-j0);O.x=x1;E.x=O.x+d*(far?40:-20);O.air=1;O.y=FL-ap*Math.sin(Math.PI*j);O.a=1;E.a=2;E.air=j>.3;E.y=j>.3?FL-60*Math.sin(Math.PI*cl((j-.3)/.7,0,1)):FL;
const bx0=O.x+d*6,by0=O.y-96;
if(j<rel){ball.x=bx0;ball.y=by0}else{const k=(j-rel)/(1-rel);
 if(P.t=='block'&&k>.12){const kb=(k-.12)/.88;ball.x=lp(bx0+d*30,bx0-d*190,kb);ball.y=lp(by0-10,FL-9,kb*kb)-60*Math.sin(Math.PI*Math.min(1,kb*1.4));E.x=O.x+d*34;E.y=FL-110*Math.sin(Math.PI*cl((j-.3)/.5,0,1));E.a=2;E.air=1;if(kb<.2){out.txt='BLOCKED!';out.txtAt=1}}
 else{ball.x=lp(bx0,hxo,k);ball.y=lp(by0,HY+4,k)-(far?150:90)*Math.sin(Math.PI*k)}}
}
else{O.x=x1;E.x=O.x+d*(far?40:-20);O.a=P.t=='block'?0:1;E.a=0;if(P.t!='block'){const k=(s-.9)/.1;ball.x=hxo;ball.y=lp(HY+4,FL-9,k*k);out.net=1;out.sco=1;O.y=FL;if(s<.95)O.air=0}else{ball.x=O.x-d*190;ball.y=FL-9;O.a=0}}}
else if(P.t=='steal'){const K=pp[0],L=pp[1];K.f=1;L.f=-1;const xl=540;
if(s<.3){L.x=xl-s*40;K.x=L.x-70+Math.sin(s*12)*3;L.a=4;K.a=2;L.r=s*300;dr(L.x,s*300);ball.x=L.x-14;K.r=s*200}
else if(s<.4){const k=(s-.3)/.1;L.x=xl-12;K.x=L.x-70+k*40;K.a=3;L.a=0;ball.x=lp(L.x-14,K.x+16,k);ball.y=lp(FL-30,FL-60,k)-30*Math.sin(Math.PI*k);if(k>.1){out.txt='STEAL!';out.txtAt=1}}
else if(s<.72){const u=es((s-.4)/.32);K.x=lp(470,HX[0]-80,u);L.x=lp(528,K.x-110,u*.9)-0;K.r=s*300;L.r=s*300;K.a=4;L.a=2;ball.x=K.x+14;ball.y=FL-10-Math.abs(Math.sin(s*300*.19))*34}
else if(s<.9){const j=(s-.72)/.18;K.x=lp(HX[0]-80,HX[0]-10,es(j));K.air=1;K.y=lp(FL,HY+86,es(j))-90*Math.sin(Math.PI*j);K.a=1;L.x=HX[0]-190;L.a=2;ball.x=K.x+6;ball.y=K.y-100;if(j>.9){ball.x=HX[0];ball.y=HY+8}if(j>.55){out.txt='SLAM DUNK!';out.txtAt=1}}
else{out.sco=1;K.x=lp(HX[0]-10,HX[0]-60,(s-.9)/.1);K.y=lp(HY+86,FL,Math.min(1,(s-.9)*6));K.air=K.y<FL-4;K.a=1;L.x=HX[0]-190;ball.x=HX[0];ball.y=lp(HY+4,FL-9,((s-.9)/.1)**2);out.net=1}}
return out}
function crowdT(c,hot,fr){for(let i=0;i<27;i++){const x=i*30+8+(i%3)*3,y=H-12-(hot?Math.abs(Math.sin(fr*.3+i))*12:Math.sin(fr*.05+i)*2);c.fillStyle=['#2b2b3a','#3a2b2b','#2b3a33','#33302b'][i%4];c.fillRect(x-7,y+5,14,12);c.fillStyle=['#f1c27d','#c68642','#8d5524','#5c3a1e'][(i*7)%4];c.beginPath();c.arc(x,y,6,0,7);c.fill();if(hot)c.fillRect(x+5,y-12,3,10)}}
let TR=null;
function trBtn(txt,css,fn){const b=document.createElement('button');b.textContent=txt;b.style.cssText='position:absolute;z-index:3;margin:0;font:inherit;font-size:9px;padding:9px 12px;background:#ffd60a;color:#111;border:3px solid #000;box-shadow:3px 3px 0 #000;cursor:pointer;'+css;b.onclick=fn;return b}
function trailerClose(){if(!TR)return;cancelAnimationFrame(TR.raf);TR.wrap.remove();TR=null;if(typeof go=='function'&&(cur=='login'||cur=='home'))go(cur)}
function trailerPlay(o){o=o||{};if(TR)return;try{localStorage.setItem('ghtr1','1')}catch(e){}
const wrap=document.createElement('div');wrap.style.cssText='position:fixed;inset:0;z-index:60;background:#000;display:flex;align-items:center;justify-content:center;font:10px "Press Start 2P",monospace;color:#fff';
const cv2=document.createElement('canvas');cv2.width=W;cv2.height=H;cv2.style.cssText='width:min(100%,calc(100vh*1.7778));image-rendering:pixelated;display:none';wrap.appendChild(cv2);
TR={wrap,cv:cv2,c:cv2.getContext('2d'),t:0,fx:[],sc:[0,0],last:0,acc:0,started:0,preview:o.anim!=null,anim:o.anim,Z:null,bg:null,unmute:0};POS.forEach(p=>{p.done=0;p.said=0});
const skip=trBtn('SKIP \u25B6\u25B6','top:10px;right:10px',trailerClose);wrap.appendChild(skip);
const go1=()=>{gate.remove();cv2.style.display='block';TR.started=1;
try{TR.bg=bgc(mapOf(70))}catch(e){TR.bg=null}
if(TR.preview)startGod(TR.anim,0);TR.last=performance.now();TR.raf=requestAnimationFrame(tick);bp(660,.1)};
const gate=document.createElement('div');gate.style.cssText='text-align:center;line-height:2.4;padding:20px';gate.innerHTML='<div style="font-size:26px;color:#ffd60a;text-shadow:3px 3px 0 #ff3d81">GODLY HOOPERS</div><div style="margin:18px 0;font-size:9px">'+(TR.preview?'GOD ANIMATION PREVIEW':'THE TRAILER')+'</div>';
gate.appendChild(trBtn(TR.preview?'\u25B6 PLAY':'\u25B6 PLAY TRAILER','position:static;font-size:13px;padding:14px 22px',go1));wrap.appendChild(gate);document.body.appendChild(wrap);
if(o.auto)setTimeout(()=>{},0)}
function startGod(k,when){const c=TR.c;TR.Z=mkZ(c,{gb:Object.assign({},KAI,{god:1,ac:'cr'}),ob:LARRY,dir:1,hx:HX[0],gx:TR.preview?300:400,ox:TR.preview?560:560});TR.A=A[k==null?Math.floor(Math.random()*A.length):k];TR.godT=when}
function tick(ts){if(!TR)return;TR.raf=requestAnimationFrame(tick);TR.acc+=Math.min(ts-TR.last,100);TR.last=ts;while(TR.acc>=16.67){TR.acc-=16.67;trStep()}trDraw()}
const beat=t=>{if(t%26==0){bp(70,.07);bp([55,55,65.4,49][Math.floor(t/26)%4],.2)}if(t%13==6)ns(.03,.02)};
function trStep(){const T0=TR,t=++T0.t;
if(T0.Z){if(T0.Z.t>=T0.A.d+60){if(T0.preview){return trailerClose()}T0.Z=null;T0.end=t;return}stepZ(T0.Z,T0.A);return}
if(!T0.preview)beat(t);
if(t==T_GOD){startGod(null,t)}
if(t>=T_GAME&&t<T_WIN){const lt=t-T_GAME;const P=POS.find(p=>lt>=p.t0&&lt<p.t0+p.d);if(P){const s=(lt-P.t0)/P.d,st=possession(P,s);if(st.sco>0&&!P.done){P.done=1;T0.sc[P.sc]+=P.pts;T0.net=40;T0.shake=8;T0.hot=70;for(let i=0;i<40;i++){const a=rn(0,TAU),v=rn(2,7);T0.fx.push({x:HX[P.sc],y:HY,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,l:50,c:pk(['#ffd60a','#e63946','#3a86ff','#fff','#3ddc84'])})}bp(700,.15);setTimeout(()=>bp(940,.15),120);ns(.35,.05)}if(st.txtAt&&!P.said){P.said=1;T0.msg=st.txt;T0.msgT=60;bp(300,.08)}}}
if(t==T_WIN){T0.msg='KAI WINS!';T0.msgT=120;T0.hot=200;bp(880,.2);setTimeout(()=>bp(1320,.3),150)}
if(T0.msgT>0)T0.msgT--;if(T0.net>0)T0.net--;if(T0.hot>0)T0.hot--;if(T0.shake>0)T0.shake*=.85;
T0.fx=T0.fx.filter(q=>--q.l>0);T0.fx.forEach(q=>{q.x+=q.vx;q.y+=q.vy;q.vy+=.25})}
function sceneT(){const T0=TR,c=T0.c,t=T0.t;if(T0.bg)c.drawImage(T0.bg,0,0);else{c.fillStyle='#1a2a5a';c.fillRect(0,0,W,H);c.fillStyle='#2a3a6a';c.fillRect(0,FL-10,W,H)}c.fillStyle='rgba(0,0,0,.35)';c.fillRect(0,0,W,40);crowdT(c,T0.hot>0,t)}
function actors(c,st,t){const f=[KAI,LARRY];for(let i=0;i<2;i++){const p=st.pp[i],sh=cl(30-(FL-p.y)/10,10,30);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(p.x-sh/2,FL-2,sh,5);dP(c,p.x,p.y,p.f,f[i],{r:p.r,t,air:p.air?1:0,a:p.a,cr:p.cr,hx:st.ball.x,hy:st.ball.y});c.font='7px "Press Start 2P",monospace';c.textAlign='center';c.fillStyle='#000';c.fillText((i?'LARRY #3':'KAI #9'),p.x+1,p.y-109);c.fillStyle=i?'#ffd60a':'#ff6b6b';c.fillText((i?'LARRY #3':'KAI #9'),p.x,p.y-110)}ball(c,st.ball.x,st.ball.y,t*.2)}
function trDraw(){const T0=TR,c=T0.c,t=T0.t;if(!T0.started)return;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#000';c.fillRect(0,0,W,H);
if(T0.Z){const Z=T0.Z;drawZ(Z,T0.A,()=>{sceneT();if(!T0.preview){scoreT(c)}});return}
if(T0.end!=null){endCard(c,t-T0.end);return}
if(t<T_CARDS){const a=t<30?t/30:1;c.fillStyle='#000';c.fillRect(0,0,W,H);if(t>10){c.textAlign='center';c.font='12px "Press Start 2P",monospace';const l1='IN A WORLD OF PIXELS...',n1=Math.min(l1.length,Math.floor((t-10)/2));c.fillStyle='#fff';c.fillText(l1.slice(0,n1),400,170);if(t>70){const l2='ONE COURT. ONE BALL. ONE GOD.',n2=Math.min(l2.length,Math.floor((t-70)/2));c.fillStyle='#ffd60a';c.fillText(l2.slice(0,n2),400,215)}}
if(t>130){c.fillStyle='rgba(255,255,255,'+sg(t,130,150)*(1-sg(t,155,170))+')';c.fillRect(0,0,W,H)}return}
if(t<T_GAME){const lt=t-T_CARDS;c.save();sceneT();c.fillStyle='rgba(0,0,0,.55)';c.fillRect(0,0,W,H);c.restore();
for(let i=0;i<2;i++){const b=i?LARRY:KAI,s=eo(sg(lt,10+i*25,60+i*25)),x=i?600:200,xo=(i?1:-1)*(1-s)*500;c.save();c.translate(x+xo,300);c.scale(3,3);dP(c,0,0,i?-1:1,b,{t:t,r:0,a:0});c.restore();
c.textAlign='center';c.font='20px "Press Start 2P",monospace';c.fillStyle='#000';c.fillText(b.n,x+xo+3,96+3);c.fillStyle=i?'#ffd60a':'#ff4d5a';c.fillText(b.n,x+xo,96);c.font='34px "Press Start 2P",monospace';c.fillStyle=i?'#ffd60a':'#e63946';c.fillText('#'+b.num,x+xo,142);
c.font='7px "Press Start 2P",monospace';c.textAlign='left';[['SPEED','spd'],['SHOOT','sho'],['HANDLE','hnd']].forEach(([n,k],j)=>{const bx=x+xo-70,by=160+j*14;c.fillStyle='#fff';c.fillText(n,bx,by);c.fillStyle='#fff3';c.fillRect(bx+56,by-7,80,6);c.fillStyle=i?'#ffd60a':'#ff4d5a';c.fillRect(bx+56,by-7,80*(b.st[k]/99)*s,6)})}
if(lt>150){const k=lt-150,sz=lp(120,60,eo(sg(k,0,10)));c.save();c.translate((Math.random()-.5)*Math.max(0,12-k),(Math.random()-.5)*Math.max(0,12-k));ttl(c,'VS',400,250,sz*.7,1,'#ffffff');c.restore();if(lt>205)ttl(c,'1 VS 1 \u00B7 FIRST TO 11',400,410,10,es(sg(lt,205,220)),'#ffd60a')}
if(t<T_CARDS+12){c.fillStyle='rgba(255,255,255,'+(1-(t-T_CARDS)/12)+')';c.fillRect(0,0,W,H)}return}
// the game
if(t<T_WIN){const lt=t-T_GAME,P=POS.find(p=>lt>=p.t0&&lt<p.t0+p.d),sk=T0.shake||0;c.save();c.translate((Math.random()-.5)*sk,(Math.random()-.5)*sk);sceneT();
let st;if(P)st=possession(P,(lt-P.t0)/P.d);else{st={pp:[mkp(),mkp()],ball:{x:400,y:FL-9},net:0};st.pp[0].x=300;st.pp[1].x=500;st.pp[1].f=-1;const prev=POS.filter(p=>lt>=p.t0+p.d).pop();if(prev){const q=possession(prev,.99);st=q}}
if(T0.net>0){c.fillStyle='rgba(255,255,255,.95)';for(const h of HX)if((st.net)&&Math.abs(st.ball.x-h)<6)for(let y=0;y<30;y+=3)for(const k of[-12,-6,0,6,12])c.fillRect(h+k*(1-y/40)+Math.sin(t*.5+y*.2)*T0.net*.14*(y/30)-1,HY+6+y,2,3)}
actors(c,st,t);for(const q of T0.fx){c.globalAlpha=Math.min(1,q.l/20);c.fillStyle=q.c;c.fillRect(q.x,q.y,4,4)}c.globalAlpha=1;c.restore();scoreT(c);
if(T0.msgT>0){c.font='20px "Press Start 2P",monospace';c.textAlign='center';c.fillStyle='#000';c.fillText(T0.msg,403,113);c.fillStyle='#ffe066';c.fillText(T0.msg,400,110)}
if(lt<30){c.fillStyle='rgba(0,0,0,'+(1-lt/30)+')';c.fillRect(0,0,W,H)}return}
// win freeze
{const lt=t-T_WIN;c.save();sceneT();const st={pp:[mkp(),mkp()],ball:{x:HX[0],y:FL-9}};st.pp[0].x=640;st.pp[0].y=FL-Math.abs(Math.sin(lt*.2))*20;st.pp[0].air=st.pp[0].y<FL-4;st.pp[0].a=1;st.pp[1].x=480;st.pp[1].f=-1;actors(c,st,t);c.restore();scoreT(c);
ttl(c,'KAI WINS!',400,150,30,es(sg(lt,0,14)),'#ff4d5a');ttl(c,'11 - 7',400,200,18,es(sg(lt,10,24)),'#fff');
if(lt>90)ttl(c,'BUT HE ISN\u2019T DONE...',400,300,10,es(sg(lt,90,110)),'#ffd60a');if(lt>110){c.fillStyle='rgba(255,255,255,'+sg(lt,110,130)+')';c.fillRect(0,0,W,H)}}}
function scoreT(c){c.font='14px "Press Start 2P",monospace';c.fillStyle='#fff';c.textAlign='left';c.fillText('KAI '+TR.sc[0],14,28);c.textAlign='right';c.fillText(TR.sc[1]+' LARRY',786,28);c.textAlign='center';c.font='9px "Press Start 2P",monospace';c.fillText('FIRST TO 11',400,24)}
function endCard(c,k){c.fillStyle='#10131f';c.fillRect(0,0,W,H);const g=c.createRadialGradient(400,225,10,400,225,400);g.addColorStop(0,'rgba(255,183,3,.35)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
const a=es(sg(k,0,25));ttl(c,'GODLY',400,170,48,a,'#ffd60a');ttl(c,'HOOPERS',400,235,48,a,'#ff3d81');if(k>40)ttl(c,'BECOME A GOD OF THE COURT',400,290,10,es(sg(k,40,60)),'#fff');
if(!TR.endBtns){TR.endBtns=1;TR.wrap.appendChild(trBtn('\u25B6 PLAY NOW','bottom:60px;left:calc(50% - 130px);font-size:13px;padding:14px 18px',trailerClose));TR.wrap.appendChild(trBtn('\u21BB REPLAY','bottom:60px;left:calc(50% + 20px);font-size:13px;padding:14px 18px;background:#fff',()=>{trailerClose();setTimeout(()=>trailerPlay({}),50)}))}}

addEventListener('keydown',e=>{if(TR&&e.code=='Escape'){e.preventDefault();e.stopImmediatePropagation();trailerClose()}},true);

// ---------- menu hooks ----------
const _lg=T.login;T.login=function(){const h=_lg(),b='<button class=big onclick="GHT.play()">\u25B6 WATCH TRAILER</button>';return h.includes('<p id=ms></p>')?h.replace('<p id=ms></p>',b+'<p id=ms></p>'):h+b};
const _hm=T.home;T.home=function(){const h=_hm(),b='<button onclick="GHT.play()">\u25B6 TRAILER</button>',k='<button onclick="lo()">LOGOUT</button>';return h.includes(k)?h.replace(k,b+k):h+b};
const _bd=T.builder;T.builder=function(){const h=_bd(),v=S&&S.gan!=null?S.gan:'r',opt=(val,n)=>`<option value="${val}" ${String(v)==String(val)?'selected':''}>${n}</option>`;
const row=`<div><select id=gan onchange="GX.set(this.value)">${opt('r','GOD ANIM: RANDOM')}${opt('o','GOD ANIM: ORIGINAL')}${A.map((a,i)=>opt(i,'GOD ANIM: '+a.n)).join('')}</select><button onclick="GX.prev()">\u25B6 PREVIEW</button></div>`,k='<div><input id=cc placeholder="GOD CODE"';
return h.includes(k)?h.replace(k,row+k):h+row};
window.GHT={play:o=>trailerPlay(o),close:trailerClose,seen:()=>{try{return !!localStorage.getItem('ghtr1')}catch(e){return true}}};
window.GX={test:{A,mkZ,stepZ,drawZ,possession,POS,T_WIN,T_GOD,TS},names:NAMES,set:v=>{S.gan=v;sv()},prev:()=>{const e=document.getElementById('gan'),v=e?e.value:(S.gan!=null?S.gan:'r');trailerPlay({anim:v=='r'||v=='o'?Math.floor(Math.random()*A.length):+v})},preview:i=>trailerPlay({anim:i})};
// first visit: show the trailer once (they can replay it from the menu any time)
if(!window.GHT.seen())setTimeout(()=>trailerPlay({auto:1}),350);
})();
