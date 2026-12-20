/* GODLY HOOPERS: shop pack 2 (+10,000 items) and the sprite / court / fx hooks that draw them */
(function(){try{
const HUE=[];for(let i=0;i<120;i++)HUE.push(['HUE '+i*3,hx(i*3,92,56)]);
const GLN='ROUND,SQUARE,SHADES,VISOR,AVIATOR,GOGGLES,STAR,HEART,MONOCLE,3D,SLIM,WRAP'.split(','),
CHN='LINK,PENDANT,MEDAL,CROSS,CHARM,DOG TAG,PEARLS,BOLT,STAR,CROWN'.split(','),
SKN='CREW,STRIPED,HIGH,HOOPS,DOTS,ZIGZAG,TWO TONE,FLAME'.split(','),
CPN='CLASSIC,SHORT,TATTERED,ROYAL,HERO,FLAME,SPLIT,STARRY'.split(','),
WGN='ANGEL,DEMON,BUTTERFLY,PIXEL,ROBOT,FLAME'.split(','),
BDN='WRIST,ARM,DOUBLE,SLEEVE,TAPE,SPIKED'.split(','),
PAN='EYE BLACK,WAR STRIPES,CHEEK STAR,TEAR,SPLIT,MASK,SCAR,DOTS,LIGHTNING,WHISKERS'.split(','),
CTN='SOLID,CHECKER,STRIPES,RINGS,DIAMONDS,GRID'.split(','),
FXN2='SPIRAL,RAIN,STARBURST,RINGS,FIREWORK,HEARTS'.split(',');
const ADJ2='ULTRA,MEGA,HYPER,SUPREME,DIVINE,ETERNAL,INFINITE,IMMORTAL,UNSTOPPABLE,VENOMOUS,RUTHLESS,RELENTLESS,ELECTRIC,FROZEN,MOLTEN,TOXIC,NEON,CHROME,CRIMSON,EMERALD,SAPPHIRE,OBSIDIAN,SOLAR,LUNAR,STELLAR,GALACTIC,CYBER,PIXEL,STEALTHY,BRUTAL,CLEAN,FILTHY,HEAVENLY,INFERNAL,ROGUE,REBEL,LONE,MASKED,UNBEATEN,UNDEFEATED,OVERPOWERED,LEGENDARY,MYTHIC,ANCIENT,CURSED,BLESSED,HAUNTED,ROYALTY,CRAFTY,RECKLESS'.split(','),
NOU2='EMPEROR,EMPRESS,PRINCE,KNIGHT,WARLORD,HUNTER,REAPER,GLADIATOR,VIKING,PIRATE,COWBOY,ALIEN,ANDROID,PHOENIX,GRIFFIN,HYDRA,KRAKEN,COBRA,PANTHER,EAGLE,BULL,BEAR,RAVEN,LION,STALLION,MAVERICK,PROPHET,ORACLE,SENSEI,CHAMP,VETERAN,PRODIGY,WONDER,BEAST,DEMON,ANGEL,GIANT,CAPTAIN,GENERAL,MONARCH'.split(',');
const EMO=[];[[0x1F600,80],[0x1F400,64],[0x1F466,34],[0x1F4A0,16],[0x1F30D,20]].forEach(([s,n])=>{for(let i=0;i<n;i++)EMO.push(String.fromCodePoint(s+i))});
const N0=SHOP.length;
CO.forEach(([cn,c],ci)=>{
GLN.forEach((n,i)=>add(`xg${ci}.${i}`,`${cn} ${n} GLASSES`,'GLASSES',70,{gl:[c,i]}));
CHN.forEach((n,i)=>add(`xc${ci}.${i}`,`${cn} ${n} CHAIN`,'CHAIN',90,{ch:[c,i]}));
SKN.forEach((n,i)=>add(`xs${ci}.${i}`,`${cn} ${n} SOCKS`,'SOCKS',40,{sx:[c,i]}));
CPN.forEach((n,i)=>add(`xp${ci}.${i}`,`${cn} ${n} CAPE`,'CAPE',120,{cp:[c,i]}));
WGN.forEach((n,i)=>add(`xw${ci}.${i}`,`${cn} ${n} WINGS`,'WINGS',150,{wg:[c,i]}));
BDN.forEach((n,i)=>add(`xd${ci}.${i}`,`${cn} ${n} BAND`,'BAND',40,{bd:[c,i]}));
PAN.forEach((n,i)=>add(`xn${ci}.${i}`,`${cn} ${n} PAINT`,'PAINT',60,{pa:[c,i]}));
CTN.forEach((n,i)=>add(`xt${ci}.${i}`,`${cn} ${n} COURT`,'COURT',130,{ct:[c,i]}));
FXN2.forEach((n,i)=>add(`xf${ci}.${i}`,`${cn} ${n} FX`,'FX',90,{fx:[c,i+4]}));
for(let i=0;i<5;i++)add(`xh${ci}.${i}`,`${cn} HAIR STYLE ${i+1}`,'HAIR',70,{hcol:c,hst:i})});
HUE.forEach(([cn,c],hi)=>{
BN.forEach((n,i)=>add(`xB${hi}.${i}`,`${cn} ${n} BALL`,'BALL',60,{bk:[c,i]}));
TLN.forEach((n,i)=>add(`xT${hi}.${i}`,`${cn} ${n} TRAIL`,'TRAIL',70,{tl:[c,i]}));
AUN.forEach((n,i)=>add(`xA${hi}.${i}`,`${cn} ${n} AURA`,'AURA',100,{au:[c,i]}))});
ADJ2.forEach((a,i)=>NOU2.forEach((n,k)=>add(`xT2.${i}.${k}`,a+' '+n,'TITLE',50,{ti:a+' '+n})));
EMO.forEach((e,i)=>add(`xe${i}`,`${e} EMOTE ${i+1}`,'EMOTE',30,{emo:e}));
SHOP.forEach(i=>i.h=hh(i.id));SHOP.sort((a,b)=>a.h-b.h);
CATS.splice(CATS.indexOf('GYM'),0,'GLASSES','CHAIN','SOCKS','CAPE','WINGS','BAND','PAINT','COURT','HAIR','EMOTE');
window.GH2={added:SHOP.length-N0};

/* ---------- validation for builds that cross the network ---------- */
const colR=/^#[0-9a-f]{6}$/i,pr=(v,n)=>Array.isArray(v)&&v.length==2&&colR.test(v[0])&&Number.isInteger(v[1])&&v[1]>=0&&v[1]<n;
const LIM={gl:GLN.length,ch:CHN.length,sx:SKN.length,cp:CPN.length,wg:WGN.length,bd:BDN.length,pa:PAN.length};
window.GH2.clean=(b,o)=>{for(const k in LIM)if(pr(b[k],LIM[k]))o[k]=[b[k][0],b[k][1]];if(typeof b.emo=='string'&&b.emo.length<=4&&!/[A-Za-z0-9<>&"']/.test(b.emo))o.emo=b.emo};

/* ---------- accessories drawn around the sprite ---------- */
const _dP=dP;
const GL=(Q,x,yh,f,t,col,s)=>{const lx=x+f*4-3,ly=yh-47,d='rgba(15,15,40,.7)';
 if(s==3||s==11){Q(x-8,ly+(s==3?0:1),16,s==3?4:3,col);Q(x-8,ly+1,16,2,d)}
 else if(s==2){Q(lx-1,ly,9,5,col);Q(lx,ly+1,7,3,'#05050c')}
 else if(s==10){Q(lx-1,ly+2,9,2,col)}
 else if(s==5){Q(x-9,ly+1,18,3,'#222');Q(lx-1,ly-1,9,7,col);Q(lx,ly,7,5,d)}
 else if(s==7){Q(lx,ly,3,3,col);Q(lx+4,ly,3,3,col);Q(lx+1,ly+3,5,2,col)}
 else if(s==8){Q(lx,ly,7,7,col);Q(lx+1,ly+1,5,5,d);Q(lx+3,ly+7,1,8,col)}
 else if(s==9){Q(lx-1,ly,5,5,'#ff3b3b');Q(lx+4,ly,5,5,'#2bd9ff')}
 else if(s==6){Q(lx,ly,7,5,col);Q(lx+3,ly-1,1,7,'#fff');Q(lx+1,ly+2,5,1,'#fff')}
 else if(s==4){Q(lx-1,ly,9,6,col);Q(lx,ly+1,7,4,d)}
 else{const w=s==1?8:7;Q(lx-(s==1?1:0),ly,w,5,col);Q(lx+(s==1?0:1),ly+1,w-2,3,d)}
 Q(f>0?x-8:x+6,ly+1,3,2,col)};
const CH=(Q,x,yh,col,s)=>{for(let i=0;i<6;i++){Q(x-5+i,yh-32+i,2,2,col);Q(x+4-i,yh-32+i,2,2,col)}
 const px=x-2,py=yh-25;
 if(s==0){Q(x-2,yh-26,5,3,col)}
 else if(s==1){Q(px,py,4,4,'#9ae8ff')}
 else if(s==2){Q(px-1,py,6,6,'#ffd60a');Q(px+1,py+2,2,2,'#c98a00')}
 else if(s==3){Q(px+1,py-1,2,7,col);Q(px-1,py+1,6,2,col)}
 else if(s==4){Q(px,py,5,5,'#e8601a');Q(px,py+2,5,1,'#111')}
 else if(s==5){Q(px,py,4,7,'#c0c4cc');Q(px+1,py+2,2,1,'#555')}
 else if(s==6){for(let i=0;i<6;i++)Q(x-5+i*2,yh-31+(i<3?i:5-i)*2,2,2,'#fff')}
 else if(s==7){Q(px+2,py-1,2,3,'#ffd60a');Q(px,py+2,4,2,'#ffd60a');Q(px+1,py+4,2,3,'#ffd60a')}
 else if(s==8){Q(px+1,py-1,2,6,'#ffd60a');Q(px-1,py+1,6,2,'#ffd60a')}
 else{Q(px-1,py+1,6,3,'#ffd60a');Q(px-1,py-1,2,2,'#ffd60a');Q(px+3,py-1,2,2,'#ffd60a')}};
const SXD=(Q,x,y,f,col,s)=>{[x-6,x+1].forEach((lx,k)=>{const h=s==2?14:8,top=y-5-h;Q(lx,top,5,h,col);
 if(s==1){Q(lx,top+2,5,1,'#fff');Q(lx,top+5,5,1,'#fff')}
 else if(s==3){Q(lx,top,5,2,'#fff');Q(lx,top+4,5,2,'#fff')}
 else if(s==4){Q(lx+1,top+1,1,1,'#fff');Q(lx+3,top+3,1,1,'#fff');Q(lx+1,top+5,1,1,'#fff')}
 else if(s==5){Q(lx,top+1,2,1,'#fff');Q(lx+2,top+3,3,1,'#fff');Q(lx,top+5,2,1,'#fff')}
 else if(s==6){Q(lx,top,5,h>>1,'#fff')}
 else if(s==7){Q(lx,top,5,3,'#ff9a1a');Q(lx+1,top-1,3,1,'#ffd60a')}})};
const BD=(Q,x,yh,f,col,s)=>{[x-f*8-2,x+f*7-2].forEach(ax=>{
 if(s==0)Q(ax-1,yh-16,7,3,col);
 else if(s==1)Q(ax-1,yh-27,7,3,col);
 else if(s==2){Q(ax-1,yh-16,7,2,col);Q(ax-1,yh-12,7,2,col)}
 else if(s==3)Q(ax-1,yh-29,7,10,col);
 else if(s==4){Q(ax-1,yh-17,7,4,'#fff');Q(ax-1,yh-16,7,1,col)}
 else{Q(ax-1,yh-16,7,3,col);Q(ax,yh-18,1,2,col);Q(ax+2,yh-18,1,2,col);Q(ax+4,yh-18,1,2,col)}})};
const PA=(Q,c,x,yh,f,col,s)=>{const ex=x+f*4,fy=yh-40,a=c.globalAlpha;
 if(s==0)Q(ex-3,yh-42,7,2,col);
 else if(s==1){Q(ex-2,fy-1,4,1,col);Q(ex-2,fy+1,4,1,col)}
 else if(s==2){Q(ex-1,fy,3,1,col);Q(ex,fy-1,1,3,col)}
 else if(s==3)Q(ex,yh-42,2,5,col);
 else if(s==4){c.globalAlpha=a*.55;Q(f>0?x:x-8,yh-52,8,19,col);c.globalAlpha=a}
 else if(s==5){c.globalAlpha=a*.8;Q(x-8,yh-47,16,4,col);c.globalAlpha=a}
 else if(s==6){Q(ex-1,yh-49,1,9,col);Q(ex-2,yh-47,3,1,col)}
 else if(s==7){Q(ex-3,fy,1,1,col);Q(ex,fy+1,1,1,col);Q(ex+2,fy-1,1,1,col)}
 else if(s==8){Q(ex+1,yh-49,2,3,col);Q(ex,yh-46,2,3,col);Q(ex+1,yh-43,2,3,col)}
 else{for(let i=0;i<3;i++){Q(ex-5,fy-1+i*2,4,1,col);Q(ex+3,fy-1+i*2,4,1,col)}}};
const WG=(Q,x,yh,f,t,col,s)=>{const fl=Math.round(Math.sin(t*.2)*3),e=f>0?x-8:x+8,at=(off,w)=>f>0?e-off-w:e+off;
 for(let k=0;k<5;k++){const w=s==3?10-k:(s==4?14:13-k*2),y=yh-46+k*(s==1?4:3)+(k<3?-fl:fl),c2=s==5&&(k+(t>>3))%2?'#ff9a1a':col;
  Q(at(k*(s==3?3:4),w),y,w,s==1?4:3,c2);
  if(s==2)Q(at(k*4+2,3),y+1,2,1,'#fff');
  if(s==1&&k%2==0)Q(at(k*4+w,3),y+3,3,3,col)}};
const CP=(Q,x,yh,f,t,r,col,s)=>{const e=f>0?x-8:x+8,fl=Math.round(Math.sin(t*.12)*2)+(r?3:0),h=s==1?22:s==4?36:34,w=s==4?11:8,at=(o,ww)=>f>0?e-o-ww:e+o;
 Q(at(0,w+fl),yh-33,w+fl,h,col);
 if(s==2){for(let k=0;k<h;k+=6)Q(at(w+fl-3,3),yh-33+k,3,3,'rgba(0,0,0,.55)')}
 if(s==3)Q(at(0,w+fl),yh-33,w+fl,4,'#fff');
 if(s==4)Q(at(3,5),yh-24,5,5,'#ffd60a');
 if(s==5)for(let k=0;k<h;k+=4)Q(at(0,w+fl),yh-33+k,w+fl,2,(k>>2)%2?'#ff9a1a':'#ffd60a');
 if(s==6)Q(at(0,(w+fl)>>1),yh-33,(w+fl)>>1,h,'rgba(0,0,0,.35)');
 if(s==7){Q(at(2,2),yh-28,2,2,'#fff');Q(at(5,2),yh-18,2,2,'#fff');Q(at(2,2),yh-10,2,2,'#fff')}};
dP=function(c,x,y,f,b,o){o=o||{};
 if(!b||!(b.cp||b.wg||b.gl||b.ch||b.sx||b.bd||b.pa))return _dP(c,x,y,f,b,o);
 const t=o.t||0,cr=o.cr||0,r=o.r||0,air=o.air,bob=!r&&!air?Math.round(Math.sin(t*.08)):0,yh=y-(28-cr)+bob;
 const Q=(px,py,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(px),Math.round(py),w,h)};
 const tf=()=>{c.translate(x,y);c.scale(o.sx||1,o.sy||1);c.translate(-x,-y)};
 c.save();tf();try{if(b.wg)WG(Q,x,yh,f,t,b.wg[0],b.wg[1]);if(b.cp)CP(Q,x,yh,f,t,r,b.cp[0],b.cp[1])}catch(e){}c.restore();
 _dP(c,x,y,f,b,o);
 c.save();tf();try{if(b.sx)SXD(Q,x,y,f,b.sx[0],b.sx[1]);if(b.bd)BD(Q,x,yh,f,b.bd[0],b.bd[1]);if(b.ch)CH(Q,x,yh,b.ch[0],b.ch[1]);if(b.pa)PA(Q,c,x,yh,f,b.pa[0],b.pa[1]);if(b.gl)GL(Q,x,yh,f,t,b.gl[0],b.gl[1])}catch(e){}c.restore()};

/* ---------- court skins (floor overlay on the cached background) ---------- */
const _bgc=bgc;let CC={k:'',c:null};
bgc=function(m){const base=_bgc(m);let ct=null;try{ct=S&&S.b&&S.b[S.sel]&&S.b[S.sel].ct}catch(e){}
 if(!ct||!ct[0])return base;const k=base.mid+'|'+ct[0]+'|'+ct[1];if(CC.k==k&&CC.c)return CC.c;
 const c=document.createElement('canvas');c.width=base.width;c.height=base.height;c.mid=base.mid;const g=c.getContext('2d');g.drawImage(base,0,0);
 g.save();g.beginPath();g.rect(0,334,W,H-334);g.clip();const col=ct[0],s=ct[1];g.fillStyle=g.strokeStyle=col;
 if(s==0){g.globalAlpha=.5;g.fillRect(0,334,W,H)}
 else if(s==1){for(let x=0;x<W;x+=40)for(let y=334;y<H;y+=40){g.globalAlpha=(x/40+(y-334)/40)%2?.55:.12;g.fillStyle=(x/40+(y-334)/40)%2?col:'#000';g.fillRect(x,y,40,40)}}
 else if(s==2){g.globalAlpha=.5;for(let x=0;x<W;x+=60)g.fillRect(x,334,30,H)}
 else if(s==3){g.globalAlpha=.6;g.lineWidth=6;for(let r=40;r<460;r+=40){g.beginPath();g.ellipse(400,392,r,r*.3,0,0,7);g.stroke()}}
 else if(s==4){g.globalAlpha=.6;g.lineWidth=3;for(let x=-40;x<W+40;x+=40)for(let y=334;y<H+40;y+=40){g.beginPath();g.moveTo(x,y-20);g.lineTo(x+20,y);g.lineTo(x,y+20);g.lineTo(x-20,y);g.closePath();g.stroke()}}
 else{g.globalAlpha=.25;g.fillRect(0,334,W,H);g.globalAlpha=.8;g.lineWidth=2;for(let x=0;x<W;x+=40){g.beginPath();g.moveTo(x,334);g.lineTo(x,H);g.stroke()}for(let y=334;y<H;y+=29){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}}
 g.restore();CC={k,c};return c};

/* ---------- celebration fx 4..9 ---------- */
const _cf=confetti;
confetti=function(x,by){_cf(x,by);try{const f=M.p[by].b.fx;if(!f||f[1]<4)return;const c=f[0],pt=M.pt,k=f[1]-4;
 if(k==0)for(let i=0;i<54;i++){const a=i*.45,v=1+i*.09;pt.push({x,y:HY,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,g:.05,l:60,s:4,c:i%3?c:'#fff'})}
 else if(k==1)for(let i=0;i<60;i++)pt.push({x:x+(R()-.5)*240,y:R()*30,vx:0,vy:7+R()*5,l:40,s:2+i%3,c:i%4?c:'#fff'});
 else if(k==2)for(let i=0;i<16;i++){const a=i/16*6.283;for(let j=1;j<4;j++)pt.push({x,y:HY,vx:Math.cos(a)*j*2.2,vy:Math.sin(a)*j*2.2,l:34+j*6,s:4,c})}
 else if(k==3)M.fp.push({x,y:HY,r:0,l:26,c},{x,y:HY,r:12,l:22,c:'#fff'},{x,y:HY,r:24,l:18,c});
 else if(k==4)for(let q=0;q<3;q++){const cx=x+(R()-.5)*120,cy=HY-60-R()*80;for(let i=0;i<22;i++){const a=R()*6.283,v=1+R()*3.5;pt.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.06,l:45+q*8,s:3,c:i%3?c:'#fff'})}}
 else{const Hh=['..X.X..','.XXXXX.','.XXXXX.','..XXX..','...X...'];for(let n=0;n<4;n++){const ox=x+(n-1.5)*30;Hh.forEach((row,ry)=>[...row].forEach((ch,rx)=>ch=='X'&&pt.push({x:ox+rx*4,y:HY-ry*4,vx:0,vy:-1.6,l:70,s:4,c})))}}
}catch(e){}};

/* ---------- emote key (5) ---------- */
addEventListener('keydown',e=>{if(e.code!='Digit5'||e.repeat||!M||!M.live)return;M.p.forEach(p=>{if(!p.ai&&p.b&&p.b.emo)p.em={t:p.b.emo,l:90}})});
}catch(e){console.warn('shop2 failed',e)}})();
