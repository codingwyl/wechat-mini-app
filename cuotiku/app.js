// 学数学不错题速查库 v1.2.0 公众版
// AppID: wxf3c6a61d6e78cbc2（学数学不错题速查，备案平台审核中）
// 云开发环境: math-mistake-prod（小程序成长计划：云开发免费6个月、混元1亿Token、生图10万张）
App({
  globalData: { brand: "学数学不", version: "1.2.0", dataVersion: "2026.12.31", cloudEnv: "math-mistake-prod" },
  onLaunch() {
    try {
      const t = wx.getSystemInfoSync().theme;
      this.globalData.theme = t || "light";
    } catch (e) {
      this.globalData.theme = "light";
    }
    // 云开发初始化（容错：失败不影响本地速查/收藏/自查等全部本地功能）
    try {
      if (wx.cloud) {
        wx.cloud.init({ env: "math-mistake-prod", traceUser: true });
        this.globalData.cloudReady = true;
      }
    } catch (e) {
      console.warn("cloud init failed, local mode", e);
      this.globalData.cloudReady = false;
    }
  },
  onError(e) { console.error("app error", e); }
});
