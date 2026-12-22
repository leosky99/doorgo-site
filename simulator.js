/* DoorGo 开户模拟器：纯前端演示，不收集、不上传任何资料。
   数据只用站内攻略已有口径；政策细节以银行官方公示为准。 */
(function () {
  "use strict";
  var BANKS = [
    { id: "hsbc", name: "汇丰香港", tag: "传统大行 · 分行办理", guide: "account-hsbc",
      desc: "One / Premier 两档，网点多，办卡生态完整。", card: "汇丰 Pulse / Red", cardGuide: "card-hsbc-pulse" },
    { id: "boc", name: "中银香港", tag: "跨境人民币 · 分行办理", guide: "account-boc",
      desc: "内地中银联动，跨境汇款路径顺。", card: "中银系列信用卡", cardGuide: "card-cnid-list" },
    { id: "za", name: "ZA Bank 众安", tag: "虚拟银行 · 线上开户", guide: "account-za",
      desc: "手机完成开户，适合先拿一个港户练手。", card: "ZA Card", cardGuide: "card-cnid-list" },
    { id: "welab", name: "汇立银行 WeLab", tag: "虚拟银行 · 线上开户", guide: "account-welab",
      desc: "线上开户，日常消费返现是卖点。", card: "汇立扣账卡", cardGuide: "card-basic" },
    { id: "ccb", name: "建行亚洲", tag: "内地建行联动", guide: "account-ccb",
      desc: "已有内地建行关系时路径更顺，CNID 办卡有实测记录。", card: "建亚信用卡", cardGuide: "card-ccb-nocnid" }
  ];
  var STEPS = [
    { key: "goal", title: "先定目标", sub: "你这次想办什么？",
      options: [
        { v: "account", t: "只开账户", d: "先拿到港币账户，收付款、换汇" },
        { v: "card", t: "只办信用卡", d: "已有港户，冲返现和迎新" },
        { v: "both", t: "开户 + 办卡", d: "一次跑完，账户打底再申卡" }
      ],
      tip: "顺序有讲究：多数银行的信用卡审核会看你和本行的关系，先开户存一笔、再申卡，通过率通常比裸申高。" },
    { key: "bank", title: "选一家银行", sub: "按你的情况挑，不用纠结哪家最好",
      options: BANKS.map(function (b) { return { v: b.id, t: b.name, d: b.tag + "｜" + b.desc }; }),
      tip: "虚拟银行线上开户快、门槛低；传统大行网点和信用卡生态强，但多要亲临分行。第一户求稳，第二户再补生态。" },
    { key: "docs", title: "模拟准备材料", sub: "真实开户时这一步最容易卡人",
      options: [
        { v: "full", t: "证件 + 住址证明齐全", d: "身份证/通行证/护照 + 近三个月住址证明" },
        { v: "noproof", t: "没有住址证明", d: "只有身份证件，地址材料还没准备" },
        { v: "unsure", t: "不确定要什么", d: "先看看清单再说" }
      ],
      tip: "住址证明是内地客户最常见的卡点：水电账单、银行月结单等近三个月文件都可能被接受，各行口径不同，出发前先看本站住址证明攻略。" },
    { key: "profile", title: "模拟填写职业与收入", sub: "银行要判断你的资金来源是否合理",
      options: [
        { v: "employed", t: "有稳定工作收入", d: "能说明职业、雇主和月收入区间" },
        { v: "freelance", t: "自由职业 / 个体", d: "收入不固定，但能解释来源" },
        { v: "student", t: "学生 / 暂无收入", d: "靠存款或家人支持" }
      ],
      tip: "如实填、答得顺是关键。职业和收入与存款规模对不上，是审核追问甚至被拒的常见原因；不要编造雇主和收入。" },
    { key: "purpose", title: "模拟说明开户用途", sub: "柜台或 App 里几乎必问",
      options: [
        { v: "save", t: "储蓄与换汇", d: "存港币/外币，日常换汇" },
        { v: "invest", t: "投资理财", d: "证券、基金等投资用途" },
        { v: "spend", t: "消费与办卡", d: "境外消费、信用卡还款" }
      ],
      tip: "用途要具体且和后续流水对得上。只说「开个户备用」最容易被追问；说清资金从哪来、打算怎么用，通过率明显更好。" }
  ];

  var root = document.getElementById("simRoot");
  if (!root) return;
  var state = { step: 0, answers: {} };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bank() { return BANKS.filter(function (b) { return b.id === state.answers.bank; })[0] || BANKS[2]; }

  function readiness() {
    var score = 55, notes = [];
    if (state.answers.docs === "full") score += 20;
    else if (state.answers.docs === "noproof") { score -= 15; notes.push("先补住址证明，这是你最大的卡点"); }
    else notes.push("出发前先按清单核对材料");
    if (state.answers.profile === "employed") score += 15;
    else if (state.answers.profile === "student") { score -= 5; notes.push("无收入时存款证明和资金来源说明更重要"); }
    if (state.answers.goal === "both") { score += 5; notes.push("开户后先存一笔再申卡，别同一天裸申"); }
    if (state.answers.purpose) score += 5;
    return { score: Math.max(30, Math.min(97, score)), notes: notes };
  }

  function render() {
    var total = STEPS.length + 1; // + 结果
    var pct = Math.round((state.step / total) * 100);
    var head = '<div class="sim-head"><div class="sim-progress"><span style="width:' + pct + '%"></span></div>' +
      '<div class="sim-count num">' + Math.min(state.step + 1, total) + " / " + total + "</div></div>";
    if (state.step < STEPS.length) {
      var s = STEPS[state.step];
      root.innerHTML = head + '<div class="sim-stage" key="' + s.key + '">' +
        '<h3 class="sim-title">' + esc(s.title) + '</h3><p class="sim-sub">' + esc(s.sub) + "</p>" +
        '<div class="sim-options">' + s.options.map(function (o) {
          var sel = state.answers[s.key] === o.v ? " selected" : "";
          return '<button type="button" class="sim-opt' + sel + '" data-v="' + esc(o.v) + '">' +
            "<b>" + esc(o.t) + "</b><span>" + esc(o.d) + "</span></button>";
        }).join("") + "</div>" +
        '<div class="sim-tip"><b>避坑提示</b>' + esc(s.tip) + "</div>" +
        '<div class="sim-nav">' +
        (state.step > 0 ? '<button type="button" class="btn ghost" id="simBack">上一步</button>' : "<span></span>") +
        '<span class="sim-hint">点选一项自动进入下一步</span></div></div>';
      root.querySelectorAll(".sim-opt").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.answers[s.key] = btn.dataset.v;
          btn.classList.add("picked");
          setTimeout(function () { state.step++; render(); }, reduced ? 0 : 260);
        });
      });
      var back = document.getElementById("simBack");
      if (back) back.addEventListener("click", function () { state.step--; render(); });
    } else if (state.step === STEPS.length) {
      root.innerHTML = head + '<div class="sim-stage sim-review">' +
        '<div class="sim-card3d"><div class="sim-card-inner"><div class="sim-card-face">' +
        "<span>DoorGo 模拟卡</span><b>" + esc(bank().name) + "</b><i class=\"num\">•••• •••• •••• 2027</i></div></div></div>" +
        '<h3 class="sim-title">模拟审核中</h3><p class="sim-sub" id="simReviewText">核对材料清单…</p>' +
        '<div class="sim-progress big"><span id="simReviewBar"></span></div></div>';
      var msgs = ["核对材料清单…", "评估职业与资金来源…", "匹配适合你的卡…"];
      var bar = document.getElementById("simReviewBar"), txt = document.getElementById("simReviewText");
      var i = 0, dur = reduced ? 60 : 2400, t0 = Date.now();
      var timer = setInterval(function () {
        var p = Math.min(1, (Date.now() - t0) / dur);
        bar.style.width = Math.round(p * 100) + "%";
        txt.textContent = msgs[Math.min(msgs.length - 1, Math.floor(p * msgs.length))];
        if (p >= 1) { clearInterval(timer); state.step++; render(); }
      }, 60);
    } else {
      var r = readiness(), b = bank();
      root.innerHTML = head + '<div class="sim-stage sim-result">' +
        '<div class="sim-score"><b class="num">' + r.score + '</b><span>准备度（模拟评估）</span></div>' +
        '<h3 class="sim-title">推荐路径：' + esc(b.name) + "</h3>" +
        '<p class="sim-sub">' + esc(b.desc) + " 目标卡：" + esc(b.card) + "。</p>" +
        '<ol class="sim-checklist">' +
        "<li>按清单备齐证件与住址证明</li>" +
        "<li>想好职业、收入与开户用途的说法，如实一致</li>" +
        "<li>开户成功后存入一笔，再申请信用卡</li>" +
        r.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") +
        "</ol>" +
        '<div class="sim-actions">' +
        '<a class="btn" href="/guide/' + esc(b.guide) + '">看' + esc(b.name) + "开户攻略</a>" +
        '<a class="btn ghost" href="/guide/' + esc(b.cardGuide) + '">看办卡攻略</a>' +
        '<a class="btn gold" href="#paid">攻略包 US$9.90</a>' +
        '<button type="button" class="btn ghost" id="simRestart">重新模拟</button></div>' +
        '<p class="sim-fine">模拟演示，不涉及真实开户，不收集不上传任何资料。政策以银行官方公示为准。</p></div>';
      document.getElementById("simRestart").addEventListener("click", function () {
        state = { step: 0, answers: {} }; render();
      });
    }
  }
  render();
})();
