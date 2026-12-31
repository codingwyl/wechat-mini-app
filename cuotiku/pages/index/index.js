const cards = require("../../data/cards.js");
const store = require("../../utils/store.js");
const {
  GRADES,
  GRADE_CHOICES,
  MECH_OPTIONS,
  getHotKeywords,
  searchCards
} = require("../../utils/search.js");

Page({
  data: {
    q: "",
    grades: GRADES,
    gradeChoices: GRADE_CHOICES,
    mechOptions: MECH_OPTIONS,
    grade: "全部",
    mech: "全部",
    hotKeywords: getHotKeywords("全部"),
    searchHint: "一次函数、绝对值、导数",
    list: [],
    total: cards.length,
    hasActiveFilter: false,

    identity: "",
    userGrade: "",
    fontLevel: 1,
    profileLabel: "选年级",
    weakCount: 0,

    // 首次进入轻浮层（不占首页正文空间）
    showOnboarding: false,
    draftIdentity: "parent",
    draftGrade: "",

    // 档案设置底部弹窗
    showProfileSheet: false
  },

  onLoad() {
    this.syncProfileState(true);
    if (!store.isSetupDone()) {
      this.setData({ showOnboarding: true });
    }
  },

  onShow() {
    this.syncProfileState(false);
  },

  syncProfileState(isInit) {
    const identity = store.identity();
    const userGrade = store.userGrade();
    const fontLevel = store.fontLevel();
    const counts = store.getOverviewCounts();

    let nextGrade = this.data.grade;
    if ((isInit || userGrade !== this._lastSavedGrade) && userGrade && GRADES.includes(userGrade)) {
      nextGrade = userGrade;
    }
    this._lastSavedGrade = userGrade;

    const idtText = identity === "parent" ? "家长" : identity === "student" ? "学生" : "";
    const gradeText = userGrade && userGrade !== "全部" ? userGrade : "";
    let profileLabel = "全年级";
    if (gradeText && idtText) profileLabel = `${gradeText}·${idtText}`;
    else if (gradeText) profileLabel = gradeText;
    else if (idtText) profileLabel = `${idtText}版`;

    const hotKeywords = getHotKeywords(nextGrade);
    this.setData({
      identity,
      userGrade,
      fontLevel,
      grade: nextGrade,
      hotKeywords,
      searchHint: hotKeywords.slice(0, 3).join("、"),
      profileLabel,
      weakCount: counts.weakCount,
      draftIdentity: identity || "parent",
      draftGrade: userGrade || ""
    });
    this.applyFilter();
  },

  applyFilter() {
    const { q, grade, mech } = this.data;
    const rawList = searchCards(cards, { q, grade, mech });
    const favSet = new Set(store.favs());
    const weakSet = new Set(store.weakIds());
    const mistakes = store.mistakesMap();

    const list = rawList.map((c) => {
      const m = mistakes[c.id];
      return {
        id: c.id,
        cardNo: String(c.id || "c01").replace(/^c/, "").padStart(2, "0"),
        title: c.title,
        grade: c.grade,
        chapter: c.chapter,
        mechCls: c.mechCls,
        mechLabel: c.mechLabel,
        signal: c.signal,
        isFav: favSet.has(c.id),
        isWeak: weakSet.has(c.id),
        mistakeLabel: m ? store.strikeStatusLabel(m) : "",
        mistakeMastered: Boolean(m && m.mastered)
      };
    });

    const hasActiveFilter = Boolean(q.trim() || grade !== "全部" || mech !== "全部");
    this.setData({ list, hasActiveFilter });
  },

  /* ========== 搜索与筛选 ========== */

  onInput(e) {
    this.setData({ q: e.detail.value });
    this.applyFilter();
  },

  clearQuery() {
    this.setData({ q: "" });
    this.applyFilter();
  },

  tapHotKeyword(e) {
    const kw = e.currentTarget.dataset.kw;
    const nextQ = this.data.q === kw ? "" : kw;
    this.setData({ q: nextQ });
    this.applyFilter();
  },

  pickGrade(e) {
    const grade = e.currentTarget.dataset.v;
    const hotKeywords = getHotKeywords(grade);
    this.setData({
      grade,
      hotKeywords,
      searchHint: hotKeywords.slice(0, 3).join("、")
    });
    this.applyFilter();
  },

  pickMech(e) {
    const mech = e.currentTarget.dataset.v;
    this.setData({ mech });
    this.applyFilter();
  },

  resetFilters() {
    const hotKeywords = getHotKeywords("全部");
    this.setData({
      q: "",
      grade: "全部",
      mech: "全部",
      hotKeywords,
      searchHint: hotKeywords.slice(0, 3).join("、")
    });
    this.applyFilter();
  },

  /* ========== 首次轻定档 & 档案切换弹窗 ========== */

  pickDraftIdentity(e) {
    this.setData({ draftIdentity: e.currentTarget.dataset.v });
  },

  pickDraftGrade(e) {
    const g = e.currentTarget.dataset.v;
    this.setData({ draftGrade: this.data.draftGrade === g ? "" : g });
  },

  confirmOnboarding() {
    const { draftIdentity, draftGrade } = this.data;
    const finalGrade = draftGrade || "全部";
    store.finishSetup(draftIdentity, finalGrade);
    this.setData({ showOnboarding: false, grade: finalGrade });
    this.syncProfileState(true);
    wx.showToast({
      title: finalGrade === "全部" ? "已保存设置" : `已切换至${finalGrade}`,
      icon: "none"
    });
  },

  skipOnboarding() {
    store.finishSetup("", "全部");
    this.setData({ showOnboarding: false });
    this.syncProfileState(false);
  },

  openProfileSheet() {
    this.setData({
      showProfileSheet: true,
      draftIdentity: this.data.identity || "parent",
      draftGrade: this.data.userGrade || "全部"
    });
  },

  closeProfileSheet() {
    this.setData({ showProfileSheet: false });
  },

  stopBubble() {},

  saveProfileSheet() {
    const { draftIdentity, draftGrade } = this.data;
    const finalGrade = draftGrade || "全部";
    store.finishSetup(draftIdentity, finalGrade);
    this.setData({ showProfileSheet: false, grade: finalGrade });
    this.syncProfileState(true);
  },

  pickSheetFont(e) {
    const lv = Number(e.currentTarget.dataset.lv);
    store.setFontLevel(lv);
    this.setData({ fontLevel: lv });
  },

  /* ========== 导航 ========== */

  openCard(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
  },

  openGuide() {
    this.setData({ showOnboarding: false });
    wx.navigateTo({ url: "/pages/guide/guide" });
  },

  goSelfCheckBento() {
    const app = getApp();
    if (app && app.globalData && this.data.weakCount > 0) {
      app.globalData.pendingSelfCheckFilter = { scope: "weak" };
    }
    wx.switchTab({ url: "/pages/selfcheck/selfcheck" });
  },

  goParentBento() {
    wx.switchTab({ url: "/pages/parent/parent" });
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
