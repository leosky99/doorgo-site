# DoorGo

港澳开户、香港信用卡攻略 + Quantumult X 脚本工具站。部署于 Vercel（getdoorgo.vercel.app），无构建步骤，纯静态 + Serverless 函数。

## 结构

| 文件 | 职责 |
|---|---|
| `index.html` | 首页骨架（Hero 双入口 / 攻略库 / 脚本付费墙 / 攻略包 / FAQ） |
| `styles.css` | 全部样式（Liquid Glass 大玻璃）。设计 token 在 `:root`：玻璃材质（--glass/--blur/高光描边）、圆角三档 14/22/32、系统字体栈 |
| `app.js` | 首页渲染：攻略筛选搜索、脚本目录与解锁、滚动动效 |
| `guides-data.js` | 攻略基础内容库（38 篇中的原始层） |
| `content-revisions.js` | 内容更新层（叠加在基础库上） |
| `content-deep-a.js` / `content-deep-b.js` | 逐篇深化补充块（机制/算例/适合人群/避坑/官方来源） |
| `content-2027.js` | 2027 框架层：撤占位、年份更新、合并深化块。加载顺序最后 |
| `scripts-data.js` | 脚本公开目录（名称/用途/分类；导入链接不在前端） |
| `simulator.js` | 开户模拟器 v2（手机框真实 App 表单页：欢迎→选银行→目标→证件→个人资料→住址→职业收入→开户用途多选→税务居民→确认→审核→结果；纯前端演示不收集不上传，示例值仅本地） |
| `terms.html` | 退款与隐私条款 |
| `api/guide.js` | 文章 SSR（/guide/<id>）：SEO、目录、相关推荐、付费购买按钮 |
| `api/download.js` | 攻略包 PDF 下载：Stripe 核验 + 金额校验 + 30 天时效 |
| `api/scripts.js` | 脚本解锁：Stripe 核验后发放一键导入链接 |
| `sitemap.xml` | 由 GUIDES 清单生成，新增文章后需重新生成 |

## 维护

- 改文章：优先在深化层/2027 层叠加，不直接改基础库（保留历史对照）。
- 新增脚本：`scripts-data.js` 加公开卡片，`api/scripts.js` 的 CATALOG 加发放条目，两处 id 保持一致。
- 脚本定价后：在 Vercel 设 `SCRIPTS_AMOUNT_CENTS`（+可选 `SCRIPTS_CURRENCY`，默认 usd），解锁接口即启用金额校验，防止攻略包订单解锁脚本。
- 攻略包改价：同步 `api/download.js` 的 `GUIDE_AMOUNT_CENTS` 环境变量（默认 990）。
- 统计：注册 Plausible/Umami 后取消 `index.html` 里统计脚本的注释。
- 环境变量（Vercel）：`STRIPE_SECRET_KEY`、`PDF_URL`，见 `STRIPE-SETUP.md`。密钥只存环境变量，禁止写进仓库。

## 设计约定

Apple 式 Liquid Glass 大玻璃（2026-12-22 Leo 定版，取代墨绿米白防伪纹版）：浅灰底 + 环境光晕（薄荷/天蓝/暖金 radial，fixed 不滚动），悬浮胶囊毛玻璃导航，卡片/按钮/页脚统一玻璃材质（backdrop blur+saturate、半透明白、高光描边 inset highlight、柔和大阴影），大圆角 14/22/32，系统字体（SF/PingFang）大字细字重紧字距，品牌深绿只作强调色、金色只作点缀。弹簧曲线 cubic-bezier(.32,.72,.24,1)；移动端降模糊半径保帧率；无 backdrop-filter 时降级为近实色；尊重 `prefers-reduced-motion`。不用 emoji 图标、英文 eyebrow、廉价渐变。
