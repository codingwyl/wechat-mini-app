const { getCaseById, getMaterials } = require('../../utils/case-mapper');
const { addRecent } = require('../../utils/storage');

Page({
  data: {
    examCase: null,
    currentRole: 'all',
    roleTabs: [
      { label: '全部', value: 'all' },
      { label: '家长', value: 'parent' },
      { label: '学生', value: 'student' },
    ],
    materialGroups: [],
  },

  onLoad(options) {
    const examCase = getCaseById(options.id);
    if (!examCase) {
      return;
    }
    addRecent(examCase.id);
    this.setData({ examCase });
    this.applyRole(options.role || 'all');
  },

  applyRole(role) {
    this.setData({
      currentRole: role,
      materialGroups: getMaterials(this.data.examCase.id, role),
    });
  },

  handleRoleChange(event) {
    this.applyRole(event.detail.value);
  },
});