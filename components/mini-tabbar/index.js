Component({
  properties: {
    current: String,
  },
  data: {
    items: [
      { key: 'home', label: '首页', url: '/pages/home/index' },
      { key: 'library', label: '资料库', url: '/pages/library/index' },
      { key: 'me', label: '我的', url: '/pages/me/index' },
    ],
  },
  methods: {
    handleTap(event) {
      const url = event.currentTarget.dataset.url;
      wx.reLaunch({ url });
    },
  },
});