// 脚本展示目录（免费展示，导入链接由 app.js 按仓库地址生成）
// 数据源：leosky99/qx-scripts 仓库文件清单，2026-12-22 整理
var SCRIPTS = [
 {id:"all-capture",name:"签到抓取合集",cat:"capture",type:"重写引用",file:"all-capture.snippet",updated:"2026-12-22",desc:"12 家 App/小程序签到凭证一次抓齐：QQ音乐、一点万象、PingMe、WeTalk、海底捞、联通、扫描全能王、名创优品、网易云、拼多多果园、WPS、高德。"},
 {id:"leo-tasks",name:"签到任务合集",cat:"task",type:"任务库",file:"leo-tasks.json",updated:"2026-12-22",desc:"在用签到任务定时合集，导入后按任务时间自动执行，结果通知到手机。"},
 {id:"qqmusic-capture",name:"QQ音乐抓取",cat:"capture",type:"重写引用",file:"qqmusic-capture.snippet",updated:"2026-12-22",desc:"抓取 QQ 音乐签到凭证，配合任务库自动签到领成长值。"},
 {id:"ikea-capture",name:"宜家抓取",cat:"capture",type:"重写引用",file:"ikea_capture.js",updated:"2026-12-22",desc:"抓取宜家会员凭证，配合云端脚本每日自动签到。"},
 {id:"tf-monitor",name:"TestFlight 名额监控",cat:"task",type:"任务库",file:"tf-monitor-tasks.json",updated:"2026-12-22",desc:"监控 TestFlight 测试名额开放，有空位第一时间通知。"},
 {id:"gh-radar",name:"GitHub 更新雷达",cat:"task",type:"任务库",file:"gh-radar-tasks.json",updated:"2026-12-22",desc:"盯 GitHub 仓库版本更新，新版本发布自动提醒。"},
 {id:"taobao",name:"淘宝功能增强",cat:"enhance",type:"重写引用",file:"taobao.snippet",updated:"2026-12-22",desc:"淘宝界面净化与功能增强，保留闪购入口。由 Loon 插件转换。"},
 {id:"freshippo",name:"盒马功能增强",cat:"enhance",type:"重写引用",file:"freshippo.snippet",updated:"2026-12-22",desc:"盒马界面净化与功能增强。由 Loon 插件转换。"},
 {id:"fliggy",name:"飞猪去广告",cat:"adblock",type:"重写引用",file:"fliggy.snippet",updated:"2026-12-22",desc:"移除飞猪开屏、猜你喜欢与推广位，精简酒店/机票/火车票页面。由 Loon 插件转换，作者杏九。"},
 {id:"ctrip",name:"携程去开屏",cat:"adblock",type:"重写引用",file:"ctrip-no-splash.snippet",updated:"2026-12-22",desc:"携程启动去开屏广告，打开即用。由 Loon 插件转换。"},
 {id:"xingyifu",name:"星驿付去广告",cat:"adblock",type:"重写引用",file:"xingyifu.snippet",updated:"2026-12-22",desc:"移除星驿付开屏、首页横幅、弹窗与推广。由 Loon 规则转换。"},
 {id:"xingyimishu",name:"星驿秘书去广告",cat:"adblock",type:"重写引用",file:"xingyimishu.snippet",updated:"2026-12-22",desc:"移除星驿秘书开屏、系统公告及弹窗。由 Loon 规则转换。"}
];
var SCRIPT_CATS = {all:"全部",task:"签到任务",capture:"抓取合集",enhance:"功能增强",adblock:"去广告"};
