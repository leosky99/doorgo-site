// DoorGo 渲染：视图路由 / 银行墙 / 精选与攻略库 / 脚本展示
(function(){
"use strict";
document.documentElement.classList.add('js');
var $=function(s){return document.querySelector(s)};
function esc(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function toast(msg){var t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2600)}
$('#menuToggle').addEventListener('click',function(){$('#navLinks').classList.toggle('open')});
document.querySelectorAll('#navLinks a').forEach(function(a){a.addEventListener('click',function(){$('#navLinks').classList.remove('open')})});

/* ---- 银行身份系统：品牌色 + 字标 + 卡面（只用颜色，不用银行 logo） ---- */
var BANKS=[
 {id:'hsbc',name:'汇丰香港',mark:'HSBC',color:'#db0011',guide:'account-hsbc',note:'One / Premier · 网点与卡生态最完整'},
 {id:'hangseng',name:'恒生银行',mark:'恒生',color:'#008a4b',guide:'account-hangsen',note:'App 线上开户 · 汇丰系'},
 {id:'boc',name:'中银香港',mark:'中银',color:'#a6192e',guide:'account-boc',note:'跨境人民币 · 内地中银联动'},
 {id:'za',name:'ZA Bank 众安',mark:'ZA',color:'#6c3ce9',guide:'account-za',note:'虚拟银行 · 线上开户'},
 {id:'sc',name:'渣打香港',mark:'渣打',color:'#0072aa',guide:'account-sc',note:'无 HKID 走分行'},
 {id:'citic',name:'信银国际',mark:'信银',color:'#c8102e',guide:'account-citic',note:'GBA 卡 · 内地身份友好'},
 {id:'ccb',name:'建行亚洲',mark:'建亚',color:'#005baa',guide:'account-ccb',note:'内地建行联动 · CNID 办卡实测'},
 {id:'welab',name:'汇立银行',mark:'WeLab',color:'#ff7a00',guide:'account-welab',note:'访港须推荐码 · 回赠 1%'},
 {id:'pao',name:'平安数字银行',mark:'PAO',color:'#f26522',guide:'account-paobank',note:'虚拟银行 · 线上开户'},
 {id:'ant',name:'蚂蚁银行',mark:'Ant',color:'#1677ff',guide:'account-antbank',note:'官网只列香港居民'},
 {id:'mox',name:'Mox Bank',mark:'Mox',color:'#111111',guide:'account-mox',note:'访港邀请制'}
];
var BANK_BY_GUIDE={};
BANKS.forEach(function(b){BANK_BY_GUIDE[b.guide]=b});
var GUIDE_BANK={'card-hsbc-pulse':'hsbc','card-hsbc-red':'hsbc','card-hsbc-2026':'hsbc',
 'card-citic-gba':'citic','card-ccb-nocnid':'ccb','card-cathay':'sc',
 'account-hangseng-2026':'hangseng','account-za-visitor-2026':'za'};
function bankOf(g){
 if(BANK_BY_GUIDE[g.id])return BANK_BY_GUIDE[g.id];
 var bid=GUIDE_BANK[g.id];
 return BANKS.filter(function(b){return b.id===bid})[0]||null;
}
/* 关键数字徽章：只写攻略标题/正文已有口径，不新编政策数字 */
var GUIDE_METRIC={
 'account-overview':['先读','全局框架'],'account-2026-rules':['2027','规则变化'],
 'card-hsbc-pulse':['2027改制','Pulse回赠'],'card-hsbc-red':['4%','网购返现'],
 'card-citic-gba':['HK$400','月上限'],'account-welab':['1%','海外回赠'],
 'card-cnid-list':['CNID','可办清单'],'account-doc':['最大卡点','住址证明'],
 'account-za':['线上','虚拟银行'],'account-hsbc':['One','两档账户'],
 'card-first':['第一张','选卡顺序'],'account-boc':['跨境','人民币路径']
};
var CAT={account:'港澳开户',card:'香港信用卡',refund:'付费服务'};

function bankCardFace(b,cls){
 return '<div class="bank-face '+(cls||'')+'" style="--bank:'+b.color+'">'
  +'<span class="bank-mark">'+esc(b.mark)+'</span>'
  +'<span class="bank-chip" aria-hidden="true"></span>'
  +'<span class="bank-num num">•••• 2027</span></div>';
}
function renderBankWall(){
 $('#bankWall').innerHTML=BANKS.map(function(b,i){
  return '<a class="bank-tile reveal" style="transition-delay:'+(i%6*50)+'ms" href="guide/'+b.guide+'">'
   +bankCardFace(b)+'<b>'+esc(b.name)+'</b><span>'+esc(b.note)+'</span></a>';
 }).join('');
}

/* ---- 攻略卡三档：头条 / 标准 / 列表行 ---- */
function guideCard(g,i,tier){
 var b=bankOf(g),m=GUIDE_METRIC[g.id];
 var color=b?b.color:'var(--pine2)';
 var head='<div class="card-top"><span class="bank-tag" style="--bank:'+color+'">'
  +(b?esc(b.mark):'DoorGo')+'</span><span class="cat">'+esc(CAT[g.cat]||'攻略')
  +(g.paid?' · '+esc(g.price||'付费'):'')+'</span></div>';
 var metric=m?'<div class="metric"><b class="num">'+esc(m[0])+'</b><span>'+esc(m[1])+'</span></div>':'';
 var meta='<div class="meta"><span>来源：银行官方条款</span><span>更新于 <span class="num">2026-12-22</span></span></div>';
 if(tier==='lead'){
  return '<a class="card lead reveal" style="--bank:'+color+'" href="guide/'+encodeURIComponent(g.id)+'">'
   +head+'<h3>'+esc(g.title)+'</h3><p>'+esc(g.desc)+'</p>'+metric+meta+'</a>';
 }
 if(tier==='row'){
  return '<a class="guide-row reveal" style="--bank:'+color+'" href="guide/'+encodeURIComponent(g.id)+'">'
   +'<span class="row-bar"></span><span class="row-main"><b>'+esc(g.title)+'</b>'
   +'<i>'+esc(CAT[g.cat]||'攻略')+(b?' · '+esc(b.name):'')+' · 更新于2026年12月</i></span>'
   +(m?'<span class="row-metric num">'+esc(m[0])+'</span>':'')+'<span class="row-arrow">›</span></a>';
 }
 return '<a class="card reveal" style="--bank:'+color+';transition-delay:'+(i%6*50)+'ms" href="guide/'+encodeURIComponent(g.id)+'">'
  +head+'<h3>'+esc(g.title)+'</h3><p>'+esc(g.desc)+'</p>'+metric+meta+'</a>';
}
var FEATURED=['account-overview','card-hsbc-pulse','account-za','card-cnid-list','card-citic-gba'];
function renderFeatured(){
 var byId={};(window.GUIDES||[]).forEach(function(g){byId[g.id]=g});
 $('#featuredGrid').innerHTML=FEATURED.map(function(id,i){
  var g=byId[id];return g?guideCard(g,i,i===0?'lead':'std'):'';
 }).join('');
}

/* ---- 攻略库 ---- */
var curCat='all',query='';
function renderCatNav(){
 var items=[['all','全部'],['account','港澳开户'],['card','香港信用卡'],['paid','付费']];
 $('#catNav').innerHTML=items.map(function(i){return '<button class="chip'+(i[0]===curCat?' active':'')+'" data-cat="'+i[0]+'">'+i[1]+'</button>'}).join('')
  +'<input class="search" id="searchInput" placeholder="搜银行、卡种、材料…" value="'+esc(query)+'">';
 document.querySelectorAll('#catNav .chip').forEach(function(b){b.addEventListener('click',function(){curCat=b.dataset.cat;renderGuides()})});
 var si=$('#searchInput');si.addEventListener('input',function(){query=si.value.trim();renderGrid();si.focus()});
}
function renderGrid(){
 var list=(window.GUIDES||[]).filter(function(g){
  if(curCat==='paid'&&!g.paid)return false;
  if(curCat!=='all'&&curCat!=='paid'&&g.cat!==curCat)return false;
  if(!query)return true;
  var hay=(g.title+' '+g.desc+' '+(g.tags||[]).join(' ')+' '+JSON.stringify(g.content||[])).toLowerCase();
  return hay.indexOf(query.toLowerCase())!==-1;
 });
 if(!list.length){$('#guideGrid').innerHTML='<p class="empty">没有找到相关攻略，换个关键词试试。</p>';return}
 var lead=(curCat==='all'&&!query);var std=list.slice(0,lead?8:9),rows=list.slice(lead?8:9);
 $('#guideGrid').innerHTML=std.map(function(g,i){return guideCard(g,i,i===0&&lead?'lead':'std')}).join('')
  +(rows.length?'<div class="guide-rows">'+rows.map(function(g,i){return guideCard(g,i,'row')}).join('')+'</div>':'');
 observeReveals();
}
function renderGuides(){renderCatNav();renderGrid()}

/* ---- 脚本展示：分类筛选 + 免费导入链接 ---- */
var RAW='https://raw.githubusercontent.com/leosky99/qx-scripts/main/';
function scriptLinks(s){
 var kind=s.type==='任务库'?'task_remote':'rewrite_remote';
 var ref=RAW+s.file+', tag='+s.name+', update-interval=86400, opt-parser=false, enabled=true';
 var payload={};payload[kind]=[ref];
 return{ref:ref,url:'https://quantumult.app/x/open-app/add-resource?remote-resource='+encodeURIComponent(JSON.stringify(payload))};
}
var curScriptCat='all';
function renderScriptNav(){
 $('#scriptNav').innerHTML=Object.keys(SCRIPT_CATS).map(function(k){
  var n=k==='all'?SCRIPTS.length:SCRIPTS.filter(function(s){return s.cat===k}).length;
  return '<button class="chip'+(k===curScriptCat?' active':'')+'" data-cat="'+k+'">'+SCRIPT_CATS[k]+' <span class="num">'+n+'</span></button>'}).join('');
 document.querySelectorAll('#scriptNav .chip').forEach(function(b){b.addEventListener('click',function(){curScriptCat=b.dataset.cat;renderScripts()})});
}
function scriptRow(s){
 var l=scriptLinks(s);
 return '<article class="script-row reveal">'
  +'<div class="script-main"><div class="script-head"><h3>'+esc(s.name)+'</h3>'
  +'<span class="script-type">'+esc(SCRIPT_CATS[s.cat])+' · '+esc(s.type)+'</span></div>'
  +'<p>'+esc(s.desc)+'</p>'
  +'<div class="script-meta"><span class="num">'+esc(s.file)+'</span><span>更新 <span class="num">'+esc(s.updated)+'</span></span></div></div>'
  +'<div class="script-actions"><a class="btn" target="_top" href="'+esc(l.url)+'" data-copy="'+esc(l.ref)+'">一键导入圈X</a>'
  +'<button class="btn ghost" data-copybtn="'+esc(l.ref)+'">复制引用行</button></div></article>';
}
function renderScripts(){
 renderScriptNav();
 var list=SCRIPTS.filter(function(s){return curScriptCat==='all'||s.cat===curScriptCat});
 $('#scriptGrid').innerHTML=list.length?list.map(scriptRow).join(''):'<p class="empty">该分类暂无脚本。</p>';
 document.querySelectorAll('[data-copybtn]').forEach(function(b){b.addEventListener('click',function(){
  navigator.clipboard.writeText(b.dataset.copybtn).then(function(){toast('引用行已复制，去圈X粘贴导入')})})});
 document.querySelectorAll('a[data-copy]').forEach(function(a){a.addEventListener('click',function(){
  navigator.clipboard.writeText(a.dataset.copy).catch(function(){});toast('正在跳转圈X，引用行已复制兜底')})});
 observeReveals();
}

/* ---- 视图路由：首页 / 攻略库 / 模拟 / 脚本 ---- */
var VIEWS=['guides','simulator','scripts'];
function route(){
 var h=(location.hash||'').replace('#','');
 var view=VIEWS.indexOf(h)!==-1?h:'home';
 document.querySelectorAll('[data-view]').forEach(function(el){
  el.hidden=el.dataset.view!==view;
 });
 if(view==='home'&&h==='paid'){
  var p=document.getElementById('paid');
  if(p)setTimeout(function(){p.scrollIntoView({behavior:'smooth'})},30);
 }else if(h!=='top'){
  window.scrollTo(0,0);
 }
 observeReveals();
}
window.addEventListener('hashchange',route);

/* ---- 滚动动效 ---- */
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
 es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08}):null;
function observeReveals(){
 document.querySelectorAll('.reveal:not(.in)').forEach(function(el){
  if(io)io.observe(el);else el.classList.add('in')});
}
renderBankWall();renderFeatured();renderGuides();renderScripts();route();observeReveals();
})();
