const { getCaseById } = require('../../utils/case-mapper');
const { openMaterial } = require('../../utils/navigator');
const { addRecent, isFavorite, toggleFavorite } = require('../../utils/storage');

Page({
  data: {
    examCase: null,
    currentRole: 'overview',
    roleTabs: [
      { label: '速览', value: 'overview' },
      { label: '家长版', value: 'parent' },
      { label: '学生版', value: 'student' },
    ],
    currentSections: [],
    currentHeadline: '',
    currentSummary: '',
    favorite: false,
  },

  onLoad(options) {
    const examCase = getCaseById(options.id);
    if (!examCase) {
      return;
    }
    addRecent(examCase.id);
    this.setData({
      examCase,
      favorite: isFavorite(examCase.id),
    });
    this.applyRoleView('overview');
  },

  onShow() {
    if (this.data.examCase) {
      this.setData({ favorite: isFavorite(this.data.examCase.id) });
    }
  },

  applyRoleView(role) {
    const examCase = this.data.examCase;
    if (!examCase) {
      return;
    }
    if (role === 'overview') {
      this.setData({
        currentRole: role,
        currentHeadline: '先用 30 秒看懂这次资料最值得你看哪一层。',
        currentSummary: examCase.articleSummary,
        currentSections: examCase.overviewCards.map((item) => ({
          title: item.title + ' · ' + item.value,
          intro: item.note,
          bullets: ['该卡片来自同一考次资料的重组，不是另写一版摘要。'],
        })),
      });
      return;
    }

    const currentView = role === 'parent' ? examCase.parentView : examCase.studentView;
    this.setData({
      currentRole: role,
      currentHeadline: currentView.headline,
      currentSummary: currentView.summary,
      currentSections: currentView.sections,
    });
  },

  handleRoleChange(event) {
    this.applyRoleView(event.detail.value);
  },

  handleOpenMaterials() {
    openMaterial(this, this.data.examCase.id, this.data.currentRole === 'overview' ? 'all' : this.data.currentRole);
  },

  handleToggleFavorite() {
    const next = toggleFavorite(this.data.examCase.id);
    this.setData({ favorite: next });
  },
});