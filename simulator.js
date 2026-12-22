/* DoorGo 开户模拟器 v2：真实银行 App 页面质感，纯前端演示。
   不收集、不上传任何资料；输入框为示例值，仅本地演示。
   银行数据用站内攻略口径，政策以银行官方公示为准。 */
(function () {
  "use strict";
  var BANKS = [
    { id: "hsbc", color: "#db0011", name: "汇丰香港", tag: "传统大行 · 分行办理", guide: "account-hsbc",
      desc: "One / Premier 两档，网点多，办卡生态完整。", card: "汇丰 Pulse / Red", cardGuide: "card-hsbc-pulse" },
    { id: "boc", color: "#a6192e", name: "中银香港", tag: "跨境人民币 · 分行办理", guide: "account-boc",
      desc: "内地中银联动，跨境汇款路径顺。", card: "中银系列信用卡", cardGuide: "card-cnid-list" },
    { id: "za", color: "#6c3ce9", name: "ZA Bank 众安", tag: "虚拟银行 · 线上开户", guide: "account-za",
      desc: "手机完成开户，适合先拿一个港户练手。", card: "ZA Card", cardGuide: "card-cnid-list" },
    { id: "welab", color: "#ff7a00", name: "汇立银行 WeLab", tag: "虚拟银行 · 访港须推荐码", guide: "account-welab",
      desc: "访港线上开户须持有效推荐码，现行海外回赠 1%。", card: "汇立扣账卡", cardGuide: "card-basic" },
    { id: "ccb", color: "#005baa", name: "建行亚洲", tag: "内地建行联动", guide: "account-ccb",
      desc: "已有内地建行关系时路径更顺，CNID 办卡有实测记录。", card: "建亚信用卡", cardGuide: "card-ccb-nocnid" }
  ];

  /* 步骤定义：type = welcome|radio|fields|multi|confirm|review|result */
  var STEPS = [
    { key: "welcome", type: "welcome", title: "开立香港银行账户",
      sub: "整个过程约需 10 分钟，请准备好身份证件。",
      tip: "这是 DoorGo 模拟演示：走一遍真实开户的页面顺序和问法，提前知道每一步会被问什么。不收集、不上传任何资料。" },
    { key: "bank", type: "radio", title: "选择银行", sub: "您希望在哪家银行开立账户？",
      options: BANKS.map(function (b) { return { v: b.id, t: b.name, d: b.tag }; }),
      tip: "虚拟银行线上开户快、门槛低；传统大行网点和信用卡生态强，但多要亲临分行。第一户求稳，第二户再补生态。" },
    { key: "goal", type: "radio", title: "开户目标", sub: "您这次希望办理什么？",
      options: [
        { v: "account", t: "只开立账户", d: "收付款、换汇、存款" },
        { v: "card", t: "只申请信用卡", d: "已有港户，冲返现和迎新" },
        { v: "both", t: "开户 + 申请信用卡", d: "账户打底，再申卡" }
      ],
      tip: "顺序有讲究：多数银行的信用卡审核会看您和本行的关系，先开户存一笔、再申卡，通过率通常比裸申高。" },
    { key: "idtype", type: "radio", title: "证件类型", sub: "请选择您将使用的身份证件。",
      options: [
        { v: "cnid", t: "内地居民身份证", d: "虚拟银行线上开户常用" },
        { v: "permit", t: "往来港澳通行证", d: "分行办理常用，需有效签注" },
        { v: "passport", t: "护照", d: "部分银行接受，口径不一" }
      ],
      tip: "证件要在有效期内，姓名拼音必须和证件一致。通行证签注过期是分行白跑的常见原因，出发前先查。" },
    { key: "personal", type: "fields", title: "个人资料", sub: "请核对您的个人资料（示例值，可修改，仅本地演示）。",
      fields: [
        { k: "surname", label: "英文姓氏", val: "CHAN", hint: "与证件拼音一致" },
        { k: "given", label: "英文名字", val: "TAI MAN", hint: "与证件拼音一致" },
        { k: "dob", label: "出生日期", val: "1990-01-01", hint: "年-月-日" },
        { k: "mobile", label: "手机号码", val: "+86 138 •••• 0000", hint: "接收验证码用" }
      ],
      tip: "姓名拼音拼错一个字母，后续办卡、收款对名都会卡。按证件上的拼音逐字填，不要用英文名。" },
    { key: "address", type: "fields", title: "住址资料", sub: "请填写您的居住地址（示例值，仅本地演示）。",
      fields: [
        { k: "city", label: "居住城市", val: "成都市", hint: "" },
        { k: "addr", label: "详细地址", val: "示例路 1 号 1 栋 101 室", hint: "须与住址证明一致" },
        { k: "proof", label: "住址证明", val: "近三个月银行月结单", hint: "水电账单等亦可，各行口径不同", select: ["近三个月银行月结单", "水电煤账单", "信用卡账单", "暂无住址证明"] }
      ],
      tip: "住址证明是内地客户最常见的卡点：地址要和证明文件逐字对得上，文件要在近三个月内。没有证明先看本站住址证明攻略再出发。" },
    { key: "profile", type: "radio", title: "职业及收入", sub: "请选择最符合您情况的一项。",
      options: [
        { v: "employed", t: "受雇人士", d: "有稳定工作和月收入" },
        { v: "freelance", t: "自雇 / 自由职业", d: "收入不固定，能解释来源" },
        { v: "student", t: "学生 / 无收入", d: "靠存款或家人支持" },
        { v: "retired", t: "退休人士", d: "退休金或积蓄" }
      ],
      tip: "如实填、答得顺是关键。职业收入与存款规模对不上，是审核追问甚至被拒的常见原因；不要编造雇主和收入。" },
    { key: "purpose", type: "multi", max: 2, title: "开户用途",
      sub: "您开立账户的主要用途（最多选择两项）",
      options: [
        { v: "save", t: "储蓄 / 定期存款" },
        { v: "salary", t: "支薪" },
        { v: "invest", t: "投资理财", children: [
          { v: "stock", t: "股票" }, { v: "fund", t: "基金" }, { v: "bond", t: "债券" },
          { v: "fx", t: "外汇" }, { v: "deriv", t: "衍生工具" }, { v: "other", t: "其他" }
        ] },
        { v: "daily", t: "处理日常收支" },
        { v: "wealth", t: "个人理财" },
        { v: "retire", t: "退休计划" }
      ],
      tip: "用途要具体且和后续流水对得上。只说「开个户备用」最容易被追问；说清资金从哪来、打算怎么用，通过率明显更好。" },
    { key: "tax", type: "radio", title: "税务居民身份", sub: "您是否仅为中国内地税务居民？",
      options: [
        { v: "cn-only", t: "是，仅中国内地", d: "绝大多数内地客户选这项" },
        { v: "multi", t: "否，还有其他税务居民身份", d: "需申报其他国家/地区税号" }
      ],
      tip: "如实申报。没有其他国家税务居民身份就选第一项，不要为了「显得国际化」乱填，CRS 交换下对不上更麻烦。" },
    { key: "confirm", type: "confirm", title: "确认资料", sub: "提交前请再次核对以下资料。" },
    { key: "review", type: "review", title: "正在审核", sub: "请稍候，不要关闭页面。" },
    { key: "result", type: "result", title: "模拟完成", sub: "" }
  ];

  var root = document.getElementById("simRoot");
  if (!root) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var state = fresh();
  function fresh() {
    return { step: 0, dir: 1, answers: { purpose: [] }, fields: {} };
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bank() { return BANKS.filter(function (b) { return b.id === state.answers.bank; })[0] || BANKS[2]; }
  function fieldVal(f) { return state.fields[f.k] != null ? state.fields[f.k] : f.val; }

  function readiness() {
    var score = 55, notes = [];
    var proof = state.fields.proof;
    if (proof && proof !== "暂无住址证明") score += 20;
    else { score -= 15; notes.push("先补住址证明，这是你最大的卡点"); }
    if (state.answers.profile === "employed") score += 15;
    else if (state.answers.profile === "student") { score -= 5; notes.push("无收入时存款证明和资金来源说明更重要"); }
    if (state.answers.goal === "both") { score += 5; notes.push("开户后先存一笔再申卡，别同一天裸申"); }
    if (state.answers.purpose.length) score += 5;
    if (state.answers.tax === "cn-only") score += 5;
    return { score: Math.max(30, Math.min(97, score)), notes: notes };
  }

  /* 手机框外壳：状态栏 + 灵动岛 + App 顶栏（返回/虚线进度/退出演示） */
  function shell(bodyHtml, footHtml) {
    var total = STEPS.length - 1; /* 结果页不计进度 */
    var cur = Math.min(state.step, total - 1);
    var dashes = "";
    for (var i = 0; i < total; i++) {
      dashes += '<span class="sim-dash' + (i <= cur ? " on" : "") + '"></span>';
    }
    var now = new Date();
    var hh = String(now.getHours()).padStart(2, "0"), mm = String(now.getMinutes()).padStart(2, "0");
    return '<div class="sim-phone" style="--sim-bank:' + (state.answers.bank ? bank().color : '#0a7a63') + '"><div class="sim-screen">' +
      '<div class="sim-statusbar"><span class="num">' + hh + ":" + mm + "</span>" +
      '<span class="sim-island"></span>' +
      '<span class="sim-sig" aria-hidden="true"><i></i><i></i><i></i><i></i><b class="sim-batt"></b></span></div>' +
      '<div class="sim-appbar">' +
      (state.step > 0 && STEPS[state.step].type !== "result"
        ? '<button type="button" class="sim-back" id="simBack" aria-label="返回上一步">‹</button>'
        : '<span class="sim-back ghost">‹</span>') +
      '<div class="sim-dashes" aria-hidden="true">' + dashes + "</div>" +
      '<button type="button" class="sim-exit" id="simExit">退出演示</button></div>' +
      '<div class="sim-body sim-slide-' + (state.dir >= 0 ? "in" : "back") + '">' + bodyHtml + "</div>" +
      '<div class="sim-foot">' + footHtml + "</div>" +
      "</div></div>" +
      '<p class="sim-fine">模拟演示，不涉及真实开户，不收集不上传任何资料。政策以银行官方公示为准。</p>';
  }
  function tipHtml(s) {
    return s.tip ? '<div class="sim-tip"><b>小贴士</b><span>' + esc(s.tip) + "</span></div>" : "";
  }
  function foot(primaryLabel, primaryId, disabled) {
    return '<button type="button" class="sim-btn ghost" id="simSaveExit">储存及退出</button>' +
      '<button type="button" class="sim-btn primary" id="' + primaryId + '"' +
      (disabled ? " disabled" : "") + ">" + primaryLabel + "</button>";
  }
  function head(s) {
    return '<h3 class="sim-title">' + esc(s.title) + '</h3><p class="sim-sub">' + esc(s.sub) + "</p>";
  }

  function render() {
    var s = STEPS[state.step];
    if (s.type === "welcome") {
      root.innerHTML = shell(
        '<div class="sim-welcome"><div class="sim-logo">DoorGo</div>' +
        head(s) +
        '<ul class="sim-welcome-list"><li>身份证件（身份证 / 通行证 / 护照）</li>' +
        "<li>近三个月住址证明</li><li>可接收验证码的手机</li></ul>" +
        tipHtml(s) + "</div>",
        foot("开始模拟", "simNext"));
      bindNav();
    } else if (s.type === "radio") {
      root.innerHTML = shell(head(s) +
        '<div class="sim-radios" role="radiogroup">' + s.options.map(function (o) {
          var sel = state.answers[s.key] === o.v;
          return '<button type="button" class="sim-radio' + (sel ? " sel" : "") + '" data-v="' + esc(o.v) +
            '" role="radio" aria-checked="' + sel + '"><span class="sim-dot"></span>' +
            '<span class="sim-radio-tx"><b>' + esc(o.t) + "</b>" +
            (o.d ? "<i>" + esc(o.d) + "</i>" : "") + "</span></button>";
        }).join("") + "</div>" + tipHtml(s),
        foot("继续", "simNext", !state.answers[s.key]));
      root.querySelectorAll(".sim-radio").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.answers[s.key] = btn.dataset.v; render();
        });
      });
      bindNav();
    } else if (s.type === "fields") {
      root.innerHTML = shell(head(s) +
        '<div class="sim-fields">' + s.fields.map(function (f) {
          var input = f.select
            ? '<select class="sim-input" data-k="' + f.k + '">' + f.select.map(function (opt) {
                return '<option' + (fieldVal(f) === opt ? " selected" : "") + ">" + esc(opt) + "</option>";
              }).join("") + "</select>"
            : '<input class="sim-input" data-k="' + f.k + '" value="' + esc(fieldVal(f)) +
              '" autocomplete="off" spellcheck="false">';
          return '<label class="sim-field"><span class="sim-flabel">' + esc(f.label) + "</span>" +
            input + (f.hint ? '<span class="sim-fhint">' + esc(f.hint) + "</span>" : "") + "</label>";
        }).join("") + "</div>" + tipHtml(s),
        foot("继续", "simNext"));
      var nextBtn = document.getElementById("simNext");
      function validate() {
        var ok = s.fields.every(function (f) { return String(fieldVal(f)).trim() !== ""; });
        if (nextBtn) nextBtn.disabled = !ok;
      }
      root.querySelectorAll(".sim-input").forEach(function (el) {
        el.addEventListener("input", function () { state.fields[el.dataset.k] = el.value; validate(); });
        el.addEventListener("change", function () { state.fields[el.dataset.k] = el.value; validate(); });
      });
      validate();
      bindNav();
    } else if (s.type === "multi") {
      var picked = state.answers.purpose;
      root.innerHTML = shell(head(s) +
        '<div class="sim-checks">' + s.options.map(function (o) {
          var sel = picked.indexOf(o.v) >= 0;
          var html = '<button type="button" class="sim-check' + (sel ? " sel" : "") + '" data-v="' + esc(o.v) +
            '" aria-pressed="' + sel + '"><span class="sim-checkbox"><svg viewBox="0 0 12 10"><path d="M1 5.5 4.2 8.5 11 1.5"/></svg></span>' +
            "<span>" + esc(o.t) + "</span></button>";
          if (o.children && sel) {
            html += '<div class="sim-children">' + o.children.map(function (c) {
              var csel = picked.indexOf(c.v) >= 0;
              return '<button type="button" class="sim-check child' + (csel ? " sel" : "") + '" data-v="' + esc(c.v) +
                '" aria-pressed="' + csel + '"><span class="sim-checkbox"><svg viewBox="0 0 12 10"><path d="M1 5.5 4.2 8.5 11 1.5"/></svg></span>' +
                "<span>" + esc(c.t) + "</span></button>";
            }).join("") + "</div>";
          }
          return html;
        }).join("") + "</div>" +
        '<p class="sim-maxhint" id="simMaxHint"></p>' + tipHtml(s),
        foot("继续", "simNext", picked.length === 0));
      root.querySelectorAll(".sim-check").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var v = btn.dataset.v, idx = picked.indexOf(v);
          var parent = s.options.filter(function (o) { return o.v === v; })[0];
          if (idx >= 0) {
            picked.splice(idx, 1);
            if (parent && parent.children) { /* 取消父项连带取消子项 */
              parent.children.forEach(function (c) {
                var ci = picked.indexOf(c.v); if (ci >= 0) picked.splice(ci, 1);
              });
            }
          } else {
            var topCount = picked.filter(function (p) {
              return s.options.some(function (o) { return o.v === p; });
            }).length;
            var isTop = s.options.some(function (o) { return o.v === v; });
            if (isTop && topCount >= s.max) {
              var hint = document.getElementById("simMaxHint");
              if (hint) hint.textContent = "最多选择两项，请先取消一项。";
              btn.classList.add("shake");
              setTimeout(function () { btn.classList.remove("shake"); }, 400);
              return;
            }
            picked.push(v);
          }
          render();
        });
      });
      bindNav();
    } else if (s.type === "confirm") {
      var rows = [
        ["银行", bank().name],
        ["目标", labelOf("goal", state.answers.goal)],
        ["证件", labelOf("idtype", state.answers.idtype)],
        ["姓名拼音", (state.fields.surname || "CHAN") + " " + (state.fields.given || "TAI MAN")],
        ["住址证明", state.fields.proof || "近三个月银行月结单"],
        ["职业收入", labelOf("profile", state.answers.profile)],
        ["开户用途", purposeLabels()],
        ["税务居民", labelOf("tax", state.answers.tax)]
      ];
      root.innerHTML = shell(head(s) +
        '<dl class="sim-confirm">' + rows.map(function (r) {
          return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1] || "—") + "</dd></div>";
        }).join("") + "</dl>" +
        '<div class="sim-tip"><b>小贴士</b><span>真实提交前逐项核对：姓名拼音、住址与证明文件、用途说法，三处对不上最容易被退回补件。</span></div>',
        foot("确认提交", "simNext"));
      bindNav();
    } else if (s.type === "review") {
      root.innerHTML = shell(
        '<div class="sim-review"><div class="sim-card3d"><div class="sim-card-inner">' +
        '<div class="sim-card-face"><span>DoorGo 模拟卡</span><b>' + esc(bank().name) +
        '</b><i class="num">•••• •••• •••• 2027</i></div></div></div>' +
        head(s) + '<p class="sim-sub" id="simReviewText">核对材料清单…</p>' +
        '<div class="sim-progress big"><span id="simReviewBar"></span></div></div>',
        '<button type="button" class="sim-btn ghost" id="simSaveExit">储存及退出</button>' +
        '<button type="button" class="sim-btn primary" disabled>审核中…</button>');
      bindCommon();
      var msgs = ["核对材料清单…", "评估职业与资金来源…", "匹配适合你的卡…"];
      var bar = document.getElementById("simReviewBar"), txt = document.getElementById("simReviewText");
      var dur = reduced ? 60 : 2400, t0 = Date.now();
      var timer = setInterval(function () {
        if (!document.body.contains(bar)) { clearInterval(timer); return; }
        var p = Math.min(1, (Date.now() - t0) / dur);
        bar.style.width = Math.round(p * 100) + "%";
        txt.textContent = msgs[Math.min(msgs.length - 1, Math.floor(p * msgs.length))];
        if (p >= 1) { clearInterval(timer); state.dir = 1; state.step++; render(); }
      }, 60);
    } else { /* result */
      var r = readiness(), b = bank();
      root.innerHTML = shell(
        '<div class="sim-result"><div class="sim-score"><b class="num">' + r.score +
        '</b><span>准备度（模拟评估）</span></div>' +
        '<h3 class="sim-title">推荐路径：' + esc(b.name) + "</h3>" +
        '<p class="sim-sub">' + esc(b.desc) + " 目标卡：" + esc(b.card) + "。</p>" +
        '<ol class="sim-checklist"><li>按清单备齐证件与住址证明</li>' +
        "<li>想好职业、收入与开户用途的说法，如实一致</li>" +
        "<li>开户成功后存入一笔，再申请信用卡</li>" +
        r.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ol></div>",
        '<a class="sim-btn ghost" href="/guide/' + esc(b.guide) + '">看开户攻略</a>' +
        '<a class="sim-btn primary" href="#paid">攻略包 US$9.90</a>');
      var exit = document.getElementById("simExit");
      if (exit) { exit.textContent = "重新模拟"; exit.addEventListener("click", restart); }
    }
  }

  function labelOf(key, v) {
    var s = STEPS.filter(function (x) { return x.key === key; })[0];
    if (!s || !s.options) return "";
    var o = s.options.filter(function (x) { return x.v === v; })[0];
    return o ? o.t : "";
  }
  function purposeLabels() {
    var s = STEPS.filter(function (x) { return x.key === "purpose"; })[0];
    var names = [];
    s.options.forEach(function (o) {
      if (state.answers.purpose.indexOf(o.v) >= 0) {
        var subs = (o.children || []).filter(function (c) {
          return state.answers.purpose.indexOf(c.v) >= 0;
        }).map(function (c) { return c.t; });
        names.push(o.t + (subs.length ? "（" + subs.join("、") + "）" : ""));
      }
    });
    return names.join("；");
  }
  function restart() { state = fresh(); render(); }
  function bindCommon() {
    var exit = document.getElementById("simExit");
    if (exit) exit.addEventListener("click", restart);
    var save = document.getElementById("simSaveExit");
    if (save) save.addEventListener("click", restart);
    var back = document.getElementById("simBack");
    if (back) back.addEventListener("click", function () {
      state.dir = -1; state.step = Math.max(0, state.step - 1); render();
    });
  }
  function bindNav() {
    bindCommon();
    var next = document.getElementById("simNext");
    if (next) next.addEventListener("click", function () {
      state.dir = 1; state.step++; render();
    });
  }
  render();
})();
