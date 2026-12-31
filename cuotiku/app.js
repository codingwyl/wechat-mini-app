// 学数学不错题速查库 v1.5.0（纯本地零成本版 · 预留云同步接口）
// AppID: wxf3c6a61d6e78cbc2（备案审核中，不改 AppID）
const cloudAdapter = require("./utils/cloud-adapter.js");

App({
  globalData: {
    brand: "学数学不",
    officialAccount: "学数学不",
    version: "1.5.0",
    dataVersion: "2026.12.31",
    cloudEnv: "math-mistake-prod",
    cloudEnabled: false,
    theme: "light",
    pendingSelfCheckFilter: null
  },

  onLaunch() {
    try {
      const info = wx.getAppBaseInfo ? wx.getAppBaseInfo() : wx.getSystemInfoSync();
      this.globalData.theme = info.theme || "light";
    } catch (e) {
      this.globalData.theme = "light";
    }
    cloudAdapter.initIfEnabled(this.globalData);
  },

  onThemeChange(res) {
    this.globalData.theme = (res && res.theme) || "light";
  },

  onError(e) {
    console.error("[cuotiku app error]", e);
  }
});
