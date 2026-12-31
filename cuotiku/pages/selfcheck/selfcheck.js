const cards = require("../../data/cards.js");
const store = require("../../utils/store.js");
const { GRADES, getMechClass, shuffle } = require("../../utils/search.js");

const SWIPE_THRESHOLD = 78; // px 触发左右评级阈值

Page({
  data: {
    fontLevel: 1,
    grades: GRADES,
    scope: "grade",
    selectedGrade: "全部",
    selectedMech: "",
    selectedMechLabel: "",
    quickMode: true,

    deck: [],
    idx: 0,
    remainingCount: 0,
    currentCard: null,
    currentNo: "01",
    currentMechCls: "mech-route",
    currentMechLabel: "",
    currentMistake: null,
    currentMistakeStatus: "",
    currentIsWeak: false,

    // 3D 翻面与物理滑牌动画状态
    flipped: false,
    dragging: false,
    cardStyle: "",
    under1Style: "",
    stampDir: "", // "right" | "left" | ""
    stampOpacity: 0,
    stampScale: 0.7,
    tintRightOpacity: 0,
    tintLeftOpacity: 0,
    isFlinging: false,
    canUndo: false,

    // 结算与统计
    finished: false,
    sessionKnown: 0,
    sessionMissed: 0,
    sessionMastered: 0,
    sessionMissedCards: [],
    progressPct: 0,
    accuracyPct: 0,

    // 三叠掌握进度条计数
    weakCount: 0,
    activeMistakeCount: 0,
    masteredCount: 0,
    favCount: 0,
    todayChecked: 0,
    pulseStack: "" // "weak" | "mastered" | "known" | ""
  },

  onLoad() {
    this._history = [];
    this._touch = null;
    const savedGrade = store.userGrade();
    this._lastSavedGrade = savedGrade;
    this.setData({
      selectedGrade: savedGrade && savedGrade !== "全部" ? savedGrade : "全部",
      scope: savedGrade && savedGrade !== "全部" ? "grade" : "all"
    });
    this.rebuildDeck();
  },

  onShow() {
    this.setData({ fontLevel: store.fontLevel() });
    this.refreshCounts();

    const app = getApp();
    const pending = app && app.globalData && app.globalData.pendingSelfCheckFilter;
    if (pending) {
      app.globalData.pendingSelfCheckFilter = null;
      this.applyPendingFilter(pending);
      return;
    }

    const savedGrade = store.userGrade();
    if (savedGrade !== this._lastSavedGrade) {
      this._lastSavedGrade = savedGrade;
      this.setData({
        selectedGrade: savedGrade && savedGrade !== "全部" ? savedGrade : "全部",
        scope: savedGrade && savedGrade !== "全部" ? "grade" : "all",
        selectedMech: "",
        selectedMechLabel: ""
      });
      this.rebuildDeck();
      return;
    }

    if (this.data.currentCard) {
      this.syncCurrentCardMeta(this.data.currentCard);
    }
  },

  onUnload() {
    if (this._flingTimer) clearTimeout(this._flingTimer);
    if (this._pulseTimer) clearTimeout(this._pulseTimer);
  },

  applyPendingFilter(pending) {
    if (pending.scope === "weak") {
      this.setData({ scope: "weak", selectedMech: "", selectedMechLabel: "", quickMode: false });
      this.rebuildDeck();
    } else if (pending.scope === "mistakes") {
      this.setData({ scope: "mistakes", selectedMech: "", selectedMechLabel: "", quickMode: false });
      this.rebuildDeck();
    } else if (pending.scope === "mech" && pending.mech) {
      this.setData({
        scope: "mech",
        selectedMech: pending.mech,
        selectedMechLabel: store.mechLabel(pending.mech),
        quickMode: false
      });
      this.rebuildDeck();
    } else if (pending.scope === "single" && pending.cardId) {
      const target = cards.find((c) => c.id === pending.cardId);
      if (target) {
        this.setData({
          scope: "grade",
          selectedGrade: target.grade,
          selectedMech: "",
          selectedMechLabel: "",
          quickMode: false
        });
        this.rebuildDeck(target.id);
      }
    }
  },

  refreshCounts() {
    const counts = store.getOverviewCounts();
    const stats = store.selfCheckStats();
    this.setData({
      weakCount: counts.weakCount,
      activeMistakeCount: counts.activeMistakes,
      masteredCount: counts.masteredMistakes,
      favCount: counts.favCount,
      todayChecked: stats.todayChecked || 0
    });
  },

  rebuildDeck(pinCardId) {
    if (this._flingTimer) clearTimeout(this._flingTimer);
    this._history = [];
    this.refreshCounts();
    const { scope, selectedGrade, selectedMech, quickMode } = this.data;
    let pool = [];

    if (scope === "weak") {
      const ids = store.weakIds();
      pool = ids.map((id) => cards.find((c) => c.id === id)).filter(Boolean);
    } else if (scope === "mistakes") {
      const ids = store.mistakeIds("active");
      pool = ids.map((id) => cards.find((c) => c.id === id)).filter(Boolean);
    } else if (scope === "favs") {
      const ids = store.favs();
      pool = ids.map((id) => cards.find((c) => c.id === id)).filter(Boolean);
    } else if (scope === "mech" && selectedMech) {
      const g = store.userGrade();
      const byGrade = g && g !== "全部"
        ? cards.filter((c) => c.mechanism === selectedMech && c.grade === g)
        : [];
      pool = byGrade.length ? byGrade : cards.filter((c) => c.mechanism === selectedMech);
    } else if (scope === "grade" && selectedGrade && selectedGrade !== "全部") {
      pool = cards.filter((c) => c.grade === selectedGrade);
    } else {
      pool = cards.slice();
    }

    if (pinCardId) {
      const i = pool.findIndex((c) => c.id === pinCardId);
      if (i > 0) {
        const [item] = pool.splice(i, 1);
        pool.unshift(item);
      }
    } else if (quickMode && pool.length > 10 && scope !== "weak" && scope !== "mistakes") {
      pool = shuffle(pool).slice(0, 10);
    } else if (quickMode && pool.length > 1 && scope !== "weak" && scope !== "mistakes") {
      pool = shuffle(pool);
    }

    const first = pool[0] || null;
    this.setData({
      deck: pool,
      idx: 0,
      remainingCount: pool.length,
      currentCard: first,
      flipped: false,
      dragging: false,
      isFlinging: false,
      canUndo: false,
      cardStyle: "",
      under1Style: "",
      stampDir: "",
      stampOpacity: 0,
      stampScale: 0.7,
      tintRightOpacity: 0,
      tintLeftOpacity: 0,
      finished: false,
      sessionKnown: 0,
      sessionMissed: 0,
      sessionMastered: 0,
      sessionMissedCards: [],
      progressPct: pool.length ? Math.round((1 / pool.length) * 100) : 0,
      accuracyPct: 0
    });
    if (first) this.syncCurrentCardMeta(first);
  },

  syncCurrentCardMeta(card) {
    if (!card) return;
    const mistake = store.getMistake(card.id);
    const no = String(card.id || "c01").replace(/^c/, "").padStart(2, "0");
    this.setData({
      currentNo: no,
      currentMechCls: getMechClass(card.mechanism),
      currentMechLabel: store.mechLabel(card.mechanism),
      currentMistake: mistake,
      currentMistakeStatus: store.strikeStatusLabel(mistake),
      currentIsWeak: store.isWeak(card.id)
    });
  },

  pickScope(e) {
    const scope = e.currentTarget.dataset.scope;
    const savedGrade = store.userGrade();
    let selectedGrade = this.data.selectedGrade;
    if (scope === "grade" && (!selectedGrade || selectedGrade === "全部")) {
      selectedGrade = savedGrade && savedGrade !== "全部" ? savedGrade : "初一";
    }
    this.setData({ scope, selectedGrade, selectedMech: "", selectedMechLabel: "" });
    this.rebuildDeck();
  },

  pickGrade(e) {
    const g = e.currentTarget.dataset.v;
    this.setData({
      selectedGrade: g,
      scope: g === "全部" ? "all" : "grade",
      selectedMech: "",
      selectedMechLabel: ""
    });
    this.rebuildDeck();
  },

  toggleQuickMode() {
    this.setData({ quickMode: !this.data.quickMode });
    this.rebuildDeck();
  },

  vibrate(type) {
    try {
      wx.vibrateShort({ type: type || "light" });
    } catch (e) {
      // ignore
    }
  },

  /* ========== 3D 翻面交互 ========== */

  toggleFlip() {
    if (this.data.isFlinging) return;
    this.vibrate("light");
    this.setData({ flipped: !this.data.flipped });
  },

  /* ========== 1:1 手指物理拖拽与左右滑牌评级 ========== */

  onCardTouchStart(e) {
    if (this.data.isFlinging || !e.touches || !e.touches.length) return;
    const t = e.touches[0];
    this._touch = {
      startX: t.clientX,
      startY: t.clientY,
      startTime: Date.now(),
      lockedAxis: null, // "x" | "y"
      dx: 0,
      dy: 0
    };
  },

  onCardTouchMove(e) {
    if (!this._touch || this.data.isFlinging || !e.touches || !e.touches.length) return;
    const t = e.touches[0];
    const dx = t.clientX - this._touch.startX;
    const dy = t.clientY - this._touch.startY;

    if (!this._touch.lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      this._touch.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
    }
    if (this._touch.lockedAxis !== "x") return;

    this._touch.dx = dx;
    this._touch.dy = dy;

    const q = Math.min(1, Math.abs(dx) / 105);
    const deg = (dx * 0.055).toFixed(2);
    const moveY = (dy * 0.22).toFixed(1);
    const underY = (16 * (1 - q)).toFixed(1);
    const underScale = (0.95 + 0.05 * q).toFixed(3);

    this.setData({
      dragging: true,
      cardStyle: `transform: translate3d(${dx.toFixed(1)}px, ${moveY}px, 0) rotate(${deg}deg); transition: none;`,
      under1Style: `transform: translateY(${underY}rpx) scale(${underScale}); transition: none;`,
      stampDir: dx > 16 ? "right" : dx < -16 ? "left" : "",
      stampOpacity: q.toFixed(2),
      stampScale: (0.72 + 0.28 * q).toFixed(2),
      tintRightOpacity: dx > 0 ? (q * 0.22).toFixed(3) : 0,
      tintLeftOpacity: dx < 0 ? (q * 0.22).toFixed(3) : 0
    });
  },

  onCardTouchEnd() {
    if (!this._touch || this.data.isFlinging) return;
    const { lockedAxis, dx, startTime } = this._touch;
    this._touch = null;

    // 轻点 -> 触发 3D 翻面
    if (!lockedAxis && Math.abs(dx) < 8) {
      this.toggleFlip();
      return;
    }
    if (lockedAxis !== "x") return;

    const elapsed = Math.max(1, Date.now() - startTime);
    const velocity = Math.abs(dx) / elapsed; // px/ms

    if (dx > SWIPE_THRESHOLD || (dx > 28 && velocity > 0.48)) {
      this.flingAndJudge(true);
    } else if (dx < -SWIPE_THRESHOLD || (dx < -28 && velocity > 0.48)) {
      this.flingAndJudge(false);
    } else {
      // 弹性回位
      this.setData({
        dragging: false,
        cardStyle: "transform: translate3d(0, 0, 0) rotate(0deg); transition: transform 0.36s cubic-bezier(0.34, 1.32, 0.5, 1);",
        under1Style: "",
        stampDir: "",
        stampOpacity: 0,
        stampScale: 0.72,
        tintRightOpacity: 0,
        tintLeftOpacity: 0
      });
    }
  },

  /* ========== 按钮点击或手势触发飞牌评级 ========== */

  judge(e) {
    if (this.data.isFlinging) return;
    const ok = e.currentTarget.dataset.ok === "1";
    this.flingAndJudge(ok);
  },

  flingAndJudge(ok) {
    const { currentCard } = this.data;
    if (!currentCard || this.data.isFlinging) return;

    this.vibrate(ok ? "medium" : "light");
    const flyX = ok ? 460 : -460;
    const flyDeg = ok ? 18 : -18;

    this.setData({
      isFlinging: true,
      dragging: false,
      stampDir: ok ? "right" : "left",
      stampOpacity: 1,
      stampScale: 1,
      tintRightOpacity: ok ? 0.24 : 0,
      tintLeftOpacity: ok ? 0 : 0.24,
      cardStyle: `transform: translate3d(${flyX}px, -36px, 0) rotate(${flyDeg}deg); opacity: 0; transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease;`,
      under1Style: "transform: translateY(0) scale(1); transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);"
    });

    this._flingTimer = setTimeout(() => {
      this.commitGrade(ok);
    }, 260);
  },

  commitGrade(ok) {
    const { currentCard, idx, deck, sessionKnown, sessionMissed, sessionMastered, sessionMissedCards } = this.data;
    if (!currentCard) return;

    // 存入撤回栈（含 store 完整快照，确保 100% 可逆）
    this._history.push({
      idx,
      card: currentCard,
      sessionKnown,
      sessionMissed,
      sessionMastered,
      sessionMissedCards: sessionMissedCards.slice(),
      storeSnap: store.snapshotSelfCheck()
    });

    const res = store.recordSelfCheck(currentCard.id, ok);

    if (res.masteredNow) {
      wx.showToast({ title: "🎉 连续 3 次答对，已掌握！", icon: "none" });
      this.triggerPulse("mastered");
    } else if (ok) {
      if (res.hasMistake && res.strikes < 3) {
        wx.showToast({ title: `巩固进度 ${res.strikes}/3`, icon: "none" });
      }
      this.triggerPulse("known");
    } else {
      this.triggerPulse("weak");
    }

    const nextKnown = sessionKnown + (ok ? 1 : 0);
    const nextMissed = sessionMissed + (ok ? 0 : 1);
    const nextMastered = sessionMastered + (res.masteredNow ? 1 : 0);
    const nextMissedCards = ok
      ? sessionMissedCards
      : [
          ...sessionMissedCards,
          {
            id: currentCard.id,
            title: currentCard.title,
            grade: currentCard.grade,
            breakpoint: currentCard.route.breakpoint
          }
        ];

    const nextIdx = idx + 1;
    this.refreshCounts();

    if (nextIdx >= deck.length) {
      const accuracyPct = deck.length ? Math.round((nextKnown / deck.length) * 100) : 0;
      this.setData({
        finished: true,
        isFlinging: false,
        flipped: false,
        canUndo: this._history.length > 0,
        sessionKnown: nextKnown,
        sessionMissed: nextMissed,
        sessionMastered: nextMastered,
        sessionMissedCards: nextMissedCards,
        accuracyPct
      });
      return;
    }

    const nextCard = deck[nextIdx];
    this.setData({
      idx: nextIdx,
      remainingCount: deck.length - nextIdx,
      currentCard: nextCard,
      flipped: false,
      dragging: false,
      isFlinging: false,
      canUndo: this._history.length > 0,
      cardStyle: "",
      under1Style: "",
      stampDir: "",
      stampOpacity: 0,
      stampScale: 0.72,
      tintRightOpacity: 0,
      tintLeftOpacity: 0,
      sessionKnown: nextKnown,
      sessionMissed: nextMissed,
      sessionMastered: nextMastered,
      sessionMissedCards: nextMissedCards,
      progressPct: Math.round(((nextIdx + 1) / deck.length) * 100)
    });
    this.syncCurrentCardMeta(nextCard);
  },

  undoLast() {
    if (this.data.isFlinging || !this._history || !this._history.length) return;
    this.vibrate("light");
    const last = this._history.pop();
    store.restoreSelfCheckSnapshot(last.storeSnap);
    this.refreshCounts();

    const { deck } = this.data;
    this.setData({
      finished: false,
      idx: last.idx,
      remainingCount: deck.length - last.idx,
      currentCard: last.card,
      flipped: false,
      dragging: false,
      isFlinging: false,
      canUndo: this._history.length > 0,
      cardStyle: "",
      under1Style: "",
      stampDir: "",
      stampOpacity: 0,
      stampScale: 0.72,
      tintRightOpacity: 0,
      tintLeftOpacity: 0,
      sessionKnown: last.sessionKnown,
      sessionMissed: last.sessionMissed,
      sessionMastered: last.sessionMastered,
      sessionMissedCards: last.sessionMissedCards,
      progressPct: Math.round(((last.idx + 1) / deck.length) * 100)
    });
    this.syncCurrentCardMeta(last.card);
    wx.showToast({ title: "已撤回上一张", icon: "none" });
  },

  triggerPulse(name) {
    if (this._pulseTimer) clearTimeout(this._pulseTimer);
    this.setData({ pulseStack: name });
    this._pulseTimer = setTimeout(() => {
      this.setData({ pulseStack: "" });
    }, 360);
  },

  drillMissedNow() {
    this.setData({ scope: "weak", selectedMech: "", selectedMechLabel: "", quickMode: false });
    this.rebuildDeck();
  },

  restartDeck() {
    this.rebuildDeck();
  },

  openDetail(e) {
    const id =
      (e && e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.id) ||
      (this.data.currentCard && this.data.currentCard.id);
    if (!id) return;
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
  },

  stopBubble() {},

  onShareAppMessage() {
    return {
      title: "考前数学自测：翻卡说第一步，3 分钟查出薄弱点",
      path: "/pages/selfcheck/selfcheck"
    };
  }
});
