const cards = require("../../data/cards.js");
const store = require("../../utils/store.js");
const { GRADES, getChaptersForGrade, searchCards } = require("../../utils/search.js");
const { latexToReadable } = require("../../utils/latex.js");

Page({
  data: {
    fontLevel: 1,
    viewMode: "card",
    showSop: false,
    q: "",
    grades: GRADES,
    grade: "全部",
    chapters: ["全部"],
    chapter: "全部",
    list: [],
    cardIdx: 0,
    cur: null,
    curNo: "01",
    showHintAnswer: false,
    teleStyle: ""
  },

  onLoad() {
    const savedGrade = store.userGrade();
    this._lastSavedGrade = savedGrade;
    const grade = savedGrade && GRADES.includes(savedGrade) ? savedGrade : "全部";
    this.setData({
      grade,
      viewMode: store.parentViewMode(),
      chapters: getChaptersForGrade(cards, grade)
    });
    this.applyFilter();
  },

  onShow() {
    const savedGrade = store.userGrade();
    this.setData({ fontLevel: store.fontLevel() });
    if (savedGrade !== this._lastSavedGrade) {
      this._lastSavedGrade = savedGrade;
      const grade = savedGrade && GRADES.includes(savedGrade) ? savedGrade : "全部";
      this.setData({
        grade,
        chapters: getChaptersForGrade(cards, grade),
        chapter: "全部"
      });
      this.applyFilter();
    }
  },

  applyFilter() {
    const { q, grade, chapter } = this.data;
    const list = searchCards(cards, { q, grade, chapter });
    const first = list[0] || null;
    this.setData({
      list,
      cardIdx: 0,
      cur: first,
      curNo: first ? String(first.id || "c01").replace(/^c/, "").padStart(2, "0") : "01",
      showHintAnswer: false,
      teleStyle: ""
    });
  },

  switchMode(e) {
    const mode = e.currentTarget.dataset.mode;
    store.setParentViewMode(mode);
    this.setData({ viewMode: mode });
  },

  toggleSop() {
    this.setData({ showSop: !this.data.showSop });
  },

  onInput(e) {
    this.setData({ q: e.detail.value });
    this.applyFilter();
  },

  clearQuery() {
    this.setData({ q: "" });
    this.applyFilter();
  },

  pickGrade(e) {
    const grade = e.currentTarget.dataset.v;
    const chapters = getChaptersForGrade(cards, grade);
    this.setData({ grade, chapters, chapter: "全部" });
    this.applyFilter();
  },

  pickChapter(e) {
    this.setData({ chapter: e.currentTarget.dataset.v });
    this.applyFilter();
  },

  resetAll() {
    this.setData({
      q: "",
      grade: "全部",
      chapters: getChaptersForGrade(cards, "全部"),
      chapter: "全部"
    });
    this.applyFilter();
  },

  setCardByIdx(nextIdx) {
    const item = this.data.list[nextIdx] || null;
    this.setData({
      cardIdx: nextIdx,
      cur: item,
      curNo: item ? String(item.id || "c01").replace(/^c/, "").padStart(2, "0") : "01",
      showHintAnswer: false,
      teleStyle: ""
    });
  },

  prevCard() {
    const { cardIdx, list } = this.data;
    if (!list.length) return;
    try { wx.vibrateShort({ type: "light" }); } catch (e) {}
    this.setCardByIdx(cardIdx > 0 ? cardIdx - 1 : list.length - 1);
  },

  nextCard() {
    const { cardIdx, list } = this.data;
    if (!list.length) return;
    try { wx.vibrateShort({ type: "light" }); } catch (e) {}
    this.setCardByIdx((cardIdx + 1) % list.length);
  },

  randomCard() {
    const { cardIdx, list } = this.data;
    if (list.length <= 1) return;
    let nextIdx = cardIdx;
    while (nextIdx === cardIdx) {
      nextIdx = Math.floor(Math.random() * list.length);
    }
    try { wx.vibrateShort({ type: "light" }); } catch (e) {}
    this.setCardByIdx(nextIdx);
  },

  onTeleTouchStart(e) {
    if (!e.touches || !e.touches.length) return;
    const t = e.touches[0];
    this._pTouch = { startX: t.clientX, startY: t.clientY, axis: null, dx: 0 };
  },

  onTeleTouchMove(e) {
    if (!this._pTouch || !e.touches || !e.touches.length) return;
    const t = e.touches[0];
    const dx = t.clientX - this._pTouch.startX;
    const dy = t.clientY - this._pTouch.startY;
    if (!this._pTouch.axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      this._pTouch.axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
    }
    if (this._pTouch.axis !== "x") return;
    this._pTouch.dx = dx;
    const clampDx = Math.max(-130, Math.min(130, dx));
    const deg = (clampDx * 0.035).toFixed(2);
    this.setData({
      teleStyle: `transform: translate3d(${clampDx.toFixed(1)}px, 0, 0) rotate(${deg}deg); transition: none;`
    });
  },

  onTeleTouchEnd() {
    if (!this._pTouch) return;
    const { axis, dx } = this._pTouch;
    this._pTouch = null;
    if (axis !== "x") return;
    if (dx < -55) {
      this.nextCard();
    } else if (dx > 55) {
      this.prevCard();
    } else {
      this.setData({
        teleStyle: "transform: translate3d(0, 0, 0) rotate(0deg); transition: transform 0.3s cubic-bezier(0.34, 1.28, 0.5, 1);"
      });
    }
  },

  toggleHintAnswer() {
    this.setData({ showHintAnswer: !this.data.showHintAnswer });
  },

  copyQuestion(e) {
    const id = e && e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.id;
    const item = id ? this.data.list.find((x) => x.id === id) : this.data.cur;
    if (!item) return;
    wx.setClipboardData({
      data: `【${item.grade} · ${item.title}】提问：${latexToReadable(item.question)}`,
      success() {
        wx.showToast({ title: "已复制这句提问", icon: "none" });
      }
    });
  },

  openDetail(e) {
    const id =
      (e && e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.id) ||
      (this.data.cur && this.data.cur.id);
    if (!id) return;
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
  },

  onShareAppMessage() {
    return {
      title: "不用会做题！初一至高三数学家长伴学提问提词卡",
      path: "/pages/parent/parent"
    };
  }
});
