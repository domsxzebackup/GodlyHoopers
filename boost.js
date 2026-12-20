// ===== GODLY HOOPERS: BOOST PACK =====
// pause menu (ESC / P), match stats screen, score camera-punch, vignette, bounce + crowd audio, control hints
(function(){
const lp=(a,b,t)=>a+(b-a)*t;
const mut=()=>{const e=document.getElementById('mt');return !!e&&e.textContent=='\u{1F507}'};
const actx=()=>{try{AC=AC||new AudioContext();if(AC.state=='suspended')AC.resume();return AC}catch(e){return null}};
function tone(f0,f1,d,ty,v){if(mut())return;const a=actx();if(!a)return;try{const t=a.currentTime,o=a.createOscillator(),n=a.createGain();o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(1,f1),t+d);n.gain.setValueAtTime(v,t);n.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(n);n.connect(a.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
function crowd(d,v){if(mut())return;const a=actx();if(!a)return;try{const t=a.currentTime,n=a.sampleRate*d|0,bf=a.createBuffer(1,n,a.sampleRate),da=bf.getChannelData(0);for(let i=0;i<n;i++){const k=i/n;da[i]=(Math.random()*2-1)*Math.sin(Math.PI*Math.min(1,k*1.15))}const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=bf;f.type='bandpass';f.frequency.value=900;f.Q.value=.6;g.gain.value=v;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t)}catch(e){}}

// ---------- pause ----------
let PZ=0;
const live=()=>M&&M.live&&cur=='play'&&!M.done&&!M.gm;
const setP=v=>{PZ=v?1:0;if(PZ)for(const k in ks)ks[k]=0};
function quit(){PZ=0;if(M&&M.o.m!='2p'&&!M.done&&M.fr>60)fin(1);go('home')}
addEventListener('keydown',e=>{if(!live())return;
if((e.code=='Escape'||e.code=='KeyP')&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();setP(!PZ);return}
if(PZ){if(e.code=='KeyQ'&&!e.repeat)quit();e.preventDefault();e.stopImmediatePropagation()}},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&live())setP(1)});
addEventListener('blur',()=>{if(live())setP(1)});
const _up=up;up=function(i){if(PZ)return;_up(i)};
const _stl=stl;stl=function(i){if(PZ)return;_stl(i)};
const _play=play;play=function(o){PZ=0;_play(o);if(M){const n=()=>({a:0,m:0,g:0,d:0,b:0,s:0,bs:0,p:0});M.st=[n(),n()];M.ls=[0,0];M.lsh=null}};
const _go=go;go=function(n,a){PZ=0;_go(n,a)};
const mk=(txt,css,fn)=>{const b=document.createElement('button');b.textContent=txt;b.style.cssText='position:fixed;z-index:35;display:none;margin:0;'+css;b.onclick=e=>{fn();b.blur()};document.body.appendChild(b);return b};
const pb=mk('\u23F8','bottom:calc(12px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);width:48px;height:48px;border-radius:50%;padding:0;background:#000a;color:#ffd60a;border:3px solid #ffd60a;font-size:16px',()=>setP(1));
const rb=mk('RESUME','top:calc(50% - 10px);left:50%;transform:translateX(-50%);min-width:190px',()=>setP(0));
const qb=mk('QUIT MATCH','top:calc(50% + 50px);left:50%;transform:translateX(-50%);min-width:190px',quit);
const coarse=matchMedia('(pointer:coarse)');
setInterval(()=>{const l=live()||(PZ&&M&&M.live&&!M.done);pb.style.display=(l&&!PZ&&coarse.matches)?'block':'none';rb.style.display=qb.style.display=(l&&PZ)?'block':'none'},100);

// ---------- stats ----------
const _sh=shoot;shoot=function(p){const st=M&&M.st;if(st){st[p.i].a++;M.lsh=p.i}_sh(p);const s=M.ball.sh;if(st&&s){if(s.gr)st[p.i].g++;if(s.dunk)st[p.i].d++}};
const _step=step;step=function(){if(PZ&&M&&!M.gm)return;_step();const m=M;if(!m||!m.st||m.gm||m.done&&m.pause<=0)return;
for(let i=0;i<2;i++){const d=m.s[i]-m.ls[i];if(d>0){m.st[i].m++;m.st[i].p+=d;crowd(1.1,m.hs[i]>=3?.2:.1)}m.ls[i]=m.s[i];if(m.hs[i]>m.st[i].bs)m.st[i].bs=m.hs[i]}
if(m.msgT==60){const t=m.msg;if(t=='STEAL!'&&m.ball.own)m.st[m.ball.own.i].s++;else if((t=='BLOCKED!'||t=='SWATTED!')&&m.lsh!=null)m.st[1-m.lsh].b++}};
const _res=T.res;T.res=r=>{let h=_res(r);const m=M;if(!m||!m.st)return h;
const row=(n,s)=>'<p><b class=me>'+n+'</b> FG '+s.m+'/'+s.a+' ('+(s.a?Math.round(s.m/s.a*100):0)+'%) &middot; PTS '+s.p+' &middot; PERFECT '+s.g+' &middot; DUNKS '+s.d+'</p><p>STEALS '+s.s+' &middot; BLOCKS '+s.b+' &middot; BEST STREAK '+s.bs+'</p>';
const two=r.o.m=='2p',sec=Math.floor(m.fr/60),html='<div class=pg><p class=me>MATCH STATS &middot; '+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')+'</p>'+(m.gm?'<p>&#9889; GOD MODE FINISH</p>':'')+row(two?'P1':'YOU',m.st[0])+(two?row('P2',m.st[1]):'')+'</div>';
const i=h.indexOf('<button class=big');return i<0?h+html:h.slice(0,i)+html+h.slice(i)};

// ---------- bounce sound ----------
const _bs=bs;bs=function(){const b=M&&M.ball,v0=b?b.vy:0;_bs();if(b&&!b.own&&!b.sh&&v0>2.5&&b.vy<0&&b.y>FL-14)tone(120,55,.09,'sine',Math.min(.09,.02+v0*.008))};

// ---------- camera punch, vignette, pause overlay ----------
let VG=null;
const _draw=draw;draw=function(){const m=M;if(!m||!m.live||m.gm)return _draw();
let z=1,cx=400,cy=225;
if(!m.done&&m.pause>0&&m.pause<=75){const k=Math.sin(Math.PI*cl((75-m.pause)/75,0,1));z=1+.09*k;cx=lp(400,HX[m.last|0],.55*k);cy=lp(225,HY,.4*k);cx=cl(cx,W/2/z,W-W/2/z);cy=cl(cy,H/2/z,H-H/2/z)}
if(z>1.001){X.save();X.translate(W/2,H/2);X.scale(z,z);X.translate(-cx,-cy);_draw();X.restore()}else _draw();
if(!VG){VG=X.createRadialGradient(400,225,210,400,225,530);VG.addColorStop(0,'rgba(0,0,0,0)');VG.addColorStop(1,'rgba(0,0,0,.34)')}
X.fillStyle=VG;X.fillRect(0,0,W,H);
if(PZ){X.save();X.fillStyle='rgba(0,0,0,.62)';X.fillRect(0,0,W,H);X.textAlign='center';X.font='28px "Press Start 2P",monospace';X.fillStyle='#000';X.fillText('PAUSED',404,164);X.fillStyle='#ffd60a';X.fillText('PAUSED',400,160);X.font='9px "Press Start 2P",monospace';X.fillStyle='#fff';X.fillText('ESC / P = RESUME   Q = QUIT MATCH',400,H-30);X.restore()}};

// ---------- control hints ----------
const _home=T.home;T.home=()=>_home().replace('SPAM LEFT/RIGHT = CROSSOVER, SPIN, STEP BACK','SPAM LEFT/RIGHT = CROSSOVER, SPIN, STEP BACK<br>SHIFT = SPRINT &middot; E = HEAT SHOT &middot; F = GOD MODE (GOD BUILD) &middot; ESC = PAUSE');
const _vs=T.vs;T.vs=o=>{let h=_vs(o);if(o.a.god||(o.b&&o.b.god)||ADM)h=h.replace('M MUTE','M MUTE &middot; F GOD MODE'+(o.m=='2p'?' (P2: L)':''));return h};
})();
