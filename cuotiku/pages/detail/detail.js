const cards = require("../../data/cards.js");
const store = require("../../utils/store.js");
const { getMechClass, getRelatedCards } = require("../../utils/search.js");
const { latexToReadable } = require("../../utils/latex.js");

Page({
  data: {
    c: null,
    cardNo: "01",
    mechCls: "mech-route",
    mechLabel: "",
    fontLevel: 1,
    identity: "",
    fav: false,
    weak: false,
    mistake: null,
    mistakeStatus: "",
    mistakeTags: store.MISTAKE_TAGS,
    checks: {},
    checkedCount: 0,
    checkTotal: 0,
    checkPct: 0,
    allChecked: false,
    related: []
  },

  onLoad(options) {
    const id = (options && options.id) || (cards[0] && cards[0].id);
    this.cardId = id;
    this.loadCard(id);
  },

  onShow() {
    if (this.cardId) this.refreshState();
  },

  loadCard(id) {
    const c = cards.find((x) => x.id === id) || cards[0];
    if (!c) return;
    this.cardId = c.id;
    store.pushRecent(c.id);
    wx.setNavigationBarTitle({ title: c.title });
    this.setData({
      c,
      cardNo: String(c.id || "c01").replace(/^c/, "").padStart(2, "0"),
      mechCls: getMechClass(c.mechanism),
      mechLabel: store.mechLabel(c.mechanism),
      related: getRelatedCards(cards, c, 3)
    });
    this.refreshState();
  },

  refreshState() {
    const c = this.data.c;
    if (!c) return;
    const checksMap = store.checks()[c.id] || {};
    const total = (c.check && c.check.checklist && c.check.checklist.length) || 0;
    let checkedCount = 0;
    for (let i = 0; i < total; i++) {
      if (checksMap[i]) checkedCount++;
    }
    const mistake = store.getMistake(c.id);

    this.setData({
      fontLevel: store.fontLevel(),
      identity: store.identity(),
      fav: store.isFav(c.id),
      weak: store.isWeak(c.id),
      mistake,
      mistakeStatus: store.strikeStatusLabel(mistake),
      checks: checksMap,
      checkedCount,
      checkTotal: total,
      checkPct: total > 0 ? Math.round((checkedCount / total) * 100) : 0,
      allChecked: total > 0 && checkedCount === total
    });
  },

  vibrate() {
    try {
      wx.vibrateShort({ type: "light" });
    } catch (e) {
      // 模拟器兼容
    }
  },

  toggleMistake() {
    const c = this.data.c;
    if (!c) return;
    this.vibrate();
    if (this.data.mistake) {
      store.removeMistake(c.id);
      wx.showToast({ title: "已移出错题本", icon: "none" });
    } else {
      store.addMistake(c.id, store.MISTAKE_TAGS[0]);
      wx.showToast({ title: "已加入错题本，去考前自测 3 次过关", icon: "none" });
    }
    this.refreshState();
  },

  pickMistakeTag(e) {
    const tag = e.currentTarget.dataset.tag;
    const c = this.data.c;
    if (!c) return;
    this.vibrate();
    store.setMistakeTag(c.id, tag);
    this.refreshState();
  },

  reopenMistake() {
    const c = this.data.c;
    if (!c) return;
    this.vibrate();
    store.resetMistakeProgress(c.id);
    wx.showToast({ title: "已重置，可重新巩固", icon: "none" });
    this.refreshState();
  },

  toggleCheck(e) {
    const idx = Number(e.currentTarget.dataset.i);
    const c = this.data.c;
    if (!c) return;
    const nextVal = !this.data.checks[idx];
    store.setCheck(c.id, idx, nextVal);
    this.refreshState();
    if (this.data.allChecked && nextVal) {
      try { wx.vibrateShort({ type: "medium" }); } catch (err) {}
    } else {
      this.vibrate();
    }
  },

  scrollToLayer(e) {
    const id = e.currentTarget.dataset.target;
    if (!id || !wx.pageScrollTo) return;
    this.vibrate();
    wx.pageScrollTo({ selector: "#" + id, duration: 280 });
  },

  resetCheckList() {
    const c = this.data.c;
    if (!c) return;
    store.resetChecks(c.id);
    this.refreshState();
  },

  toggleFav() {
    const c = this.data.c;
    if (!c) return;
    this.vibrate();
    const fav = store.toggleFav(c.id);
    this.setData({ fav });
    wx.showToast({ title: fav ? "已收藏" : "已取消收藏", icon: "none" });
  },

  copyQuestion() {
    const c = this.data.c;
    if (!c) return;
    wx.setClipboardData({
      data: `【${c.grade} · ${c.title}】提问：${latexToReadable(c.question)}`,
      success() {
        wx.showToast({ title: "已复制提问句", icon: "none" });
      }
    });
  },

  copyAction() {
    const c = this.data.c;
    if (!c) return;
    wx.setClipboardData({
      data: `【${c.grade} · ${c.title}】今晚练习：${latexToReadable(c.action)}`,
      success() {
        wx.showToast({ title: "已复制练习内容", icon: "none" });
      }
    });
  },

  practiceThisCard() {
    const c = this.data.c;
    if (!c) return;
    const app = getApp();
    if (app && app.globalData) {
      app.globalData.pendingSelfCheckFilter = { scope: "single", cardId: c.id };
    }
    wx.switchTab({ url: "/pages/selfcheck/selfcheck" });
  },

  openRelated(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
  },

  onShareAppMessage() {
    const c = this.data.c;
    return {
      title: `错题精拆：${c ? c.title : "学数学不"}（先找最容易卡住的那一步）`,
      path: `/pages/detail/detail?id=${c ? c.id : "c01"}`
    };
  },

  onShareTimeline() {
    const c = this.data.c;
    return {
      title: c ? `${c.grade}数学易错卡：${c.title}` : "学数学不错题速查"
    };
  }
});
