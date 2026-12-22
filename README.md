# DoorGo

港澳开户、香港信用卡攻略 + Quantumult X 脚本工具站。部署于 Vercel（getdoorgo.vercel.app），无构建步骤，纯静态 + Serverless 函数。

## 结构

| 文件 | 职责 |
|---|---|
| `index.html` | 视图骨架（首页四块 / 攻略库 / 开户模拟 / 脚本展示，hash 路由） |
| `styles.css` | 全部样式（Liquid Glass 大玻璃）。设计 token 在 `:root`：玻璃材质（--glass/--blur/高光描边）、圆角三档 14/22/32、系统字体栈 |
| `app.js` | 视图路由、银行墙、精选/攻略库三档卡、脚本分类展示与免费导入链接生成 |
| `guides-data.js` | 攻略基础内容库（38 篇中的原始层） |
| `content-revisions.js` | 内容更新层（叠加在基础库上） |
| `content-deep-a.js` / `content-deep-b.js` | 逐篇深化补充块（机制/算例/适合人群/避坑/官方来源） |
| `content-2027.js` | 2027 框架层：撤占位、年份更新、合并深化块。加载顺序最后 |
| `scripts-data.js` | 脚本展示目录（分类：签到任务/抓取合集/功能增强/去广告；免费导入） |
| `simulator.js` | 开户模拟器 v2（手机框真实 App 表单页：欢迎→选银行→目标→证件→个人资料→住址→职业收入→开户用途多选→税务居民→确认→审核→结果；纯前端演示不收集不上传，示例值仅本地） |
| `terms.html` | 退款与隐私条款 |
| `api/guide.js` | 文章 SSR（/guide/<id>）：SEO、目录、相关推荐、付费购买按钮 |
| `api/download.js` | 攻略包 PDF 下载：Stripe 核验 + 金额校验 + 30 天时效 |
| `api/scripts.js` | 已停用（脚本免费展示，接口返回 410） |
| `sitemap.xml` | 由 GUIDES 清单生成，新增文章后需重新生成 |

## 维护

- 改文章：优先在深化层/2027 层叠加，不直接改基础库（保留历史对照）。
- 新增脚本：`scripts-data.js` 加一条（cat: task/capture/enhance/adblock），导入链接由 app.js 按仓库地址自动生成。脚本不售卖（2026-12-22 Leo 定版）。
- 攻略包改价：同步 `api/download.js` 的 `GUIDE_AMOUNT_CENTS` 环境变量（默认 990）。
- 统计：注册 Plausible/Umami 后取消 `index.html` 里统计脚本的注释。
- 环境变量（Vercel）：`STRIPE_SECRET_KEY`、`PDF_URL`，见 `STRIPE-SETUP.md`。密钥只存环境变量，禁止写进仓库。

## 设计约定

高级化定版（2026-12-22）：首页只回答「内地人开港卡第一步做什么」——Hero 一句主张+主 CTA、银行墙、精选攻略、攻略包横幅；脚本/攻略库/模拟器为独立视图。玻璃只留悬浮导航、Hero、模拟器框，光晕降噪为一团；其余实色白卡+细边框+留白。银行身份系统：品牌色+字标+CSS 卡面（只用颜色不用 logo），攻略卡三档（头条/标准/列表行）带关键数字徽章与来源/复核日期，模拟器主题色随所选银行切换，移动端不套手机框。弹簧曲线 cubic-bezier(.32,.72,.24,1)，尊重 prefers-reduced-motion，不用 emoji 图标/英文 eyebrow/廉价渐变，无占位无待定价。
