const { getFilterOptions, filterCases } = require('../../utils/case-mapper');
const { openCase, openMe } = require('../../utils/navigator');

Page({
  data: {
    typeOptions: [],
    gradeOptions: [],
    regionOptions: [],
    filters: {
      type: 'all',
      grade: 'all',
      region: 'all',
    },
    cases: [],
  },

  onLoad(options) {
    const filterOptions = getFilterOptions();
    const filters = {
      type: options.type || 'all',
      grade: 'all',
      region: 'all',
    };
    this.setData({
      typeOptions: filterOptions.types,
      gradeOptions: filterOptions.grades,
      regionOptions: filterOptions.regions,
      filters,
    });
    this.refreshCases();
  },

  refreshCases() {
    this.setData({
      cases: filterCases(this.data.filters),
    });
  },

  handleTypeChange(event) {
    this.setData({ 'filters.type': event.detail.value });
    this.refreshCases();
  },

  handleGradeChange(event) {
    this.setData({ 'filters.grade': event.detail.value });
    this.refreshCases();
  },

  handleRegionChange(event) {
    this.setData({ 'filters.region': event.detail.value });
    this.refreshCases();
  },

  handleCaseTap(event) {
    openCase(this, event.currentTarget.dataset.id);
  },

  handleOpenMe() {
    openMe(this);
  },
});