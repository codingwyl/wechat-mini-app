const { getCaseById } = require('../../utils/case-mapper');
const { getFavorites, getRecent } = require('../../utils/storage');
const { openCase } = require('../../utils/navigator');

Page({
  data: {
    favorites: [],
    recent: [],
  },

  onShow() {
    const favorites = getFavorites().map((id) => getCaseById(id)).filter(Boolean);
    const recent = getRecent().map((id) => getCaseById(id)).filter(Boolean);
    this.setData({ favorites, recent });
  },

  handleCaseTap(event) {
    openCase(this, event.currentTarget.dataset.id);
  },
});