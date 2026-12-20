// ===== GODLY HOOPERS v3: pro sprites, new moves, events, music =====
(function(){
const ES=s=>String(s).replace(/[&<>\"']/g,c=>'&#'+c.charCodeAt(0)+';');
const EV={coin:['2X COINS','💰'],xp:['2X XP','⭐'],fire:['HEAT WAVE','🔥'],lowg:['MOON GRAVITY','🌙'],heavy:['HEAVY GRAVITY','🪨'],giant:['GIANT MODE','🦣'],mini:['MINI MODE','🐜'],map:['SPOTLIGHT MAP','🗺️'],gift:['GIFT DROP','🎁'],item:['ITEM DROP','👕'],tour:['TOURNAMENT','🏆'],boss:['BOSS BATTLE','👹'],note:['ANNOUNCEMENT','📣']};
const evs=()=>{DB.ev=(DB.ev||[]).filter(e=>e.u>Date.now());return DB.ev},evA=k=>evs().find(e=>e.k==k),evP=e=>+e.p||({gift:500,tour:2000,boss:1000}[e.k]||0);
const tl=ms=>{const m=Math.max(0,Math.ceil(ms/6e4));return m>=1440?Math.floor(m/1440)+'D '+Math.floor(m%1440/60)+'H':m>=60?Math.floor(m/60)+'H '+m%60+'M':m+'M'};
const b64=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
const sty=document.createElement('style');sty.textContent='.evb{background:linear-gradient(90deg,#ff3d81,#ffb703);color:#111;font-size:8px;padding:6px 0;margin:6px 0;border:3px solid #000;white-space:nowrap;overflow:hidden}.evb span{display:inline-block;animation:mq 16s linear infinite}@keyframes mq{from{transform:translateX(60%)}to{transform:translateX(-100%)}}#mt{position:fixed;top:8px;right:8px;z-index:25;background:#000a;color:#fff;border:2px solid #fff4;padding:4px 7px;font-size:14px;cursor:pointer}#tcn b{min-width:54px;height:54px;font-size:7px}#tcn div:last-child{flex-wrap:wrap;justify-content:flex-end;max-width:58%}';document.head.appendChild(sty);
// ---- event link intake ----
(function(){const m=/#ev=([^&]+)/.exec(location.hash);if(!m)return;try{const e=JSON.parse(decodeURIComponent(escape(atob(m[1]))));if(Object.prototype.hasOwnProperty.call(EV,e.k)&&typeof e.u=='number'&&e.u>Date.now()&&e.u-Date.now()<31*864e5&&typeof e.id=='string'){e.id=e.id.replace(/[^a-z0-9]/gi,'').slice(0,8);if(!e.id)throw 0;e.n=String(e.n||'').slice(0,24);e.p=String(e.p||'').slice(0,80);if(['gift','tour','boss'].includes(e.k))e.p=String(Math.min(10000,Math.max(0,+e.p||0)));if(!(DB.ev||[]).some(x=>x.id==e.id)){(DB.ev=DB.ev||[]).unshift({id:e.id,k:e.k,u:e.u,n:e.n,p:e.p});sv();setTimeout(()=>toast('EVENT UNLOCKED: '+(e.n||EV[e.k][0])),900)}}}catch(x){}history.replaceState(null,'',location.pathname)})();
// ---- pro sprites: outline + cel shading + hair/number ----
let OL=0,MS=1;
window.QX=(c,px,py,w,h,col)=>{px=Math.round(px);py=Math.round(py);if(OL){if(col[0]!='#'||col.length>7||w<3||h<3)return;c.fillStyle='#0a0a14';c.fillRect(px-1,py-1,w+2,h+2);return}c.fillStyle=col;c.fillRect(px,py,w,h);if(col[0]=='#'&&col.length<=7&&w>=4&&h>=4){c.fillStyle='rgba(255,255,255,.2)';c.fillRect(px,py,w,1);c.fillRect(px,py,1,h-1);c.fillStyle='rgba(0,0,0,.22)';c.fillRect(px,py+h-1,w,1);c.fillRect(px+w-1,py+1,1,h-1)}};
const DG='111101101101111,010110010010111,111001111100111,111001111001111,101101111001001,111100111001111,111100111101111,111001001001001,111101111101111,111101111001111'.split(',');
window.NUMX=(Q,b,x,yh,tc)=>{const n=b.num!=null&&b.num!==''?parseInt(b.num):hh(b.n||'X')%10,g=DG[n]||DG[0];for(let i=0;i<15;i++)if(g[i]=='1')Q(x-3+(i%3)*2,yh-28+((i/3)|0)*2,2,2,tc)};
window.HX2=(Q,b,x,yh,f,hr)=>{const s=+b.hst||0;if(s==1){Q(x-12,yh-62,24,9,hr);Q(x-14,yh-56,4,8,hr);Q(x+10,yh-56,4,8,hr)}else if(s==2){Q(x-2,yh-68,4,13,hr);Q(x-4,yh-64,2,6,hr);Q(x+2,yh-64,2,6,hr)}else if(s==3){Q(f>0?x-12:x+8,yh-54,4,24,hr);Q(f>0?x-8:x+4,yh-54,4,18,hr)}else if(s==4){Q(x-4,yh-67,8,7,hr);Q(x-2,yh-60,4,3,hr)}};
try{const src=dP.toString().replace('function dP(','function dP2(').replace('=>{c.fillStyle=col;c.fillRect(Math.round(px),Math.round(py),w,h)}','=>QX(c,px,py,w,h,col)').replace("hr='#14110f'","hr=b.hcol||'#14110f'").replace("Q(f>0?x+1:x-9,yh-52,8,3,hr);","Q(f>0?x+1:x-9,yh-52,8,3,hr);HX2(Q,b,x,yh,f,hr);").replace("Q(f>0?x-8:x+3,yh-32,5,24,'rgba(0,0,0,.12)');","NUMX(Q,b,x,yh,tc);Q(f>0?x-8:x+3,yh-32,5,24,'rgba(0,0,0,.12)');");
if(src.includes('QX(c,px')){(0,eval)(src);
dP=function(c,x,y,f,b,o){o=o||{};let p=null;if(cur=='play'&&M&&M.live&&M.p)p=M.p.reduce((a,q)=>q.b===b&&(!a||Math.abs(q.x-x)<Math.abs(a.x-x))?q:a,null);
c.save();if(p){const sc=MS*(b.boss?1.3:1);if(sc!=1){c.translate(x,y);c.scale(sc,sc);c.translate(-x,-y)}
const fs=p.fs;if(fs){const a=fs.k=='360 SPIN'?fs.t/22*6.283*f:fs.k=='BACKFLIP'?-fs.t/22*6.283*f:fs.k=='WINDMILL'?Math.sin(fs.t/22*3.14)*.5*f:0;c.translate(x,y-32);c.rotate(a);c.translate(-x,-(y-32))}
if(p.heat){c.fillStyle='rgba(255,122,26,'+(.18+.1*Math.sin(M.fr*.4))+')';c.fillRect(x-16,y-96,32,100);c.fillStyle='rgba(255,214,10,.2)';c.fillRect(x-9,y-100,18,104)}
if(p.spr2){OL=0;for(let i=1;i<=2;i++){c.globalAlpha=.22/i;dP2(c,x-f*10*i,y,f,b,Object.assign({},o,{sx:1}))}c.globalAlpha=1}}
OL=1;dP2(c,x,y,f,b,o);OL=0;dP2(c,x,y,f,b,o);
if(o.st){c.fillStyle='#ffd60a';const t=(o.t||0)*.2;for(let i=0;i<3;i++){const a=t+i*2.1;c.fillRect(Math.round(x+Math.cos(a)*14),Math.round(y-98+Math.sin(a)*4),4,4)}}
c.restore()}}}catch(e){console.warn('sprite upgrade skipped',e)}
const _td=tagDraw;tagDraw=function(p){const k=(MS*(p.b.boss?1.3:1)-1)*70;if(k>0){X.save();X.translate(0,-k);_td(p);X.restore()}else _td(p)};
// ---- builder: hair / style / number ----
const HC=[['BLACK','#14110f'],['BROWN','#5a3a1e'],['BLONDE','#e6c35c'],['RED','#c0392b'],['BLUE','#3a86ff'],['PINK','#ff6ad5'],['WHITE','#f0f0f0'],['GREEN','#2ecc71'],['PURPLE','#8e44ad']],HS=['BUZZ','AFRO','MOHAWK','DREADS','BUN'];
const _bd=T.builder;T.builder=()=>{const b=S.b[S.sel],h=_bd(),sel=(f,a,v)=>`<select onchange="cs('${f}',this.value)">${a.map(([n,c])=>`<option value="${c}" ${String(c)==String(v)?'selected':''}>${n}</option>`).join('')}</select>`;
const row='<div>'+sel('hcol',HC,b.hcol||'#14110f')+sel('hst',HS.map((n,i)=>[n,i]),b.hst||0)+sel('num',[...Array(10)].map((_,i)=>['#'+i,i]),b.num!=null&&b.num!==''?b.num:hh(b.n||'X')%10)+'</div>';
return h.replace('<div><select onchange="cs(\'sk\',this.value)">',row+'<div><select onchange="cs(\'sk\',this.value)">')};
const _bot=bot;bot=function(l){const b=_bot(l);b.hcol=HC[F(R()*HC.length)][1];b.hst=F(R()*5);b.num=F(R()*10);return b};
// ---- new moves: sprint, juke, swat, heat shot, dunk flair, emotes ----
function hc(p){if(!p||(p.ht||0)<100||p.heat||M.pause||M.done||M.cd>0)return;p.heat=1;p.ht=0;msg('HEAT CHECK!');M.sk=4;bp(1200,.2)}
const _mv=mv;mv=function(p,d){_mv(p,d);if(d&&p.sprH&&p.stun<=0&&p.y>=FL&&!p.g&&(p.ex||0)<=0&&(p.stm==null||p.stm>0)){p.x=cl(p.x+d*p.sp*.7*(p.has?.85:1),28,772);p.stm=(p.stm==null?100:p.stm)-1.5;p.spr=1;if(M.fr%3==0)dust(p.x-d*8,1)}};
const _hum=hum;hum=function(p,i){const two=M.o.m=='2p';p.sprH=(two?(i?ks.ShiftRight:ks.ShiftLeft):(ks.ShiftLeft||ks.ShiftRight||ks.sprT))?1:0;_hum(p,i)};
const _ai=ai;ai=function(p){const b=M.ball;p.sprH=((p.has&&p.tx!=null&&Math.abs(p.tx-p.x)>140)||(!p.has&&!M.p[1-p.i].has&&!b.sh&&Math.abs(b.x-p.x)>160))&&p.stm>25?1:0;_ai(p);if((p.ht||0)>=100&&p.has&&!p.heat&&R()<.02)hc(p)};
const _ph=ph;ph=function(p){const sp=p.spr;_ph(p);if(p.stm==null)p.stm=100;p.spr2=sp;p.spr=0;p.stm=Math.max(0,p.stm);if(!sp&&p.stm<100)p.stm=Math.min(100,p.stm+((p.ex||0)>0?.35:.6));if(p.ex>0)p.ex--;else if(p.stm<=0)p.ex=60;if(p.fs){p.fs.t++;if(p.fs.t>24)p.fs=null}if(p.swt>0)p.swt--};
const _stl=stl;stl=function(i){const p=M.p[i];if(p.has&&p.y>=FL&&p.cd<=0&&p.stun<=0&&!M.pause&&!M.done&&M.cd<=0){p.cd=34;startMove(p);return}_stl(i)};
const _up=up;up=function(i){const p=M.p[i];_up(i);if(!p.has&&p.vy<0&&!(M.pause||M.done))p.swt=22};
const _sh=shoot;shoot=function(p){const hot=p.heat;if(hot){p.heat=0;const g=p.b.god;p.b.god=1;_sh(p);p.b.god=g}else _sh(p);const s=M.ball.sh;if(hot&&s){s.pts=Math.max(s.pts,3);p.fb.t='HEAT!'}if(p.dk>0&&s){const k=['TOMAHAWK','WINDMILL','360 SPIN','REVERSE','BACKFLIP'][F(R()*5)];p.fs={k,t:0};if(!hot)msg(k+'!')}};
const _step=step;step=function(){_step();const m=M,b=m.ball;if(m.cd>0||m.done)return;m.p.forEach((p,i)=>{const o=m.p[1-i];if(p._s==null)p._s=0;if(m.s[i]>p._s){p.ht=Math.min(100,(p.ht||0)+35*(evA('fire')?2:1));o.ht=Math.min(100,(o.ht||0)+15);if(p.ai&&R()<.5)p.em={t:['😎','🔥','👑'][F(R()*3)],l:90};else if(o.ai&&R()<.4)o.em={t:'😤',l:90}}p._s=m.s[i];
if(p.swt>0&&b.sh&&b.sh.by!=i&&!b.sh.god&&!b.sh.dunk&&b.t<22&&p.y<FL-25&&Math.abs(p.x-b.x)<55&&b.y>p.y-130&&!m.pause){if(R()<.3+p.b.st.def/99*.45){b.sh=null;b.vx=p.f*6;b.vy=-4;msg('SWATTED!');m.hs[o.i]=0;m.sk=8;p.ht=Math.min(100,(p.ht||0)+25);p.swt=0;bp(120);ns(.15,.05)}else p.swt=0}})};
const EM=['😎','🔥','😂','👏'],HK=[['KeyE'],['Enter']],EK=[['Digit1','Digit2','Digit3','Digit4'],['Digit7','Digit8','Digit9','Digit0']];
addEventListener('keydown',e=>{if(e.code=='KeyM'&&!/INPUT|SELECT|TEXTAREA/.test((e.target||{}).tagName||''))mt.onclick();if(!M||!M.live||e.repeat)return;const c=e.code,two=M.o.m=='2p';[0,1].forEach(i=>{if(i&&!two)return;const p=M.p[i];if(p.ai)return;if(HK[i].includes(c))hc(p);const k=EK[i].indexOf(c);if(k>=0)p.em={t:EM[k],l:90}})});
const tn2=document.getElementById('tcn');if(tn2){tn2.children[1].insertAdjacentHTML('afterbegin','<b data-a="p">SPRINT</b><b data-a="h">HEAT</b>');tn2.addEventListener('pointerdown',e=>{const b=e.target.closest('b');if(!b||!M||!M.live)return;if(b.dataset.a=='p'){e.preventDefault();e.stopPropagation();ks.sprT=1}else if(b.dataset.a=='h'){e.preventDefault();e.stopPropagation();hc(M.p[0])}},true);['pointerup','pointercancel','pointerout'].forEach(v=>tn2.addEventListener(v,e=>{const b=e.target.closest('b');if(b&&b.dataset.a=='p')ks.sprT=0}))}
// ---- HUD ----
const _draw=draw;draw=function(){_draw();const m=M;if(!m||!m.live)return;X.save();m.p.forEach((p,i)=>{const x=i?722:14,st=Math.max(0,p.stm==null?100:p.stm)/100,ht=(p.ht||0)/100;X.fillStyle='#000a';X.fillRect(x-1,31,66,5);X.fillStyle=p.ex>0?'#e63946':'#3ddc84';X.fillRect(x,32,64*st,3);X.fillStyle='#000a';X.fillRect(x-1,37,66,5);X.fillStyle=ht>=1&&(m.fr>>3)%2?'#fff':'#ff7a1a';X.fillRect(x,38,64*ht,3);
if(p.heat||ht>=1){X.font='7px "Press Start 2P",monospace';X.textAlign=i?'right':'left';X.fillStyle='#ffd60a';X.fillText(p.heat?'HEAT ARMED':(p.ai?'':'HEAT READY'),i?786:14,52)}
if(p.em){X.font='20px serif';X.textAlign='center';X.globalAlpha=Math.min(1,p.em.l/20);X.fillText(p.em.t,p.x,p.y-150-Math.sin(p.em.l*.2)*3);X.globalAlpha=1;if(--p.em.l<=0)p.em=null}});
const ic=evs().filter(e=>['coin','xp','fire','lowg','heavy','giant','mini','map'].includes(e.k)).map(e=>EV[e.k][1]).join(' ');if(ic){X.font='11px serif';X.textAlign='center';X.fillText(ic,400,40)}X.restore()};
// ---- play / go / fin hooks ----
const _play=play;play=function(o){const e=evA('map');if(e)o.mp=cl((+e.p||1)-1,0,699);_play(o);if(evA('lowg')){G*=.7;BG*=.7}if(evA('heavy')){G*=1.3;BG*=1.3}MS=evA('giant')?1.35:evA('mini')?.72:1;M.p.forEach(p=>{p.stm=100;p.ex=0;p.ht=(evA('fire')&&!p.ai)?100:0;p.heat=0})};
const _go=go;go=function(n,a){if(n=='vs'&&a){const e=evA('map');if(e)a.mp=cl((+e.p||1)-1,0,699)}if(n!='play')MS=1;_go(n,a)};
const _f2=fin;fin=function(w){if(M.done)return;const o=M.o;_f2(w);const win=w==0;
if(o.m!='2p'&&win){if(evA('coin')){const d=(o.w||10)*(1+(o.m=='cpu'?SU.lv:0));S.c+=d;toast('2X COINS +'+d)}if(evA('xp')){S.xp=(S.xp||0)+50;toast('2X XP +50')}}
if(o.tr&&S.tn){if(win){S.tn.r++;if(S.tn.r>=3){const e=evA('tour'),pz=e?evP(e):2000;S.c+=pz;toast('CHAMPION! +'+pz+' COINS');bp(1320,.3)}}else S.tn.ok=0}
if(o.bossEv&&win){S.cl=S.cl||[];const id='b'+o.bossEv.id;if(!S.cl.includes(id)){S.cl.push(id);const rw=evP(o.bossEv);S.c+=rw;toast('BOSS DOWN! +'+rw+' COINS')}}sv()};
// ---- event gameplay ----
window.trStart=function(){const e=evA('tour');if(!e)return toast('NO TOURNAMENT');if(!S.tn||S.tn.id!=e.id)S.tn={id:e.id,r:0,ok:1};if(!S.tn.ok)return toast('YOU WERE ELIMINATED');if(S.tn.r>=3)return toast('ALREADY CHAMPION');const r=S.tn.r,nm=['QUARTERFINAL','SEMIFINAL','FINAL'][r],b=bot([58,76,92][r]);b.n=nm.slice(0,10);go('vs',{m:'cpu',a:S.b[S.sel],b,w:1,an:US.toUpperCase().slice(0,8),bn:nm+' CPU',mp:F(R()*700),tr:1})};
window.bossGo=function(){const e=evA('boss');if(!e)return;const b=bot(95);K.forEach(([k])=>b.st[k]=95);b.n='GOAT BOSS';b.boss=1;b.hat=2;b.hc='#ffd60a';b.au=['#ff3d81',0];b.hcol='#f0f0f0';b.hst=1;go('vs',{m:'cpu',a:S.b[S.sel],b,w:1,an:US.toUpperCase().slice(0,8),bn:'GOAT BOSS',mp:F(R()*700),bossEv:e})};
window.giftGo=function(){const e=evA('gift');if(!e)return;S.cl=S.cl||[];if(S.cl.includes(e.id))return toast('ALREADY CLAIMED');S.cl.push(e.id);S.c+=evP(e);sv();toast('GIFT +'+evP(e)+' COINS');go('home')};
window.itemGo=function(){const e=evA('item');if(!e)return;S.cl=S.cl||[];const it=SHOP.find(i=>i.c!='GYM'&&i.n.includes(String(e.p).toUpperCase()));if(!it||S.cl.includes(e.id))return toast('ALREADY CLAIMED');S.cl.push(e.id);if(!S.own.includes(it.id))S.own.push(it.id);sv();toast('YOU GOT '+it.n);go('home')};
const _h2=T.home;T.home=()=>{let h=_h2();const L=evs();if(!L.length)return h;S.cl=S.cl||[];const t=evA('tour'),bo=evA('boss'),g=evA('gift'),it=evA('item');
const bar='<div class=evb><span>'+L.map(e=>EV[e.k][1]+' '+ES(e.n||EV[e.k][0])+(e.k=='note'&&e.p?': '+ES(e.p):'')+' · '+tl(e.u-Date.now())+' LEFT').join(' &nbsp;&nbsp;✦&nbsp;&nbsp; ')+'</span></div>';let bt='';
if(t&&!(S.tn&&S.tn.id==t.id&&(!S.tn.ok||S.tn.r>=3)))bt+='<button class=big onclick="trStart()">🏆 TOURNAMENT'+(S.tn&&S.tn.id==t.id?' R'+(S.tn.r+1):'')+'</button>';
if(bo)bt+='<button class=big onclick="bossGo()">👹 BOSS BATTLE '+(S.cl.includes('b'+bo.id)?'(REMATCH)':'+'+evP(bo))+'</button>';
if(g&&!S.cl.includes(g.id))bt+='<button class=big onclick="giftGo()">🎁 CLAIM GIFT +'+evP(g)+'</button>';
if(it&&!S.cl.includes(it.id))bt+='<button class=big onclick="itemGo()">👕 FREE ITEM: '+ES(it.p)+'</button>';
return h.replace('<h1',bar+'<h1').replace('<div class=pg>',bt+'<div class=pg>')};
const _res=T.res;T.res=r=>{let h=_res(r);const o=r.o;if(o.tr){h=h.replace('<button class=big onclick="play(VO)">REMATCH</button>','');const n=S.tn?S.tn.r:0;h+=r.win?(n>=3?'<h3 class=pop>🏆 CHAMPION!</h3>':'<button class=big onclick="trStart()">NEXT ROUND</button>'):'<p>ELIMINATED. TRY THE NEXT EVENT</p>'}else if(o.bossEv&&r.win)h+='<h3 class=pop>👹 BOSS DEFEATED</h3>';return h};
const _vs=T.vs;T.vs=o=>_vs(o).replace('<button class=big onclick="play(VO)">START','<p style="font-size:7px">SHIFT SPRINT · E HEAT SHOT · SPACE+BALL JUKE · JUMP NEAR SHOT = SWAT · 1-4 EMOTES · M MUTE</p><button class=big onclick="play(VO)">START');
// ---- owner: event control ----
function evMk(k,h,n,p){if(k=='item'&&!SHOP.find(i=>i.c!='GYM'&&i.n.includes(String(p).toUpperCase()))){toast('NO ITEM MATCHES');return 0}const e={id:Math.random().toString(36).slice(2,8),k,u:Date.now()+h*36e5,n:String(n||'').toUpperCase().slice(0,24)||EV[k][0],p:String(p||'').slice(0,80)};(DB.ev=DB.ev||[]).unshift(e);sv();return e}
window.evNew=function(){const e=evMk($('#ek').value,+$('#ed').value,$('#en').value,$('#ep').value);if(e){toast('EVENT LIVE: '+e.n);go('own')}};
const PR=[[['coin',48,'WEEKEND BONUS'],['xp',48,'WEEKEND BONUS']],[['lowg',6,'MOON PARTY'],['map',6,'MOON PARTY','19']],[['giant',24,'GIANT FRIDAY'],['gift',24,'GIANT FRIDAY GIFT','750']],[['boss',24,'BOSS RAID','1500']],[['tour',24,'GRAND TOURNAMENT','3000']],[['fire',1,'HEAT WAVE HOUR']]];
window.evPre=function(i){PR[i].forEach(a=>evMk(a[0],a[1],a[2],a[3]||''));toast('PRESET LAUNCHED');go('own')};
window.evEnd=function(id){DB.ev=(DB.ev||[]).filter(e=>e.id!=id);sv();go('own')};
window.evLink=function(id){const e=(DB.ev||[]).find(x=>x.id==id);if(!e)return;const l=location.origin+location.pathname+'#ev='+b64(e);navigator.clipboard.writeText(l).then(()=>toast('SHARE LINK COPIED'),()=>prompt('Copy this link:',l))};
window.giveItem=function(){const q=($('#oi').value||'').toUpperCase().trim(),n=($('#oi2').value||'').trim().toLowerCase();if(!q)return toast('TYPE AN ITEM NAME');const it=SHOP.find(i=>i.c!='GYM'&&i.n.includes(q));if(!it)return toast('NO ITEM FOUND');const us=n?[DB.u[n]].filter(Boolean):Object.values(DB.u);if(!us.length)return toast('NO SUCH PLAYER');us.forEach(u=>{if(!u.d.own.includes(it.id))u.d.own.push(it.id)});sv();toast('GAVE '+it.n)};
function evUI(){const L=evs();return `<h3>🎉 EVENT CONTROL</h3><p style="font-size:7px">EVENTS SPREAD BY SHARE LINK. COPY LINK, SEND IT, PLAYERS GET THE EVENT.</p><div class=sc style="max-height:130px"><table class=tb><tr><th>EVENT<th>LEFT<th></tr>${L.map(e=>`<tr><td>${EV[e.k][1]} ${ES(e.n)}${e.p?' ('+ES(e.p)+')':''}<td>${tl(e.u-Date.now())}<td><button onclick="evLink('${e.id}')">LINK</button><button onclick="evEnd('${e.id}')">END</button></tr>`).join('')||'<tr><td colspan=3>NO ACTIVE EVENTS</tr>'}</table></div>
<div class=row><div class=col><select id=ek>${Object.entries(EV).map(([k,v])=>`<option value=${k}>${v[1]} ${v[0]}</option>`).join('')}</select><select id=ed><option value=1>1 HOUR</option><option value=6>6 HOURS</option><option value=24 selected>24 HOURS</option><option value=72>3 DAYS</option><option value=168>7 DAYS</option></select><input id=en placeholder="EVENT NAME (OPTIONAL)" maxlength=24><input id=ep placeholder="MAP # / COINS / PRIZE / ITEM / TEXT" maxlength=80><button onclick="evNew()">🚀 LAUNCH EVENT</button></div>
<div class=col><h3>PRESETS</h3><button onclick="evPre(0)">WEEKEND BONUS</button><button onclick="evPre(1)">MOON PARTY</button><button onclick="evPre(2)">GIANT FRIDAY</button><button onclick="evPre(3)">BOSS RAID</button><button onclick="evPre(4)">GRAND TOURNAMENT</button><button onclick="evPre(5)">HEAT WAVE HOUR</button></div>
<div class=col><h3>ITEM GRANT (THIS BROWSER)</h3><input id=oi2 placeholder="PLAYER (BLANK = ALL)" maxlength=14><input id=oi placeholder="ITEM e.g. NEON CROWN"><button onclick="giveItem()">GIVE ITEM</button></div></div>`}
const _own=T.own;T.own=()=>{const h=_own();if(!ADM)return h;const k='<p id=ms></p><button onclick="oa(\'exp\')">',i=h.indexOf(k);return i<0?h:h.slice(0,i)+evUI()+h.slice(i)};
// ---- mute + chiptune music ----
let MU=0;try{MU=+localStorage.getItem('ghm')||0}catch(e){}
const mt=document.createElement('div');mt.id='mt';const mu=()=>{mt.textContent=MU?'🔇':'🔊'};mu();mt.onclick=()=>{MU=1-MU;try{localStorage.setItem('ghm',MU)}catch(e){}mu()};document.body.appendChild(mt);
const _bp=bp,_ns=ns;bp=function(){if(!MU)_bp.apply(null,arguments)};ns=function(){if(!MU)_ns.apply(null,arguments)};
let mi=0;const BASS=[55,55,82.4,55,65.4,65.4,98,65.4],LEAD=[440,0,523,0,659,523,0,587,440,0,523,0,784,659,587,523];
setInterval(()=>{if(MU||document.hidden)return;try{AC=AC||new AudioContext();if(AC.state=='suspended')AC.resume();const t=AC.currentTime,pn=(f,ty,v,d)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d)};if(mi%2==0)pn(BASS[(mi>>1)%8],'triangle',.05,.3);const l=LEAD[mi%16];if(l&&cur!='play')pn(l,'square',.012,.18);else if(l&&mi%4==0)pn(l,'square',.006,.12);mi++}catch(e){}},230);
if(cur=='home'||cur=='login')go(cur);
})();
