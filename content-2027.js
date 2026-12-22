// 2027 内容框架更新层（叠加在 guides-data.js + content-revisions.js 之上）
// 1) 撤掉全部「邀请链接整理中」占位区块（无真实邀请码前不展示）
// 2) 头部文章年份框架更新到 2027，标注复核日期；政策细节以官方为准，不编造
(function () {
  if (typeof GUIDES === 'undefined') return;
  var HEAD = ['account-2026-rules','account-overview','account-hsbc','account-za','card-hsbc-pulse','card-cnid-list','account-doc','card-first','account-boc','account-welab'];
  GUIDES.forEach(function (g) {
    if (Array.isArray(g.content)) {
      g.content = g.content.filter(function (b) { return b.type !== 'referral'; })
        .map(function (b) {
          if (b.text) b.text = b.text.replace('本文末有邀请区块（整理中），也可自行在社区找邀请码。', '可自行在社区找邀请码，注意核对活动条款与有效期。');
          return b;
        });
    }
    if (HEAD.indexOf(g.id) !== -1) {
      g.title = g.title.replace(/2026/g, '2027');
      g.desc = g.desc.replace(/2026/g, '2027');
      g.updated = '2026-12-22';
      g.content.unshift({type:'info', text:'本文已按 2027 年框架复核（2026-12-22）。银行开户政策、迎新与返现活动随时调整，办理前请以银行官网/App 当日公示为准。'});
    }
  });
  var DEEP = {};
  [typeof DEEP_A!=='undefined'?DEEP_A:{}, typeof DEEP_B!=='undefined'?DEEP_B:{}].forEach(function(d){
    Object.keys(d).forEach(function(k){ DEEP[k]=d[k]; });
  });
  GUIDES.forEach(function(g){
    if (DEEP[g.id]) { g.content = g.content.concat(DEEP[g.id]); g.updated = '2026-12-22'; }
  });
})();
