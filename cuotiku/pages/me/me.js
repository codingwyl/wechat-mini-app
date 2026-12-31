const cards = require("../../data/cards.js");
const store = require("../../utils/store.js");
const { GRADE_CHOICES, getMechClass } = require("../../utils/search.js");

const cardById = {};
cards.forEach((c) => {
  cardById[c.id] = c;
});

Page({
  data: {
    fontLevel: 1,
    identity: "",
    identityLabel: "设置身份",
    userGrade: "全部",
    gradeChoices: GRADE_CHOICES,

    counts: {
      activeMistakes: 0,
      masteredMistakes: 0,
      totalMistakes: 0,
      weakCount: 0,
      favCount: 0,
      recentCount: 0
    },
    todayChecked: 0,

    profile: {
      total: 0,
      rows: [],
      topMech: "",
      topLabel: "",
      topCount: 0,
      topTip: ""
    },

    activeTab: "mistakes",
    mistakeFilter: "active",
    displayList: [],

    showSheet: false,
    draftIdentity: "parent",
    draftGrade: "全部"
  },

  onShow() {
    this.refreshAll();
  },

  refreshAll() {
    const identity = store.identity();
    const userGrade = store.userGrade() || "全部";
    const fontLevel = store.fontLevel();
    const counts = store.getOverviewCounts();
    const stats = store.selfCheckStats();
    const profile = store.getMechanismProfile(cards);

    const identityLabel =
      identity === "parent" ? "家长伴学" : identity === "student" ? "学生自测" : "点此设置";

    this.setData({
      fontLevel,
      identity,
      identityLabel,
      userGrade,
      counts,
      todayChecked: stats.todayChecked || 0,
      profile
    });
    this.refreshDisplayList();
  },

  refreshDisplayList() {
    const { activeTab, mistakeFilter } = this.data;
    const mistakes = store.mistakesMap();
    const weakSet = new Set(store.weakIds());
    let ids = [];

    if (activeTab === "mistakes") {
      ids = store.mistakeIds(mistakeFilter);
    } else if (activeTab === "weak") {
      ids = store.weakIds();
    } else if (activeTab === "favs") {
      ids = store.favs();
    } else {
      ids = store.recents();
    }

    const displayList = ids
      .map((id) => cardById[id])
      .filter(Boolean)
      .map((c) => {
        const m = mistakes[c.id];
        return {
          id: c.id,
          title: c.title,
          grade: c.grade,
          chapter: c.chapter,
          mechLabel: store.mechLabel(c.mechanism),
          mechCls: getMechClass(c.mechanism),
          breakpoint: c.route.breakpoint,
          isWeak: weakSet.has(c.id),
          mistakeTag: m ? m.tag : "",
          mastered: Boolean(m && m.mastered),
          mistakeLabel: m ? store.strikeStatusLabel(m) : ""
        };
      });

    this.setData({ displayList });
  },

  pickTab(e) {
    this.setData({ activeTab: e.currentTarget.dataset.tab });
    this.refreshDisplayList();
  },

  pickMistakeFilter(e) {
    this.setData({ mistakeFilter: e.currentTarget.dataset.f });
    this.refreshDisplayList();
  },

  pickFont(e) {
    const lv = Number(e.currentTarget.dataset.lv);
    store.setFontLevel(lv);
    this.setData({ fontLevel: lv });
    wx.showToast({ title: `已切换为${store.fontLevelLabel(lv)}`, icon: "none" });
  },

  openSheet() {
    this.setData({
      showSheet: true,
      draftIdentity: this.data.identity || "parent",
      draftGrade: this.data.userGrade || "全部"
    });
  },

  closeSheet() {
    this.setData({ showSheet: false });
  },

  stopBubble() {},

  pickDraftIdentity(e) {
    this.setData({ draftIdentity: e.currentTarget.dataset.v });
  },

  pickDraftGrade(e) {
    this.setData({ draftGrade: e.currentTarget.dataset.v });
  },

  saveSheet() {
    store.finishSetup(this.data.draftIdentity, this.data.draftGrade || "全部");
    this.setData({ showSheet: false });
    this.refreshAll();
    wx.showToast({ title: "已保存设置", icon: "none" });
  },

  openCard(e) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${e.currentTarget.dataset.id}` });
  },

  drillScope(e) {
    const scope = e.currentTarget.dataset.scope;
    const app = getApp();
    if (app && app.globalData) {
      app.globalData.pendingSelfCheckFilter = { scope };
    }
    wx.switchTab({ url: "/pages/selfcheck/selfcheck" });
  },

  drillMech(e) {
    const mech = e.currentTarget.dataset.mech;
    const count = Number(e.currentTarget.dataset.count || 0);
    if (!count) return;
    const app = getApp();
    if (app && app.globalData) {
      app.globalData.pendingSelfCheckFilter = { scope: "mech", mech };
    }
    wx.switchTab({ url: "/pages/selfcheck/selfcheck" });
  },

  goIndex() {
    wx.switchTab({ url: "/pages/index/index" });
  },

  goGuide() {
    wx.navigateTo({ url: "/pages/guide/guide" });
  },

  goAbout() {
    wx.navigateTo({ url: "/pages/about/about" });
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
  }
});
