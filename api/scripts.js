// 脚本已改为免费展示，导入链接由前端按公开仓库地址生成，本接口停用。
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(410).json({ error: '脚本已免费展示，请到站内脚本页一键导入' });
};
