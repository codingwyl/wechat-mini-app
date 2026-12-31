const store = require("../../utils/store.js");

Page({
  data: {
    fontLevel: 1,
    version: "1.4.0"
  },

  onLoad() {
    const app = getApp();
    if (app && app.globalData && app.globalData.version) {
      this.setData({ version: app.globalData.version });
    }
  },

  onShow() {
    this.setData({ fontLevel: store.fontLevel() });
  },

  goGuide() {
    wx.navigateTo({ url: "/pages/guide/guide" });
  },

  goPrivacy() {
    wx.navigateTo({ url: "/pages/privacy/privacy" });
  },

  goTerms() {
    wx.navigateTo({ url: "/pages/terms/terms" });
  },

  onShareAppMessage() {
    return {
      title: "学数学不错题速查：初一至高三 92 道高频易错题型",
      path: "/pages/index/index"
    };
  },

  onShareTimeline() {
    return {
      title: "初高中数学错题速查：粗心只是现象，先找最容易卡住的那一步"
    };
  }
});
