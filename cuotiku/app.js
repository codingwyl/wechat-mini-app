// 学数学不错题速查库 v1.1.0 公众版
App({globalData:{brand:"学数学不",version:"1.2.0",dataVersion:"2026.12.31"},
 onLaunch(){try{const t=wx.getSystemInfoSync().theme;this.globalData.theme=t||"light"}catch(e){this.globalData.theme="light"}},
 onError(e){console.error("app error",e)}})
