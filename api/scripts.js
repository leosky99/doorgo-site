// DoorGo 脚本付费解锁接口（Vercel Serverless）
// 付款后前端把 Stripe session_id 发到这里，服务端核验通过才发放导入链接。
// 环境变量：STRIPE_SECRET_KEY（同 download.js）；
// 可选 SCRIPTS_AMOUNT_CENTS / SCRIPTS_CURRENCY：脚本包定价后填入做金额校验，
// 未设置时只校验已付款（试水期）。定价后务必设置，避免攻略包订单解锁脚本。

var RAW = 'https://raw.githubusercontent.com/leosky99/qx-scripts/main/';
var CATALOG = [
  ['all-capture','签到抓取合集','all-capture.snippet','rewrite'],
  ['leo-tasks','签到任务合集','leo-tasks.json','task'],
  ['qqmusic-capture','QQ音乐抓取','qqmusic-capture.snippet','rewrite'],
  ['ikea-capture','宜家抓取','ikea_capture.js','rewrite'],
  ['tf-monitor','TestFlight名额监控','tf-monitor-tasks.json','task'],
  ['gh-radar','GitHub更新雷达','gh-radar-tasks.json','task'],
  ['taobao','淘宝功能增强','taobao.snippet','rewrite'],
  ['freshippo','盒马功能增强','freshippo.snippet','rewrite'],
  ['fliggy','飞猪功能增强','fliggy.snippet','rewrite'],
  ['ctrip','携程去开屏','ctrip-no-splash.snippet','rewrite'],
  ['xingyifu','兴业生活功能增强','xingyifu.snippet','rewrite'],
  ['xingyimishu','兴业秘书功能增强','xingyimishu.snippet','rewrite']
];

function importUrl(name, file, kind) {
  var ref = RAW + file + ', tag=' + name + ', update-interval=86400, opt-parser=false, enabled=true';
  var payload = {};
  payload[kind === 'task' ? 'task_remote' : 'rewrite_remote'] = [ref];
  return {
    refLine: ref,
    importUrl: 'https://quantumult.app/x/open-app/add-resource?remote-resource=' +
      encodeURIComponent(JSON.stringify(payload))
  };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return res.status(405).json({error:'Method Not Allowed'}); }
  var sessionId = String((req.query && req.query.session_id) || '').trim();
  if (!/^cs_(test|live)_/.test(sessionId)) return res.status(400).json({error:'订单号格式不对，应以 cs_live_ 开头'});
  if (!process.env.STRIPE_SECRET_KEY) return res.status(500).json({error:'解锁服务尚未配置完成'});
  var verifyRes;
  try {
    verifyRes = await fetch('https://api.stripe.com/v1/checkout/sessions/' + encodeURIComponent(sessionId),
      { headers: { Authorization: 'Bearer ' + process.env.STRIPE_SECRET_KEY } });
  } catch (e) { return res.status(502).json({error:'订单核验服务暂时不可用，稍后再试'}); }
  if (!verifyRes.ok) return res.status(402).json({error:'订单核验未通过，请确认订单号'});
  var session = await verifyRes.json();
  if (session.payment_status !== 'paid') return res.status(402).json({error:'该订单尚未完成支付'});
  if (process.env.SCRIPTS_AMOUNT_CENTS) {
    if (session.amount_total !== Number(process.env.SCRIPTS_AMOUNT_CENTS) ||
        session.currency !== (process.env.SCRIPTS_CURRENCY || 'usd')) {
      return res.status(402).json({error:'该订单不是脚本包订单，无法解锁'});
    }
  }
  // 时效：订单创建 90 天内可解锁（防链接无限期流传；过期联系商家补发）
  if (session.created && Date.now() / 1000 - session.created > 90 * 86400) {
    return res.status(402).json({error:'订单已超过解锁时效，请联系商家补发'});
  }
  var scripts = {};
  CATALOG.forEach(function (c) { scripts[c[0]] = importUrl(c[1], c[2], c[3]); });
  return res.status(200).json({ ok: true, scripts: scripts });
};
