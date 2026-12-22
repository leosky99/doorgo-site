// DoorGo 文章服务端渲染（SSR）
//
// 目的：单页应用（SPA）的文章藏在 #guide=xxx 锚点里，搜索引擎收录极差。
// 本接口为每篇文章生成一份完整的 HTML（含 title / meta / JSON-LD / 正文），
// 让 Google 能直接抓取并收录。
//
// 路由（由 vercel.json rewrites 转发）：
//   /guide/<id>  →  /api/guide?id=<id>
//
// 普通用户访问 /guide/<id> 时也会拿到完整 HTML，再被前端 JS 接管（渐进增强）。

const fs = require('fs');
const path = require('path');

const SITE = 'https://getdoorgo.vercel.app';
const SITE_NAME = 'DoorGo';
const CAT_NAME = { account: '港澳开户', card: '香港信用卡', refund: '返款优惠', other: '攻略' };

let GUIDES = null;

function loadGuides() {
  if (GUIDES) return GUIDES;
  try {
    // 读基础内容库
    const src = fs.readFileSync(path.join(process.cwd(), 'guides-data.js'), 'utf8');
    const m = src.match(/var GUIDES = (\[[\s\S]*\]);/);
    if (!m) throw new Error('no GUIDES');
    // eslint-disable-next-line no-eval
    const base = eval(m[1]);
    const ids = {};
    base.forEach(function (g) { ids[g.id] = true; });
    // 叠加 2026 更新层
    try {
      const rev = fs.readFileSync(path.join(process.cwd(), 'content-revisions.js'), 'utf8');
      const win = { GUIDES: base };
      // eslint-disable-next-line no-new-func
      new Function('window', rev)(win);
      GUIDES = win.GUIDES;
    } catch (e) {
      GUIDES = base;
    }
    try {
      ['content-deep-a.js','content-deep-b.js'].forEach(function(f){
        try { new Function(fs.readFileSync(path.join(process.cwd(), f), 'utf8') + ';global.__deep=typeof DEEP_A!=="undefined"?DEEP_A:(typeof DEEP_B!=="undefined"?DEEP_B:{});')();
          if (f.indexOf('-a')>-1) global.DEEP_A = global.__deep; else global.DEEP_B = global.__deep;
        } catch(e) {}
      });
      const ov = fs.readFileSync(path.join(process.cwd(), 'content-2027.js'), 'utf8');
      global.GUIDES = GUIDES;
      new Function(ov)();
      try { new Function(fs.readFileSync(path.join(process.cwd(), 'content-update.js'), 'utf8'))(); } catch (e) {}
      GUIDES = global.GUIDES;
    } catch (e) {}
    return GUIDES;
  } catch (e) {
    return [];
  }
}

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// 把 content 数组渲染成 HTML
function renderBlocks(content) {
  if (!Array.isArray(content)) return '';
  let out = '';
  content.forEach(function (b) {
    if (!b || !b.type) return;
    if (b.type === 'h2') out += '<h2>' + esc(b.text) + '</h2>';
    else if (b.type === 'h3') out += '<h3>' + esc(b.text) + '</h3>';
    else if (b.type === 'p') out += '<p>' + esc(b.text) + '</p>';
    else if (b.type === 'info') out += '<p class="note">' + esc(b.text) + '</p>';
    else if (b.type === 'tip') out += '<p class="tip">' + esc(b.text) + '</p>';
    else if (b.type === 'warn') out += '<p class="warn">' + esc(b.text) + '</p>';
    else if (b.type === 'ul' && Array.isArray(b.items)) {
      out += '<ul>' + b.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
    } else if (b.type === 'ol' && Array.isArray(b.items)) {
      out += '<ol>' + b.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ol>';
    } else if (b.type === 'table' && b.rows) {
      const head = b.head || (b.rows[0] || []);
      out += '<table><thead><tr>' + head.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') +
        '</tr></thead><tbody>' + b.rows.map(function (r) {
          return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table>';
    }
    else if (b.type === 'buy' && /^https:\/\/buy\.stripe\.com\//.test(b.url || '')) {
      out += '<div class="buy-box"><a class="btn gold" href="' + esc(b.url) + '" target="_blank" rel="noopener noreferrer">' + esc(b.text || '立即购买') + '</a></div>';
    }
    // referral 占位区块不渲染
  });
  return out;
}

module.exports = function (req, res) {
  const id = String((req.query && (req.query.id || req.query.g)) || '').trim();
  const guides = loadGuides();
  const g = guides.filter(function (x) { return x.id === id; })[0];

  if (!g) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(404).send(
      '<!DOCTYPE html><html lang="zh-Hans"><head><meta charset="utf-8">' +
      '<title>文章不存在｜' + SITE_NAME + '</title>' +
      '<meta name="robots" content="noindex">' +
      '<meta http-equiv="refresh" content="2;url=' + SITE + '/"></head>' +
      '<body style="font-family:-apple-system,sans-serif;padding:60px;text-align:center">' +
      '<h1>文章不存在</h1><p><a href="' + SITE + '/">返回首页</a></p></body></html>'
    );
  }

  const url = SITE + '/guide/' + encodeURIComponent(g.id);
  const title = g.title + '｜' + SITE_NAME;
  const desc = (g.desc || '').slice(0, 155);
  const tags = Array.isArray(g.tags) ? g.tags : [];
  const bodyHtml = renderBlocks(g.content);

  // JSON-LD 结构化数据（Google 富摘要）
  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: desc,
    image: SITE + '/assets/og-cover.png',
    author: { '@type': 'Organization', name: SITE_NAME },
    publisher: {
      '@type': 'Organization', name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: SITE + '/assets/logo.png' }
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    datePublished: g.published || '2026-08-18',
    dateModified: g.updated || '2026-08-18',
    articleSection: CAT_NAME[g.cat] || '攻略',
    keywords: tags.join(', ')
  });

  // 面包屑
  const crumbs = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: CAT_NAME[g.cat] || '攻略', item: SITE + '/#cat=' + (g.cat || '') },
      { '@type': 'ListItem', position: 3, name: g.title, item: url }
    ]
  });

  const tocItems = (g.content || []).filter(function(b){return b.type==='h2'}).map(function(b,i){return '<a href="#s'+i+'">'+esc(b.text)+'</a>'}).join('');
  let h2i = 0;
  const bodyWithIds = bodyHtml.replace(/<h2>/g, function(){ return '<h2 id="s'+(h2i++)+'">'; });
  const related = guides.filter(function(x){return x.id!==g.id && x.cat===g.cat}).slice(0,3)
    .map(function(x){return '<a class="card" href="/guide/'+encodeURIComponent(x.id)+'"><div class="cat">'+esc(CAT_NAME[x.cat]||'攻略')+'</div><h3>'+esc(x.title)+'</h3><p>'+esc(x.desc||'')+'</p></a>'}).join('');
  const html = '<!DOCTYPE html>\n<html lang="zh-Hans">\n<head>\n' +
    '<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
    '<meta name="theme-color" content="#0a3d33">\n<title>' + esc(title) + '</title>\n' +
    '<meta name="description" content="' + esc(desc) + '">\n' +
    '<link rel="canonical" href="' + esc(url) + '">\n' +
    '<meta property="og:type" content="article">\n<meta property="og:title" content="' + esc(title) + '">\n' +
    '<meta property="og:description" content="' + esc(desc) + '">\n<meta property="og:url" content="' + esc(url) + '">\n' +
    '<meta property="og:site_name" content="' + SITE_NAME + '">\n' +
    '<meta property="og:image" content="' + SITE + '/assets/og-cover.png">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<link rel="icon" href="/assets/favicon.png">\n<link rel="stylesheet" href="/styles.css">\n' +
    '<script type="application/ld+json">' + jsonLd + '</script>\n' +
    '<script type="application/ld+json">' + crumbs + '</script>\n</head>\n<body>\n' +
    '<header><div class="wrap nav"><a class="brand" href="/"><img src="/assets/logo.png" alt="DoorGo" width="36" height="36">DoorGo<small>开户 · 办卡 · 脚本</small></a>' +
    '<nav class="nav-links" style="display:flex"><a href="/#guides">攻略库</a><a href="/#scripts">脚本</a><a href="/#paid">付费攻略包</a><a href="/#about">关于</a></nav></div></header>\n' +
    '<main class="wrap"><article class="article">\n' +
    '<div class="cat" style="color:var(--gold);font-weight:600;font-size:13px;letter-spacing:.08em">' + esc(CAT_NAME[g.cat] || '攻略') + '</div>\n' +
    '<h1>' + esc(g.title) + '</h1>\n' +
    '<div class="meta"><span>' + esc(g.desc || '') + '</span>' + (g.updated ? '<span>更新 <span class="num">' + esc(g.updated) + '</span></span>' : '') +
    '<button class="btn ghost" style="min-height:36px;padding:4px 12px" onclick="navigator.clipboard.writeText(location.href).then(function(){this.textContent=\'链接已复制\'}.bind(this))">复制分享链接</button></div>\n' +
    (tocItems ? '<nav class="toc"><b>目录</b>' + tocItems + '</nav>\n' : '') +
    bodyWithIds + '\n' +
    (related ? '<div class="related"><h2>相关攻略</h2><div class="grid">' + related + '</div></div>\n' : '') +
    '</article></main>\n' +
    '<footer><div class="wrap"><div class="cols"><div><h3>DoorGo</h3><p>港澳开户、香港信用卡攻略与圈X脚本工具。信息整理，不构成金融建议；政策以官方公示为准。</p></div>' +
    '<div><h3>导航</h3><a href="/#guides">攻略库</a><a href="/#scripts">脚本工具</a><a href="/#paid">付费攻略包</a></div>' +
    '<div><h3>说明</h3><a href="/terms.html">退款与隐私条款</a></div></div>' +
    '<div class="fine">© 2026 DoorGo</div></div></footer>\n</body>\n</html>';
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800');
  return res.status(200).send(html);
};
