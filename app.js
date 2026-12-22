// DoorGo 新版渲染：攻略库 / 脚本付费墙 / 动效
(function(){
"use strict";
var $=function(s){return document.querySelector(s)};
function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function toast(msg){var t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2600)}
$('#menuToggle').addEventListener('click',function(){$('#navLinks').classList.toggle('open')});
document.querySelectorAll('#navLinks a').forEach(function(a){a.addEventListener('click',function(){$('#navLinks').classList.remove('open')})});

/* ---- 攻略库 ---- */
var CAT={account:'港澳开户',card:'香港信用卡',refund:'付费服务'};
var curCat='all',query='';
function renderCatNav(){
 var items=[['all','全部'],['account','港澳开户'],['card','香港信用卡'],['paid','付费']];
 $('#catNav').innerHTML=items.map(function(i){return '<button class="chip'+(i[0]===curCat?' active':'')+'" data-cat="'+i[0]+'">'+i[1]+'</button>'}).join('')
  +'<input class="search" id="searchInput" placeholder="搜银行、卡种、材料…" value="'+esc(query)+'">';
 document.querySelectorAll('#catNav .chip').forEach(function(b){b.addEventListener('click',function(){curCat=b.dataset.cat;renderGuides()})});
 var si=$('#searchInput');si.addEventListener('input',function(){query=si.value.trim();renderGrid();si.focus()});
}
function guideCard(g,i){
 return '<a class="card reveal" style="transition-delay:'+(i%6*60)+'ms" href="guide/'+encodeURIComponent(g.id)+'">'
 +'<div class="cat">'+esc(CAT[g.cat]||'攻略')+(g.paid?' <span class="badge">'+esc(g.price||'付费')+'</span>':'')+(g.hot?' <span class="badge lock">热门</span>':'')+'</div>'
 +'<h3>'+esc(g.title)+'</h3><p>'+esc(g.desc)+'</p>'
 +'<div class="meta"><span>'+(g.updated?'更新 <span class="num">'+esc(g.updated)+'</span>':'')+'</span><span>阅读全文</span></div></a>';
}
function renderGrid(){
 var list=(window.GUIDES||[]).filter(function(g){
  if(curCat==='paid'&&!g.paid)return false;
  if(curCat!=='all'&&curCat!=='paid'&&g.cat!==curCat)return false;
  if(!query)return true;
  var hay=(g.title+' '+g.desc+' '+(g.tags||[]).join(' ')+' '+JSON.stringify(g.content||[])).toLowerCase();
  return hay.indexOf(query.toLowerCase())!==-1;
 });
 $('#guideGrid').innerHTML=list.length?list.map(guideCard).join(''):'<p style="color:var(--muted)">没有找到相关攻略，换个关键词试试。</p>';
 observeReveals();
}
function renderGuides(){renderCatNav();renderGrid()}

/* ---- 脚本付费墙 ---- */
var curScriptCat='all',unlocked=null;
try{unlocked=JSON.parse(sessionStorage.getItem('doorgo-scripts')||'null')}catch(e){}
function renderScriptNav(){
 $('#scriptNav').innerHTML=Object.keys(SCRIPT_CATS).map(function(k){
  return '<button class="chip'+(k===curScriptCat?' active':'')+'" data-cat="'+k+'">'+SCRIPT_CATS[k]+'</button>'}).join('');
 document.querySelectorAll('#scriptNav .chip').forEach(function(b){b.addEventListener('click',function(){curScriptCat=b.dataset.cat;renderScripts()})});
}
function scriptCard(s,i){
 var u=unlocked&&unlocked[s.id];
 var actions=u
  ?'<div class="script-actions"><a class="btn" target="_top" href="'+esc(u.importUrl)+'" data-copy="'+esc(u.refLine)+'">一键导入圈X</a>'
   +'<button class="btn ghost" data-copybtn="'+esc(u.refLine)+'">复制引用行</button></div>'
  :'<div class="script-actions"><button class="btn ghost" data-locked="1">付费解锁导入链接</button></div>';
 return '<article class="card reveal" style="transition-delay:'+(i%6*60)+'ms">'
 +'<div class="cat">'+esc(SCRIPT_CATS[s.cat])+' · '+esc(s.type)+(u?'':' <span class="badge lock">付费</span>')+'</div>'
 +'<h3>'+esc(s.name)+'</h3><p>'+esc(s.desc)+'</p>'
 +'<div class="meta"><span class="num">'+esc(s.file)+'</span><span>更新 <span class="num">'+esc(s.updated)+'</span></span></div>'
 +actions+'</article>';
}
function renderScripts(){
 renderScriptNav();
 var list=SCRIPTS.filter(function(s){return curScriptCat==='all'||s.cat===curScriptCat});
 $('#scriptGrid').innerHTML=list.map(scriptCard).join('');
 document.querySelectorAll('[data-locked]').forEach(function(b){b.addEventListener('click',function(){
  toast('定价确认中：付款后用订单号在下方解锁');document.querySelector('.unlock').scrollIntoView({behavior:'smooth',block:'center'})})});
 document.querySelectorAll('[data-copybtn]').forEach(function(b){b.addEventListener('click',function(){
  navigator.clipboard.writeText(b.dataset.copybtn).then(function(){toast('引用行已复制，去圈X粘贴导入')})})});
 document.querySelectorAll('a[data-copy]').forEach(function(a){a.addEventListener('click',function(){
  navigator.clipboard.writeText(a.dataset.copy).catch(function(){});toast('正在跳转圈X，引用行已复制兜底')})});
 observeReveals();
}
$('#unlockForm').addEventListener('submit',function(e){
 e.preventDefault();
 var sid=$('#sessionInput').value.trim();
 if(!/^cs_(test|live)_/.test(sid)){toast('订单号格式不对，应以 cs_live_ 开头');return}
 fetch('api/scripts?session_id='+encodeURIComponent(sid)).then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})})
 .then(function(x){
  if(!x.ok){toast(x.j.error||'核验未通过');return}
  unlocked=x.j.scripts;sessionStorage.setItem('doorgo-scripts',JSON.stringify(unlocked));
  renderScripts();toast('解锁成功，导入链接已发放');
 }).catch(function(){toast('核验服务暂时不可用，稍后再试')});
});

/* ---- 滚动动效 ---- */
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
 es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08}):null;
function observeReveals(){
 document.querySelectorAll('.reveal:not(.in)').forEach(function(el){
  if(io)io.observe(el);else el.classList.add('in')});
}
renderGuides();renderScripts();observeReveals();
})();
