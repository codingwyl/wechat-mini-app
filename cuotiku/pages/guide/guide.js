const store = require("../../utils/store.js");

Page({
  data: {
    fontLevel: 1
  },

  onShow() {
    this.setData({ fontLevel: store.fontLevel() });
  },

  goIndex() {
    wx.switchTab({ url: "/pages/index/index" });
  },

  goParent() {
    wx.switchTab({ url: "/pages/parent/parent" });
  },

  goSelfCheck() {
    wx.switchTab({ url: "/pages/selfcheck/selfcheck" });
  },

  onShareAppMessage() {
    return {
      title: "初高中数学错题怎么复盘才有效？3分钟看懂三步找断点",
      path: "/pages/guide/guide"
    };
  }
});
