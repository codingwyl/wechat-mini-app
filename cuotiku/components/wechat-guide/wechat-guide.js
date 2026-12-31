Component({
  options: {
    styleIsolation: "apply-shared"
  },

  properties: {
    kicker: {
      type: String,
      value: "公众号 · 学数学不"
    },
    title: {
      type: String,
      value: "想看完整例题拆解和试卷分析？"
    },
    desc: {
      type: String,
      value: "微信搜一搜公众号「学数学不」，免费读初高中数学解题方法长文、期中期末试卷精讲与家庭复盘指南。"
    },
    showOfficial: {
      type: Boolean,
      value: false
    }
  },

  methods: {
    copyAccount() {
      wx.setClipboardData({
        data: "学数学不",
        success() {
          wx.showToast({
            title: "已复制「学数学不」，去微信顶部搜索关注",
            icon: "none",
            duration: 2400
          });
        }
      });
    }
  }
});
