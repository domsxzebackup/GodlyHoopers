/* GODLY HOOPERS: server accounts + roles, live announcements, room codes + spectating */
(function(){try{
const q$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),TK='ghtk';
let SES={token:'',role:'player',user:''},sbc=null,RM=null;
const ME={id:Math.random().toString(36).slice(2,10)};
const isStaff=()=>!!SES.token&&(SES.role=='admin'||SES.role=='owner');
const rpc=async(fn,args)=>{const r=await fetch(SB.u+'/rest/v1/rpc/'+fn,{method:'POST',headers:sbh(),body:JSON.stringify(args)});if(!r.ok)throw new Error('rpc '+r.status);return r.json()};
const rep=(w,e)=>{try{rpc('gh_log_error',{p_where:w,p_msg:String(e&&e.stack||e&&e.message||e).slice(0,1000)}).catch(()=>{})}catch(_){}};
addEventListener('error',e=>e.filename&&rep('uncaught',(e.message||'')+' @'+String(e.filename||'').split('/').pop()+':'+e.lineno+':'+e.colno));
addEventListener('unhandledrejection',e=>rep('promise',e.reason));
/* ---- repair + reconcile DB.ev: extras.js keeps an ARRAY of events there, story.js an OBJECT of timers ---- */
try{(function(){const SEV=['dc','dx','lg','tb','gh'];let arr=[],sev={};const raw=DB.ev;
 if(Array.isArray(raw))arr=raw;else if(raw&&typeof raw=='object')sev=Object.assign({},raw);
 if(DB.sev&&typeof DB.sev=='object'&&!(raw&&!Array.isArray(raw)&&typeof raw=='object'))sev=Object.assign({},DB.sev);
 const clean=o=>{const r={};SEV.forEach(k=>{if(o&&typeof o[k]=='number')r[k]=o[k]});return r};sev=clean(sev);
 const snap=()=>SEV.forEach(k=>{if(typeof arr[k]=='number')sev[k]=arr[k]});
 delete DB.ev;delete DB.sev;
 Object.defineProperty(DB,'ev',{configurable:true,enumerable:true,get(){SEV.forEach(k=>{if(arr[k]===undefined&&sev[k]!==undefined)arr[k]=sev[k]});return arr},set(v){snap();if(Array.isArray(v)){arr=v}else{arr=[];sev=clean(v)}}});
 Object.defineProperty(DB,'toJSON',{configurable:true,enumerable:false,value:function(){snap();const o={};Object.keys(this).forEach(k=>o[k]=this[k]);o.ev=Array.from(arr);o.sev=Object.assign({},sev);return o}});
 if(!Array.isArray(raw)&&raw!==undefined)try{sv()}catch(e){}
})()}catch(e){rep('ev-repair',e)}
function client(cb){if(sbc)return cb(sbc);const mk=()=>{try{sbc=window.supabase.createClient(SB.u,SB.k,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false},realtime:{params:{eventsPerSecond:30}}});cb(sbc)}catch(e){console.warn('realtime unavailable',e)}};
 if(window.supabase&&window.supabase.createClient)return mk();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';s.onload=mk;document.head.appendChild(s)}

/* ---------- styles ---------- */
const st=document.createElement('style');st.textContent='#anb{position:fixed;top:calc(52px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:60;display:flex;flex-direction:column;gap:6px;align-items:center;pointer-events:none;width:max-content;max-width:92vw}#anb div{background:#111;color:#fff;border:3px solid #ffb703;padding:6px 10px;font-size:8px;line-height:1.6;animation:pop .35s both;max-width:92vw;word-break:break-word;text-align:center}#anb b{color:#ffb703}';document.head.appendChild(st);

/* ---------- live announcements (everyone, any screen, even mid-match) ---------- */
let box=null;
function showAnn(a){if(!box){box=document.createElement('div');box.id='anb';document.body.appendChild(box)}
 const d=document.createElement('div'),b=document.createElement('b');b.textContent='\u{1F4E3} '+String(a.author||'').toUpperCase()+': ';d.appendChild(b);d.appendChild(document.createTextNode(String(a.body||'')));box.appendChild(d);
 try{bp(660,.08);setTimeout(()=>bp(990,.1),90)}catch(e){}
 setTimeout(()=>d.remove(),8000);while(box.children.length>3)box.firstChild.remove()}
client(c=>{c.channel('gh-ann').on('postgres_changes',{event:'INSERT',schema:'public',table:'gh_announcements'},p=>showAnn(p.new)).subscribe();resume()});

/* ---------- accounts: the server is the source of truth for identity + role ---------- */
async function resume(){const t=localStorage.getItem(TK);if(!t||!US)return;try{const r=await rpc('gh_resume',{p_token:t});if(r&&r.username&&r.username==US){SES={token:t,role:r.role,user:r.username};if(cur=='home')go('home')}else if(r&&r.error)localStorage.removeItem(TK)}catch(e){}}
const _auth=auth;
auth=async function(su){let ms=null;try{
 const n=(q$('#un').value||'').trim().toLowerCase(),pw=q$('#pw').value;ms=q$('#ms');
 if(!/^[a-z0-9_]{3,14}$/.test(n)){ms.textContent='USERNAME: 3-14 LETTERS OR NUMBERS';return}
 if(pw.length<4){ms.textContent='PASSWORD: 4+ CHARACTERS';return}
 ms.textContent='CONNECTING...';let r=null;
 try{r=await rpc(su?'gh_signup':'gh_login',{p_user:n,p_pass:pw})}catch(e){rep('rpc',e)}
 if(!r){if(n=='domsxze'){ms.textContent='SERVER OFFLINE: TRY AGAIN';return}return _auth(su)}
 if(r.error=='NOACCOUNT'){const a=DB.u[n];if(a&&a.p==hs(n+':'+pw)){try{r=await rpc('gh_signup',{p_user:n,p_pass:pw})}catch(e){return _auth(su)}}else{ms.textContent='WRONG USERNAME OR PASSWORD';return}}
 if(r.error){ms.textContent=r.error;return}
 SES={token:r.token,role:r.role,user:n};try{localStorage.setItem(TK,r.token)}catch(e){}
 /* server accepted: sync the local record, then let the ORIGINAL login code do the rest */
 const own=n=='domsxze';
 if(!DB.u[n])DB.u[n]={p:'',d:nd()};
 if(!own)DB.u[n].p=hs(n+':'+pw);
 const pe=q$('#pw'),keep=pe.value;if(own)pe.value=atob(OWK);
 try{await _auth(0)}finally{if(own)pe.value=keep}
 if(US!==n){ms=q$('#ms')||ms;ms.textContent='LOGIN ERROR: TRY AGAIN';rep('auth-tail','US not set after login')}
}catch(e){rep('auth',e);try{(q$('#ms')||ms).textContent='LOGIN ERROR: TRY AGAIN'}catch(_){}}};
const _lo=lo;lo=function(){if(SES.token)rpc('gh_logout',{p_token:SES.token}).catch(()=>{});SES={token:'',role:'player',user:''};localStorage.removeItem(TK);if(RM)leave(true);_lo()};

/* ---------- staff screen: announce, make admins, change password ---------- */
window.STAFF={
 async post(){const i=q$('#gan'),m=q$('#gms'),v=i.value.trim();if(!v)return;m.textContent='SENDING...';try{const r=await rpc('gh_announce',{p_token:SES.token,p_body:v});m.textContent=r.error||'SENT TO EVERYONE';if(!r.error)i.value=''}catch(e){m.textContent='NETWORK ERROR'}},
 async find(){const m=q$('#gam'),L=q$('#gl');m.textContent='...';try{const r=await rpc('gh_accounts_list',{p_token:SES.token,p_q:q$('#gsq').value});if(r.error){m.textContent=r.error;return}m.textContent='';
  L.innerHTML='<table class=tb><tr><th>USER<th>ROLE<th></tr>'+(r.list.length?r.list.map(u=>`<tr><td>${esc(u.username)}<td>${esc(u.role.toUpperCase())}<td>${u.role=='owner'?'':u.role=='admin'?`<button onclick="STAFF.role('${esc(u.username)}','player')">REMOVE ADMIN</button>`:`<button onclick="STAFF.role('${esc(u.username)}','admin')">MAKE ADMIN</button>`}</tr>`).join(''):'<tr><td colspan=3>NO MATCHES</tr>')+'</table>'}catch(e){m.textContent='NETWORK ERROR'}},
 async role(u,r){const m=q$('#gam');try{const x=await rpc('gh_set_role',{p_token:SES.token,p_target:u,p_role:r});m.textContent=x.error||(u.toUpperCase()+' IS NOW '+r.toUpperCase());if(!x.error)this.find()}catch(e){m.textContent='NETWORK ERROR'}},
 async pw(){const m=q$('#gpm'),o=q$('#gpo').value,n=q$('#gpn').value;try{const x=await rpc('gh_change_password',{p_token:SES.token,p_old:o,p_new:n});m.textContent=x.error||'PASSWORD CHANGED';if(!x.error){q$('#gpo').value=q$('#gpn').value=''}}catch(e){m.textContent='NETWORK ERROR'}}};
T.staff=()=>{if(!isStaff())return '<h2>STAFF ONLY</h2><p style="font-size:8px">LOG IN WITH AN ADMIN OR OWNER ACCOUNT.</p><button onclick="go(\'home\')">BACK</button>';
 const own=SES.role=='owner';
 return `<h2>\u{1F4E3} ANNOUNCE</h2><p style="font-size:7px">SENDS A SMALL MESSAGE TO EVERYONE ON THE SITE RIGHT NOW,<br>EVEN DURING A MATCH. (${esc(SES.user.toUpperCase())} \u00B7 ${SES.role.toUpperCase()})</p><input id=gan maxlength=140 placeholder="MESSAGE (140 MAX)" style="width:min(100%,460px)" onkeydown="if(event.key=='Enter')STAFF.post()"><br><button class=big onclick="STAFF.post()">SEND TO EVERYONE</button><p id=gms></p>`+
 (own?'<h3>ADMINS</h3><p style="font-size:7px">SEARCH A USERNAME, THEN MAKE THEM ADMIN OR REMOVE IT. (EMPTY SEARCH = FIRST 40 ACCOUNTS)</p><input id=gsq placeholder="USERNAME" maxlength=14><button onclick="STAFF.find()">SEARCH</button><p id=gam></p><div class=sc id=gl></div>':'')+
 '<h3>CHANGE PASSWORD</h3><input id=gpo type=password placeholder="CURRENT" maxlength=60><input id=gpn type=password placeholder="NEW" maxlength=60><button onclick="STAFF.pw()">CHANGE</button><p id=gpm></p><button onclick="go(\'home\')">BACK</button>'};
const _hm=T.home;T.home=()=>{let h=_hm();try{if(isStaff()){const b=`<button class=big onclick="go('staff')">\u{1F4E3} ANNOUNCE${SES.role=='owner'?' / ADMINS':''}</button>`,a='<button class=big onclick="go(\'lb\')">LEADERBOARDS</button>';h=h.includes(a)?h.replace(a,b+a):h+b}}catch(e){rep('home',e)}return h};
const _ow=T.own;T.own=()=>{let h=_ow();h=h.replace(/<input id=an[^>]*>\s*<button data-a=ei data-v=ann>[^<]*<\/button>/,'');if(isStaff()&&ADM)h=h.replace(/<button onclick="go\(S\?'home':'login'\)">EXIT<\/button>/,`<button onclick="go('staff')">\u{1F4E3} ANNOUNCE / ADMINS</button>$&`);return h};

/* ---------- build validation for anything that crosses the network ---------- */
const colR=/^#[0-9a-f]{6}$/i,CL=(v,d)=>colR.test(v)?v:d,IN=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
const pair=(v,n)=>Array.isArray(v)&&v.length==2&&colR.test(v[0])&&IN(v[1],0,n-1)?[v[0],v[1]]:null;
function clean(b){b=b||{};const o=nb(String(b.n||'HOOPER').toUpperCase().replace(/[^A-Z0-9 ]/g,'').slice(0,10)||'HOOPER');
 K.forEach(([k])=>{const v=Math.round(b.st&&b.st[k]);o.st[k]=IN(v,40,99)?v:60});
 const sp=K.reduce((a,[k])=>a+o.st[k]-40,0);if(sp>360){const f=360/sp;K.forEach(([k])=>o.st[k]=40+Math.floor((o.st[k]-40)*f))}
 o.sk=CL(b.sk,'#e0ac69');o.j=CL(b.j,'#f4f4f4');o.ac=b.ac=='hb'||b.ac=='cr'?b.ac:'';o.god=0;
 if(IN(b.jp,0,7))o.jp=b.jp;if(colR.test(b.jt))o.jt=b.jt;if(IN(b.hat,0,13)){o.hat=b.hat;o.hc=CL(b.hc,'#ffd60a')}
 let p;if(p=pair(b.au,5))o.au=p;if(p=pair(b.bk,8))o.bk=p;if(p=pair(b.tl,6))o.tl=p;if(p=pair(b.fx,10))o.fx=p;
 if(colR.test(b.shc))o.shc=b.shc;if(colR.test(b.sg))o.sg=b.sg;if(colR.test(b.hcol))o.hcol=b.hcol;if(IN(b.hst,0,4))o.hst=b.hst;if(IN(b.num,0,9))o.num=b.num;
 if(typeof b.ti=='string'&&/^[A-Z0-9 ]{1,24}$/.test(b.ti))o.ti=b.ti;
 try{window.GH2&&window.GH2.clean(b,o)}catch(e){}return o}

/* ---------- rooms ---------- */
const AL2='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',mkCode=()=>{let s='';for(let i=0;i<5;i++)s+=AL2[F(R()*32)];return s};
const bcast=(event,payload)=>{try{RM&&RM.ch.send({type:'broadcast',event,payload})}catch(e){}};
const plist=()=>{const o=[];if(!RM)return o;const s=RM.ch.presenceState();Object.values(s).forEach(a=>a.forEach(m=>o.push(m)));return o};
function leave(silent){const r=RM;RM=null;if(r){try{r.ch.untrack()}catch(e){}try{sbc.removeChannel(r.ch)}catch(e){}}if(M&&M.nw){M.nw=null;M.live=0}if(!silent&&['room','runway','nres','play'].includes(cur))go('home')}
function open(cd,host){if(!US){toast('LOG IN FIRST');return}
 client(c=>{if(RM)leave(true);
  const ch=c.channel('gh-room-'+cd,{config:{broadcast:{self:false,ack:false},presence:{key:ME.id}}});
  RM={code:cd,ch,role:host?'host':'spec',hostId:host?ME.id:null,guestId:null,pr:{},inMatch:false,mid:'',cfg:null,last:null,seen:false,ri:{l:0,r:0,g:0,s:0},lastIn:0,res:null,launched:''};
  ch.on('presence',{event:'sync'},onSync);
  ch.on('broadcast',{event:'roster'},({payload})=>onRoster(payload));
  ch.on('broadcast',{event:'start'},({payload})=>onStart(payload,false));
  ch.on('broadcast',{event:'late'},({payload})=>onStart(payload,true));
  ch.on('broadcast',{event:'snap'},({payload})=>onSnap(payload));
  ch.on('broadcast',{event:'in'},({payload})=>onIn(payload));
  ch.on('broadcast',{event:'act'},({payload})=>onAct(payload));
  ch.on('broadcast',{event:'end'},({payload})=>finish(payload.w,payload.sc,payload.reason));
  ch.on('broadcast',{event:'lobby'},onLobby);
  ch.subscribe(s=>{if(s=='SUBSCRIBED'){if(!RM||RM.code!=cd)return;ch.track({id:ME.id,name:US.toUpperCase().slice(0,10),host:host?1:0,t:Date.now(),b:clean(S.b[S.sel])});go('room');
    setTimeout(()=>{if(RM&&RM.code==cd&&RM.role!='host'&&!RM.seen){toast('ROOM NOT FOUND');leave()}},3500)}
   else if(s=='CHANNEL_ERROR'||s=='TIMED_OUT'){toast('ONLINE ROOMS UNAVAILABLE');leave()}})})}
function refresh(){if(cur=='room'||cur=='nres')go(cur)}
function onSync(){if(!RM)return;const L=plist();RM.pr={};L.forEach(m=>RM.pr[m.id]=m);const host=L.find(m=>m.host==1);
 if(host){RM.hostId=host.id;RM.seen=true}else if(RM.seen&&RM.role!='host'){toast('HOST LEFT THE ROOM');return leave()}
 if(RM.role=='host'){if(L.some(m=>m.host==1&&m.id!=ME.id)){toast('CODE IN USE, TRY AGAIN');return leave()}
  const js=L.filter(m=>!m.host).sort((a,b)=>a.t-b.t);let g=RM.guestId&&RM.pr[RM.guestId]?RM.guestId:null;
  if(RM.inMatch&&RM.guestId&&!g)endMatch('OPPONENT LEFT');
  if(!g&&!RM.inMatch&&js.length)g=js[0].id;RM.guestId=g;bcast('roster',{g});if(RM.inMatch&&RM.cfg)bcast('late',RM.cfg)}
 refresh()}
function onRoster(p){if(!RM||RM.role=='host')return;RM.guestId=p.g;RM.role=p.g==ME.id?'guest':'spec';refresh()}
T.room=()=>{if(!RM)return '<h2>NO ROOM</h2><button onclick="go(\'home\')">BACK</button>';const L=Object.values(RM.pr||{}),host=L.find(m=>m.host==1),guest=RM.guestId&&RM.pr[RM.guestId],specs=L.filter(m=>!m.host&&m.id!=RM.guestId);
 const me=RM.role=='host'?'HOST':RM.role=='guest'?'PLAYER 2':'SPECTATOR';
 return `<h2>ONLINE ROOM</h2><p style="font-size:8px">SHARE THIS CODE</p><h1 style="font-size:44px;letter-spacing:6px">${esc(RM.code)}</h1><p>YOU: <b class=me>${me}</b></p><div class=row><div class=cd><b>HOST</b><br>${host?esc(host.name):'...'}</div><h3>VS</h3><div class=cd><b>PLAYER 2</b><br>${guest?esc(guest.name):'WAITING...'}</div></div><p style="font-size:8px">\u{1F440} SPECTATORS: ${specs.length}${specs.length?' \u00B7 '+specs.slice(0,6).map(m=>esc(m.name)).join(', '):''}</p>`+
 (RM.role=='host'?`<button class=big ${guest?'':'disabled'} onclick="ROOM.start()">START MATCH</button>`:'<p style="font-size:8px">WAITING FOR THE HOST TO START...</p>')+'<button onclick="ROOM.leave()">LEAVE ROOM</button><p style="font-size:7px">THE FIRST PERSON TO JOIN PLAYS. EVERYONE ELSE WATCHES LIVE.</p>'};
T.runway=()=>'<canvas id=rwc width=800 height=450 style="display:block;width:min(100%,calc((100vh - 30px)*1.78));margin:0 auto;border:3px solid var(--fg);background:#000;image-rendering:pixelated"></canvas>';
T.nres=()=>{const r=RM&&RM.res;if(!r)return '<h2>...</h2><button onclick="ROOM.leave()">LEAVE</button>';const c=RM.cfg||{},w=r.w==0?c.an:c.bn;
 return `<h2 class=pop>${esc(w||'?')} WINS!</h2><p>${esc(c.an||'')} ${r.sc[0]} - ${r.sc[1]} ${esc(c.bn||'')}</p>${r.reason?`<p style="font-size:8px">${esc(r.reason)}</p>`:''}`+(RM.role=='host'?'<button class=big onclick="ROOM.start()">REMATCH</button><button class=big onclick="ROOM.lobby()">BACK TO LOBBY</button>':'<p style="font-size:8px">WAITING FOR THE HOST...</p>')+'<button onclick="ROOM.leave()">LEAVE ROOM</button>'};
const _su=T.setup;T.setup=()=>{const h=_su();if(SU.m!='on')return h;const add='<div style="margin:6px 0"><button class=big onclick="ROOM.create()">\u{1F511} CREATE ROOM CODE</button><input id=rc placeholder="CODE" maxlength=5 style="width:110px;text-transform:uppercase" onkeydown="if(event.key==\'Enter\')ROOM.join()"><button onclick="ROOM.join()">JOIN / SPECTATE</button></div>',a='<button class=big onclick="st()">START</button>';return h.includes(a)?h.replace(a,add+a):h+add};
window.ROOM={create(){open(mkCode(),true)},join(){const v=(q$('#rc').value||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);if(v.length!=5){toast('ENTER THE 5 CHARACTER CODE');return}open(v,false)},leave(){leave()},
 start(){if(!RM||RM.role!='host'||RM.inMatch)return;const g=RM.guestId&&RM.pr[RM.guestId];if(!g)return;
  const cfg={mid:Date.now().toString(36)+ME.id.slice(0,3),mp:F(R()*700),a:clean(S.b[S.sel]),b:clean(g.b),an:US.toUpperCase().slice(0,8),bn:String(g.name||'P2').slice(0,8)};
  RM.cfg=cfg;RM.mid=cfg.mid;RM.inMatch=true;RM.res=null;RM.last=null;bcast('start',cfg);go('runway')},
 lobby(){if(!RM||RM.role!='host')return;bcast('lobby',{});onLobby()}};
function onStart(cfg,late){if(!RM||RM.role=='host'||RM.mid==cfg.mid)return;RM.mid=cfg.mid;RM.cfg=cfg;RM.inMatch=true;RM.res=null;RM.last=null;if(late)launch();else go('runway')}
function onLobby(){if(!RM)return;RM.inMatch=false;RM.res=null;if(M){M.live=0;M.nw=null}go('room')}
function finish(w,sc,reason){if(!RM||!RM.inMatch)return;RM.inMatch=false;RM.res={w,sc,reason:reason||''};if(M)M.done=1;setTimeout(()=>{if(RM&&cur=='play')go('nres')},1500)}
function endMatch(reason){const sc=M?M.s.slice():[0,0];bcast('end',{w:0,sc,reason});finish(0,sc,reason)}
const _go=go;go=function(n,a){try{if(RM&&!['room','runway','nres'].includes(n))leave(true)}catch(e){rep('leave',e)}_go(n,a);if(n=='runway')try{runway(n)}catch(e){rep('runway',e)}};

/* ---------- runway intro: players walk in, stats left, leaderboard right ---------- */
function runway(){const cv2=q$('#rwc');if(!cv2||!RM||!RM.cfg)return;const c=cv2.getContext('2d'),cfg=RM.cfg,mid=cfg.mid,t0=performance.now(),DUR=5800,pls=[{b:cfg.a,n:cfg.an},{b:cfg.b,n:cfg.bn}];
 const FNT=s=>s+'px "Press Start 2P",monospace',txt=(s,x,y,sz,col,al)=>{c.font=FNT(sz);c.textAlign=al||'left';c.fillStyle='#000';c.fillText(s,x+2,y+2);c.fillStyle=col||'#fff';c.fillText(s,x,y)};
 const panel=(x,y,w,h)=>{c.fillStyle='rgba(8,8,24,.82)';c.fillRect(x,y,w,h);c.strokeStyle='#ffb703';c.lineWidth=3;c.strokeRect(x,y,w,h)};
 function frame(now){if(cur!='runway'||!RM||RM.mid!=mid)return;const t=now-t0;
  const g=c.createLinearGradient(0,0,0,450);g.addColorStop(0,'#07071c');g.addColorStop(1,'#2a0f4a');c.fillStyle=g;c.fillRect(0,0,800,450);
  for(let i=0;i<7;i++){c.fillStyle='rgba(255,214,10,'+(.05+.04*Math.sin(t/300+i))+')';c.beginPath();c.moveTo(80+i*100,0);c.lineTo(20+i*110,300);c.lineTo(140+i*110,300);c.fill()}
  c.fillStyle='#14142a';c.beginPath();c.moveTo(250,250);c.lineTo(550,250);c.lineTo(800,450);c.lineTo(0,450);c.fill();
  for(let i=0;i<12;i++){const u=((i/12+t/2400)%1),y=250+u*u*200,ww=300+u*500;c.fillStyle='#ffb703';c.fillRect(400-ww/2-4,y,6,3+u*4);c.fillRect(400+ww/2-2,y,6,3+u*4)}
  const ph=t<2600?0:1,ent=i=>Math.min(1,Math.max(0,(t-i*2600)/2200));
  pls.forEach((p,i)=>{const u=ent(i),e=u*u*(3-2*u),x=i?840-e*(840-530):-40+e*(280+40),moving=u>0&&u<1,y=372-(i?0:0);
   if(t<i*2600)return;c.save();c.translate(x,y);c.scale(2.3,2.3);try{dP(c,0,0,i?-1:1,p.b,{r:moving?t*.02:0,t:t*.06})}catch(er){}c.restore();
   txt(p.n,x,y-182,10,'#ffd60a','center')});
  const P=pls[ph],nm=String(P.n||'').toLowerCase();
  panel(10,60,218,300);txt('PLAYER STATS',22,84,9,'#ffb703');txt(String(P.n),22,108,9);txt('OVR '+ovr(P.b),22,130,9,'#3ddc84');
  K.forEach(([k,l],j)=>{const y=158+j*32;txt(l,22,y,7,'#ddd');c.fillStyle='#fff2';c.fillRect(22,y+6,190,8);c.fillStyle='#3ddc84';c.fillRect(22,y+6,190*P.b.st[k]/99,8);txt(String(P.b.st[k]),212,y,7,'#fff','right')});
  panel(572,60,218,300);txt('LEADERBOARD',584,84,9,'#ffb703');
  let e=null;try{e=rk('w').find(z=>z.n==nm)}catch(er){}
  const rows=[['WINS',e?e.w:0],['STREAK',e?e.s:0],['ONLINE W',e?e.ow:0],['ONLINE STK',e?e.os:0]];
  rows.forEach(([l,v],j)=>{txt(l,584,116+j*26,7,'#ddd');txt(String(v),778,116+j*26,8,'#fff','right')});
  txt('RANKS',584,232,8,'#ffb703');
  CT.forEach(([k,l],j)=>{let ix=-1;try{ix=rk(k).findIndex(z=>z.n==nm)}catch(er){}txt(l,584,256+j*20,6,'#ddd');txt(ix>=0&&ix<100?'#'+(ix+1):'-',778,256+j*20,7,ix>=0&&ix<10?'#ffd60a':'#888','right')});
  txt('ONLINE MATCH',400,34,14,'#fff','center');txt(mapOf(cfg.mp).tag,400,440,7,'#9cf','center');
  if(t>4600){const s=1+Math.sin(t/40)*.08;c.save();c.translate(400,200);c.scale(s,s);txt('VS',0,0,44,'#ff3d81','center');c.restore()}
  if(t>=DUR){if(RM.launched!=mid){RM.launched=mid;launch()}return}
  requestAnimationFrame(frame)}
 requestAnimationFrame(frame)}

/* ---------- match: host simulates, guest sends inputs, everyone renders host snapshots ---------- */
function launch(){const c=RM.cfg,o={m:'cpu',a:c.a,b:c.b,w:0,an:c.an,bn:c.bn,mp:c.mp};play(o);const m=M;
 if(MP.id!=c.mp){MP=mapOf(c.mp);G=MP.g;BG=MP.bg}
 m.nw={role:RM.role,tgt:null,mq:-1,evId:0,inp:'',tin:0,ev:[],lm:0,ls:[0,0],mg:'',first:1};
 m.p[0].tg=tags(String(c.an).toLowerCase());m.p[1].tg=tags(String(c.bn).toLowerCase());
 if(RM.role=='guest'){m.p[0].ai=1;m.p[1].ai=0}else if(RM.role=='spec'){m.p[0].ai=1;m.p[1].ai=1}
 if(RM.last)onSnap(RM.last)}
const rd=(v,n)=>+(+v||0).toFixed(n),XK=['stm','ht','heat','spr2','ex'];
function pk(p){const e={};XK.forEach(k=>{const v=p[k];if(typeof v=='number'||typeof v=='boolean')e[k]=v});const ob={};['em','fs','fb'].forEach(k=>{if(p[k]&&typeof p[k]=='object')ob[k]=p[k]});
 return {x:rd(p.x,1),y:rd(p.y,1),vy:rd(p.vy,2),f:p.f,h:p.has?1:0,fk:p.fk?1:0,sh:p.sh?1:0,st:p.stun|0,g:p.g?1:0,mt:p.mvT|0,mk:p.mvK||'',r:rd(p.r,1),md:p.mvd?1:0,sq:p.sq|0,sw:p.sw|0,dk:p.dk|0,e,ob}}
function sendSnap(m,n){const b=m.ball;bcast('snap',{f:m.fr,sc:m.s,hs:m.hs,cd:m.cd,pa:m.pause,dn:m.done,nt:m.net,sk:rd(m.sk,1),fl:m.fl,mq:n.mq,mg:n.mg,mt:m.msgT,p:m.p.map(pk),b:{x:rd(b.x,1),y:rd(b.y,1),vx:rd(b.vx,2),vy:rd(b.vy,2),o:b.own?b.own.i:-1,sh:b.sh?{by:b.sh.by,god:b.sh.god?1:0}:0},ev:n.ev.filter(e=>m.fr-e.f<45)})}
function hTick(m,n){if(m.done)return;
 if(m.s[0]!==n.ls[0]||m.s[1]!==n.ls[1]){for(let i=0;i<2;i++)if(m.s[i]>n.ls[i])n.ev.push({id:++n.evId,f:m.fr,by:i,pts:m.s[i]-n.ls[i],dk:m.fl>0?1:0});n.ls=[m.s[0],m.s[1]]}
 if(m.msgT>n.lm){n.mq=(n.mq|0)+1;n.mg=m.msg}n.lm=m.msgT;
 if(Date.now()-RM.lastIn>1500)RM.ri={l:0,r:0,g:0,s:0};
 if(m.fr%4==0)sendSnap(m,n)}
function onSnap(s){if(!RM)return;RM.last=s;const m=M,n=m&&m.nw;if(!n||n.role=='host'||!m.live)return;n.tgt=s;
 m.s=s.sc.slice();m.hs=s.hs.slice();m.cd=s.cd;m.pause=s.pa;m.done=s.dn;m.sk=s.sk;m.fl=s.fl;m.net[0]=s.nt[0];m.net[1]=s.nt[1];
 if(s.mq!==n.mq){n.mq=s.mq;if(s.mg){m.msg=s.mg;m.msgT=s.mt}}
 s.p.forEach((q,i)=>{const p=m.p[i];p.f=q.f;p.has=q.h;p.fk=q.fk;p.sh=q.sh;p.stun=q.st;p.g=q.g;p.mvT=q.mt;p.mvK=q.mk;p.r=q.r;p.mvd=q.md;p.sq=q.sq;p.sw=q.sw;p.dk=q.dk;p.vy=q.vy;
  for(const k in q.e)p[k]=q.e[k];['em','fs','fb'].forEach(k=>p[k]=q.ob[k]?{...q.ob[k]}:null);if(n.first){p.x=q.x;p.y=q.y}});
 const b=m.ball,qb=s.b;b.vx=qb.vx;b.vy=qb.vy;b.own=qb.o>=0?m.p[qb.o]:null;b.sh=qb.sh?{by:qb.sh.by,god:qb.sh.god}:null;if(n.first){b.x=qb.x;b.y=qb.y;n.first=0}
 (s.ev||[]).forEach(e=>{if(e.id<=n.evId)return;n.evId=e.id;const hx=HX[e.by];try{confetti(hx,e.by)}catch(er){}m.fp.push({x:hx,y:HY-26,t:'+'+e.pts,l:60,r:0});m.net[e.by]=28;m.sk=e.dk?12:5;m.fl=e.dk?6:0;bp(700,.15);setTimeout(()=>bp(940,.15),120);ns(.35,.05)})}
function cTick(m,n){m.fr++;if(m.msgT>0)m.msgT--;if(m.sk>0)m.sk-=.6;if(m.fl>0)m.fl--;if(m.net[0]>0)m.net[0]--;if(m.net[1]>0)m.net[1]--;
 const s=n.tgt;if(s){m.p.forEach((p,i)=>{const q=s.p[i];p.x+=(q.x-p.x)*.45;p.y+=(q.y-p.y)*.55});const b=m.ball;b.x+=(s.b.x-b.x)*.6;b.y+=(s.b.y-b.y)*.6}
 if(n.role=='guest'&&RM){const v=[(ks.KeyA||ks.ArrowLeft)?1:0,(ks.KeyD||ks.ArrowRight)?1:0,ks.Space?1:0,(ks.ShiftLeft||ks.ShiftRight||ks.sprT)?1:0].join(''),now=performance.now();if(v!==n.inp||now-n.tin>500){n.inp=v;n.tin=now;bcast('in',{v})}}}
const _step=step;step=function(){const m=M,n=m&&m.nw;if(!n)return _step();if(n.role!='host')return cTick(m,n);_step();hTick(m,n)};
function onIn(p){if(!RM||RM.role!='host'||!p||typeof p.v!='string')return;const v=p.v;RM.ri={l:v[0]=='1',r:v[1]=='1',g:v[2]=='1',s:v[3]=='1'};RM.lastIn=Date.now()}
const _ai=ai;ai=function(p){const n=M&&M.nw;if(n&&n.role=='host'&&p.i==1&&RM){const m=M,r=RM.ri;p.g=0;if(p.stun>0||m.pause)return;p.g=r.g?1:0;p.sprH=r.s?1:0;mv(p,(r.r?1:0)-(r.l?1:0));return}return _ai(p)};
const act=a=>bcast('act',{a});
function onAct(p){if(!RM||RM.role!='host'||!M||!M.nw||!M.live||!p)return;if(p.a=='up')up(1);else if(p.a=='stl')stl(1);else if(p.a=='heat'){const q=M.p[1];if((q.ht||0)>=100&&!q.heat&&!M.pause&&!M.done&&M.cd<=0){q.heat=1;q.ht=0;M.msg='HEAT CHECK!';M.msgT=60;M.sk=4;bp(1200,.2)}}}
const _up=up;up=function(i){const n=M&&M.nw;if(n&&n.role!='host'){if(n.role=='guest')act('up');return}return _up(i)};
const _stl=stl;stl=function(i){const n=M&&M.nw;if(n&&n.role!='host'){if(n.role=='guest')act('stl');return}return _stl(i)};
const _fin=fin;fin=function(w){const n=M&&M.nw;if(!n)return _fin(w);if(n.role!='host'||M.done)return;M.done=1;M.pause=0;sendSnap(M,n);const sc=M.s.slice();bcast('end',{w,sc,reason:''});finish(w,sc,'')};
const _draw=draw;let derr=0;draw=function(){const n=M&&M.nw;if(!n||n.role=='host')return _draw();try{_draw()}catch(e){try{X.restore()}catch(_){}if(++derr==1)console.warn('spectator draw error',e)}};
addEventListener('keydown',e=>{if(!RM)return;
 if(e.code=='Escape'&&(cur=='runway'||(M&&M.live&&M.nw&&cur=='play'))){e.stopImmediatePropagation();e.preventDefault();if(RM.role=='host'&&cur=='play'&&RM.inMatch){bcast('lobby',{});onLobby()}else leave();return}
 if(RM.role=='guest'&&M&&M.live&&M.nw&&(e.code=='KeyE'||e.code=='Enter')){e.stopImmediatePropagation();act('heat')}},true);
cv.addEventListener('mousedown',e=>{if(e.button==0&&M&&M.live&&M.nw&&M.nw.role=='guest')act('up')});
window.GH_ONLINE=1;
}catch(e){console.warn('online.js failed',e)}})();
