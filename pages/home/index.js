const { getFeaturedCases } = require('../../utils/case-mapper');
const { openCase, openLibrary, openMe } = require('../../utils/navigator');

Page({
  data: {
    quickEntries: [
      { key: 'exam-analysis', title: '试卷分析库', description: '按考次查看学生讲义、行动卡与方法资料。' },
      { key: 'exam-insights', title: '考情分析库', description: '按地区与学段查看家长版结论和学生提分动作。' },
    ],
    hotTags: ['高二期中', '洛龙区八下', '家长版', '学生版'],
    featuredCases: [],
  },

  onLoad() {
    this.setData({
      featuredCases: getFeaturedCases(3),
    });
  },

  handleEntryTap(event) {
    openLibrary(this, event.currentTarget.dataset.type);
  },

  handleCaseTap(event) {
    openCase(this, event.currentTarget.dataset.id);
  },

  handleOpenMe() {
    openMe(this);
  },
});