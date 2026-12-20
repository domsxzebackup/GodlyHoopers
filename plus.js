// ===== GODLY HOOPERS: PLUS PACK =====
// gamepad support, R = rematch, MATCH POINT banner, on-fire edge glow, sprint speed lines
(function(){
const kd=c=>{try{dispatchEvent(new KeyboardEvent('keydown',{code:c,key:c,bubbles:true,cancelable:true}))}catch(e){}};
// ---- rematch with R ----
addEventListener('keydown',e=>{if(cur=='res'&&e.code=='KeyR'&&!e.repeat&&VO&&[...U.querySelectorAll('button')].some(b=>b.textContent=='REMATCH'))play(VO)});
// ---- gamepad: pad 0 = P1 (or the player vs CPU), pad 1 = P2 in 2-player ----
const ST=[{on:0,b:{}},{on:0,b:{}}];
function poll(){requestAnimationFrame(poll);let pads=[];try{pads=navigator.getGamepads?navigator.getGamepads():[]}catch(e){}
for(let i=0;i<2;i++){const g=pads[i],s=ST[i],L=i?'ArrowLeft':'KeyA',Rr=i?'ArrowRight':'KeyD',SP=i?'ShiftRight':'ShiftLeft';
if(!g||!g.connected){if(s.on){ks[L]=ks[Rr]=ks[SP]=0;s.on=0}continue}
const pr=n=>!!(g.buttons[n]&&g.buttons[n].pressed),edge=(n,fn)=>{const v=pr(n);if(v&&!s.b[n])fn();s.b[n]=v};
const live=M&&M.live&&cur=='play'&&(i==0||M.o.m=='2p');
if(cur=='res'){edge(0,()=>{if(VO&&[...U.querySelectorAll('button')].some(b=>b.textContent=='REMATCH'))play(VO)});edge(1,()=>go('home'));continue}
if(!live){if(s.on){ks[L]=ks[Rr]=ks[SP]=0;s.on=0}continue}
s.on=1;
if(M.gm){edge(0,()=>kd('Enter'));edge(9,()=>kd('Enter'));continue}
const ax=(Math.abs(g.axes[0])>.3?Math.sign(g.axes[0]):0)+(pr(15)?1:0)-(pr(14)?1:0);
ks[L]=ax<0?1:0;ks[Rr]=ax>0?1:0;ks[SP]=pr(5)||pr(7)?1:0;
edge(0,()=>up(i));edge(2,()=>stl(i));edge(3,()=>kd(i?'Enter':'KeyE'));edge(4,()=>kd(i?'KeyL':'KeyF'));edge(9,()=>kd('KeyP'))}}
requestAnimationFrame(poll);
// ---- extra HUD ----
let lf=-1,fc=0,FG=null;
const _draw=draw;draw=function(){_draw();const m=M;if(!m||!m.live||m.gm)return;
if(m.fr===lf)fc++;else{fc=0;lf=m.fr}if(fc>2||m.done||m.cd>0)return;
X.save();
// on fire: pulsing orange screen edge for the hot player
const hot=m.hs[0]>=3||m.hs[1]>=3;
if(hot){if(!FG){FG=X.createRadialGradient(400,225,230,400,225,520);FG.addColorStop(0,'rgba(255,100,20,0)');FG.addColorStop(1,'rgba(255,110,20,.4)')}X.globalAlpha=.55+.45*Math.sin(m.fr*.2);X.fillStyle=FG;X.fillRect(0,0,W,H);X.globalAlpha=1}
// sprint speed lines
m.p.forEach(p=>{if(p.spr2&&p.y>=FL){X.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<6;i++){const y=p.y-12-((m.fr*7+i*23)%70),l=26+((i*37)%30);X.fillRect(p.x-p.f*(14+((m.fr+i*9)%18))-(p.f>0?l:0),y,l,1)}}});
// match point banner
const a=m.s[0],b=m.s[1];
if(a>=10||b>=10){const t=a>=10&&b>=10?'NEXT BASKET WINS':'MATCH POINT';X.font='9px "Press Start 2P",monospace';X.textAlign='center';X.globalAlpha=.6+.4*Math.sin(m.fr*.15);X.fillStyle='#000';X.fillText(t,402,62);X.fillStyle='#ff5a5a';X.fillText(t,400,60);X.globalAlpha=1}
X.restore()};
// ---- hints ----
const _h=T.home;T.home=()=>_h().replace('ESC = PAUSE','ESC = PAUSE &middot; R = REMATCH<br>GAMEPAD: A JUMP/SHOOT &middot; X STEAL &middot; Y HEAT &middot; RB SPRINT &middot; LB GOD &middot; START PAUSE');
})();
