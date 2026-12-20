/* GODLY HOOPERS: roles panel (uses the server functions gh_resume / gh_accounts_list / gh_set_role / gh_roles_list / gh_create_custom_role / gh_delete_custom_role / gh_audit_list). All permission checks happen on the server. */
(function(){try{
const TK='ghtk',VP=['mute_users','kick_users','ban_users','delete_content','view_logs','announce','edit_players','edit_story','manage_economy','manage_roles','manage_custom_roles'];
let ME=null;
const tok=()=>{try{return localStorage.getItem(TK)||''}catch(e){return ''}};
const rpc=async(fn,a)=>{const r=await fetch(SB.u+'/rest/v1/rpc/'+fn,{method:'POST',headers:sbh(),body:JSON.stringify(a)});if(!r.ok)throw new Error('rpc '+r.status);return r.json()};
const q=s=>document.querySelector(s);
const el=(t,p,k)=>{const e=document.createElement(t);if(p)Object.assign(e,p);(k||[]).forEach(c=>e.appendChild(typeof c=='string'?document.createTextNode(c):c));return e};
const up=s=>String(s==null?'':s).toUpperCase();
async function sync(){const t=tok();let r=null;if(t){try{r=await rpc('gh_resume',{p_token:t})}catch(e){return}}
 const was=ME&&ME.rank>=10,me=r&&r.username?r:null;ME=me;if(cur=='home'&&was!==!!(me&&me.rank>=10))go('home')}
function section(box,title,note){box.appendChild(el('h3',{textContent:title}));if(note)box.appendChild(el('p',{textContent:note,style:'font-size:7px'}))}
async function accounts(box,say,me){section(box,'ACCOUNTS','SEARCH A USERNAME. YOU CAN ONLY CHANGE PEOPLE BELOW YOUR RANK, TO ROLES BELOW YOUR RANK.');
 const inp=el('input',{placeholder:'USERNAME',maxLength:14}),list=el('div',{className:'sc'});
 const load=async()=>{list.textContent='...';let r;try{r=await rpc('gh_accounts_list',{p_token:tok(),p_q:inp.value})}catch(e){list.textContent='NETWORK ERROR';return}
  if(r.error){list.textContent=r.error;return}list.textContent='';const tb=el('table',{className:'tb'});
  tb.appendChild(el('tr',0,[el('th',{textContent:'USER'}),el('th',{textContent:'ROLE'}),el('th')]));
  r.list.forEach(u=>{const tr=el('tr'),c3=el('td');
   if(u.canManage&&r.roles.length){const sel=el('select');r.roles.forEach(o=>sel.appendChild(el('option',{value:o.id,textContent:up(o.name)})));sel.value=u.role in Object.fromEntries(r.roles.map(o=>[o.id,1]))?u.role:r.roles[r.roles.length-1].id;
    c3.appendChild(sel);c3.appendChild(el('button',{textContent:'SET',onclick:async()=>{try{const x=await rpc('gh_set_role',{p_token:tok(),p_target:u.username,p_role:sel.value});say(x.error||(up(u.username)+' IS NOW '+up(x.rname)));if(!x.error)load()}catch(e){say('NETWORK ERROR')}}}))}
   tr.appendChild(el('td',{textContent:u.username}));tr.appendChild(el('td',{textContent:up(u.rname)}));tr.appendChild(c3);tb.appendChild(tr)});
  if(!r.list.length)tb.appendChild(el('tr',0,[el('td',{textContent:'NO MATCHES',colSpan:3})]));list.appendChild(tb)};
 box.appendChild(inp);box.appendChild(el('button',{textContent:'SEARCH',onclick:load}));box.appendChild(list);load()}
async function custom(box,say,me){section(box,'CUSTOM ROLES','NEW ROLE RANK MUST BE BELOW YOURS. YOU CAN ONLY GIVE PERMISSIONS YOU HAVE.');
 const nm=el('input',{placeholder:'ROLE NAME',maxLength:20}),rk=el('input',{type:'number',placeholder:'RANK 1-'+(me.rank-1),min:1,max:me.rank-1,style:'width:110px'}),pw=el('div'),chk=[];
 VP.filter(p=>me.perms.includes(p)).forEach(p=>{const c=el('input',{type:'checkbox',value:p,style:'margin:2px'});chk.push(c);pw.appendChild(el('label',{style:'justify-content:flex-start;font-size:7px'},[c,p.replace(/_/g,' ').toUpperCase()]))});
 const list=el('div',{className:'sc'});
 const load=async()=>{list.textContent='...';let r;try{r=await rpc('gh_roles_list',{p_token:tok()})}catch(e){list.textContent='NETWORK ERROR';return}
  if(r.error){list.textContent=r.error;return}list.textContent='';const tb=el('table',{className:'tb'});
  tb.appendChild(el('tr',0,[el('th',{textContent:'ROLE'}),el('th',{textContent:'RANK'}),el('th',{textContent:'PERMS'}),el('th')]));
  r.roles.forEach(o=>{const c4=el('td');if(o.custom&&o.rank<me.rank)c4.appendChild(el('button',{textContent:'DELETE',onclick:async()=>{if(!confirm('Delete role '+o.name+'? Members become PLAYER.'))return;try{const x=await rpc('gh_delete_custom_role',{p_token:tok(),p_role:o.id});say(x.error||('ROLE DELETED, '+x.reset+' RESET TO PLAYER'));if(!x.error)load()}catch(e){say('NETWORK ERROR')}}}));
   tb.appendChild(el('tr',0,[el('td',{textContent:up(o.name)+(o.custom?' *':'')}),el('td',{textContent:String(o.rank)}),el('td',{textContent:String((o.perms||[]).length)}),c4]))});
  list.appendChild(tb)};
 box.appendChild(nm);box.appendChild(rk);box.appendChild(pw);
 box.appendChild(el('button',{textContent:'CREATE ROLE',onclick:async()=>{try{const x=await rpc('gh_create_custom_role',{p_token:tok(),p_name:nm.value,p_rank:parseInt(rk.value,10),p_perms:chk.filter(c=>c.checked).map(c=>c.value)});say(x.error||('ROLE '+up(x.role.name)+' CREATED'));if(!x.error){nm.value='';rk.value='';chk.forEach(c=>c.checked=false);load()}}catch(e){say('NETWORK ERROR')}}}));
 box.appendChild(list);load()}
async function audit(box){section(box,'AUDIT LOG','LAST 30 STAFF ACTIONS.');const list=el('div',{className:'sc'});box.appendChild(list);
 try{const r=await rpc('gh_audit_list',{p_token:tok(),p_limit:30});if(r.error){list.textContent=r.error;return}
  const tb=el('table',{className:'tb'});r.list.forEach(a=>{const d=new Date(a.at),dt=isNaN(d)?'':d.toLocaleString();tb.appendChild(el('tr',0,[el('td',{textContent:dt}),el('td',{textContent:a.actor+' '+up(a.action)+(a.target?' > '+a.target:'')+' '+JSON.stringify(a.detail||{}).slice(0,80)})]))});
  if(!r.list.length)tb.appendChild(el('tr',0,[el('td',{textContent:'NOTHING YET'})]));list.appendChild(tb)}catch(e){list.textContent='NETWORK ERROR'}}
async function render(){const box=q('#rlb');if(!box)return;box.textContent='LOADING...';let me;
 try{me=await rpc('gh_resume',{p_token:tok()})}catch(e){box.textContent='NETWORK ERROR';return}
 if(!me||me.error){box.textContent='SESSION EXPIRED, LOG OUT AND IN AGAIN';return}
 ME=me;box.textContent='';box.appendChild(el('p',{textContent:up(me.username)+' \u00B7 '+up(me.rname)+' (RANK '+me.rank+')'}));
 const msg=el('p',{style:'min-height:14px'}),say=s=>{msg.textContent=s};box.appendChild(msg);const has=p=>me.perms.includes(p);
 if(has('manage_roles'))await accounts(box,say,me);if(has('manage_custom_roles'))await custom(box,say,me);if(has('view_logs'))await audit(box);
 if(!has('manage_roles')&&!has('manage_custom_roles')&&!has('view_logs'))box.appendChild(el('p',{textContent:'YOUR ROLE HAS NO MANAGEMENT TOOLS.'}))}
T.roles=()=>'<h2>ROLES</h2><div id=rlb></div><button onclick="go(\'home\')">BACK</button>';
const _hm=T.home;T.home=()=>{let h=_hm();try{if(ME&&ME.rank>=10){const a='<button class=big onclick="go(\'lb\')">LEADERBOARDS</button>',b='<button class=big onclick="RL.open()">ROLES / AUDIT</button>';h=h.includes(a)?h.replace(a,b+a):h+b}}catch(e){}return h};
const _au=auth;auth=async function(su){await _au(su);sync()};
const _lo=lo;lo=function(){ME=null;_lo()};
window.RL={open(){go('roles');render()}};
setTimeout(sync,1500);
}catch(e){console.warn('roles.js failed',e)}})();
