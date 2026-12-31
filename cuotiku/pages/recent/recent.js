const cards = require("../../data/cards.js");
const store = require("../../utils/store.js");
const { getMechClass } = require("../../utils/search.js");

Page({
  data: { fontLevel: 1, list: [] },
  onShow() {
    const ids = store.recents();
    const list = ids
      .map((id) => cards.find((c) => c.id === id))
      .filter(Boolean)
      .map((c) => Object.assign({}, c, { mechCls: getMechClass(c.mechanism), mechLabel: store.mechLabel(c.mechanism) }));
    this.setData({ fontLevel: store.fontLevel(), list });
  },
  open(e) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${e.currentTarget.dataset.id}` });
  }
});
