---
version: alpha
name: DoorGo
description: 港澳开户与香港信用卡攻略站。Apple 式大玻璃、光晕底、大字留白，深松绿加金色点缀，11 家银行各用品牌色区分。
colors:
  ink: "#1d1d1f"
  ink-soft: "#333336"
  muted: "#6e6e73"
  faint: "#98989f"
  paper: "#f5f5f7"
  paper-top: "#fbfbfd"
  paper-bottom: "#eef1f4"
  paper-white: "#f8faf9"
  pine: "#06392f"
  pine2: "#0a7a63"
  gold: "#a87e1f"
  gold2: "#c99b2e"
  gold-pale: "#f2d98c"
  red: "#c93a2e"
  line: "rgba(60,60,67,.14)"
  glass: "rgba(255,255,255,.55)"
  glass-strong: "rgba(255,255,255,.72)"
  glass-edge: "rgba(255,255,255,.75)"
  banks:
    hsbc: "#db0011"
    hangseng: "#008a4b"
    boc: "#a6192e"
    za: "#6c3ce9"
    sc: "#0072aa"
    citic: "#c8102e"
    ccb: "#005baa"
    welab: "#ff7a00"
    pao: "#f26522"
    ant: "#1677ff"
    mox: "#111111"
typography:
  hero:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "clamp(40px, 6.4vw, 76px)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  section:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "clamp(32px, 4.6vw, 48px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  card-title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "19.5px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.012em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.65
  small:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  sm: "14px"
  md: "22px"
  lg: "32px"
  full: "999px"
spacing:
  unit: "4px"
  container: "1120px"
  gutter: "22px"
  card-gap: "20px"
  section: "84px"
motion:
  spring:
    duration: "450ms"
    timingFunction: "cubic-bezier(.32,.72,.24,1)"
  press:
    duration: "200ms"
    timingFunction: "cubic-bezier(.32,.72,.24,1)"
components:
  nav:
    backgroundColor: "{colors.glass}"
    rounded: "{rounded.full}"
    height: "58px"
  button-primary:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.full}"
    height: "46px"
    padding: "12px 24px"
  card:
    backgroundColor: "{colors.glass}"
    rounded: "{rounded.md}"
    padding: "28px"
  door:
    backgroundColor: "{colors.glass}"
    rounded: "{rounded.lg}"
    padding: "32px"
---

# DoorGo 设计规范

改任何页面前先读本文件。取值以 `styles.css` 的 `:root` token 为准，本文件是给人和 AI 的长期说明；两者冲突时先核对线上成品，再同步更新两边。

## Overview

DoorGo 是港澳开户、香港信用卡攻略站，面向内地用户。气质是 Apple 式高级感：浅色光晕底、毛玻璃层叠、高光描边、大圆角、大字留白。深松绿是品牌主色，金色只做点缀（付费、锁定、芯片质感），不做大面积底色。

首页只留四块：Hero、银行墙、精选攻略、攻略包。不要往首页加新板块。脚本免费展示，首页只露一个入口，脚本页按签到任务、抓取合集、功能增强、去广告四分类。

## Colors

- 正文墨色 `#1d1d1f`，次级文字 `#6e6e73`，弱提示 `#98989f`。纯白不用，白色一律带微调的近白 `#f8faf9`。
- 主色深松绿 `#06392f` 用于主按钮、导航 CTA；亮一档的 `#0a7a63` 用于链接、图标、hover 和焦点环。
- 金色 `#a87e1f` / `#c99b2e` 只出现在付费与锁定状态、银行卡芯片。红色 `#c93a2e` 只用于警示。
- 11 家银行各有品牌色（见 frontmatter `colors.banks`），通过 `--bank` 变量注入卡面、标签、指标数字和行首色条。只用颜色和文字字标区分银行，不用银行 logo。新增银行先在 `app.js` 的 `BANKS` 里登记品牌色，再谈版式。
- 背景是固定光晕层：薄荷、浅蓝、暖金三团径向光晕压在 `#fbfbfd` 到 `#eef1f4` 的纵向渐变上。玻璃后面必须有东西可透，不要把背景改成纯色。

## Typography

- 全站一个无衬线字体栈：系统字体优先，中文走 PingFang SC / 微软雅黑。不引入网络字体，不用衬线，不用等宽字体排价格和数字；数字用 `font-variant-numeric: tabular-nums`。
- Hero 标题 `clamp(40px, 6.4vw, 76px)`，板块标题 `clamp(32px, 4.6vw, 48px)`，字距收紧到 `-0.025em`。
- 正文行高 1.65。卡片标题 19.5px / 700，卡片正文 14.5px 次级色，元信息 13px 弱提示色。
- 标题直接说清内容，不在标题上方加小标签、眉题或装饰徽章；不用中点串联的短语，用完整短句断句。

## Layout

- 内容容器最大 1120px，两侧各留 22px。板块上下内边距 84px，卡片间距 20px，间距全部落在 4px 刻度上。
- 攻略卡三列网格，文章分三档卡型（主推大卡、标准卡、紧凑行），不要所有文章长一个样。
- 银行墙桌面四列，900px 以下三列，560px 以下两列。断点只有 900 / 760 / 560 三个，不要新加。
- 页面主次分明：一屏一个重点。宁可留白，不要把信息塞满。

## Elevation & Depth

- 玻璃材质三档：标准 `rgba(255,255,255,.55)` 加 `blur(22px) saturate(180%)`，强档 `.72`，轻档 `blur(12px) saturate(160%)`。高光描边靠 inset 阴影模拟，不用实线边框硬描。
- 玻璃只用在导航、Hero 入口卡、攻略卡、筛选胶囊和模拟器框。不要把玻璃扩散到正文段落和长文阅读区，阅读区保持干净底色。
- 阴影柔和带蓝灰调 `rgba(31,38,60,…)`，不用纯黑阴影。hover 只加深阴影或轻微上浮，不做夸张抬升。

## Shapes

- 圆角三档：14 / 22 / 32px，胶囊形元素用 999px。导航、按钮、筛选、搜索框都是胶囊形。
- 银行卡面比例 1.586，品牌色 150 度渐变压暗，左上角字标加金色芯片。

## Motion & Micro-interaction

- 动效曲线统一弹簧 `cubic-bezier(.32,.72,.24,1)`，卡片过渡 450ms，按压反馈 200ms 且 `scale(.96)`。
- 动画只动 `transform` 和 `opacity`。尊重 `prefers-reduced-motion`，内容默认可见，不靠滚动触发才显示。

## Voice & Content Strategy

- 文案是成品口径：不出现“复核更新”这类内部日志措辞，不写给自己看的备注。
- 关键数字徽章只写攻略标题和正文已有的口径，不新编政策数字。价格、费率、回赠比例改动前先核官方条款。
- 攻略包 US$9.90 付费，脚本免费。改口径时旧入口、旧定价、旧文案一次清干净，不留残留。

## Components

- 悬浮玻璃导航：sticky，距顶 14px，胶囊形，高 58px，品牌名比菜单链接更醒目，右侧一个深松绿 CTA。
- Hero：居中大标题加一到两行说明，下面两张玻璃入口卡（开户、信用卡），再下面数据条。不要左右分栏模板，不要在 Hero 底部堆 KPI 条。
- 筛选胶囊：玻璃底，选中态墨色底近白字。搜索框同为胶囊玻璃。
- 攻略卡：玻璃轻档，分类小字用亮松绿，底部元信息用细线分隔。付费锁定徽章金色底纹。
- 模拟器：手机框内逐家真实流程，银行品牌色通过 `--sim-bank` 注入进度条、按钮和卡面。纯前端，不收集资料。
- 焦点态：2px 亮松绿描边加 3px offset，键盘可达。

## Do's and Don'ts

- Do：改页面前读本文件，颜色间距只用 token，新增颜色先登记 token 再使用。
- Do：交付前逐页验收对齐、层级、银行区分度、文案措辞，成品才给人看。
- Don't：不要纯白底、纯黑阴影、米色加陶土色、深色底加霓虹紫这类 AI 模板配色。
- Don't：不要标题上方的小标签、装饰徽章、01/02 编号、假数据条。
- Don't：不要嵌套卡片套卡片，分组用留白和细线。
- Don't：不要为了炫技加全站玻璃、重动画或新字体。高级感来自克制和一致。
