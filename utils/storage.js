const FAVORITES_KEY = 'favorite-case-ids';
const RECENT_KEY = 'recent-case-ids';

function safeGet(key) {
  try {
    return wx.getStorageSync(key) || [];
  } catch (error) {
    return [];
  }
}

function safeSet(key, value) {
  try {
    wx.setStorageSync(key, value);
  } catch (error) {
    // noop
  }
}

function getFavorites() {
  return safeGet(FAVORITES_KEY);
}

function isFavorite(caseId) {
  return getFavorites().indexOf(caseId) !== -1;
}

function toggleFavorite(caseId) {
  const current = getFavorites();
  const exists = current.indexOf(caseId) !== -1;
  const next = exists ? current.filter((item) => item !== caseId) : [caseId].concat(current);
  safeSet(FAVORITES_KEY, next);
  return !exists;
}

function addRecent(caseId) {
  const current = safeGet(RECENT_KEY).filter((item) => item !== caseId);
  current.unshift(caseId);
  safeSet(RECENT_KEY, current.slice(0, 12));
}

function getRecent() {
  return safeGet(RECENT_KEY);
}

module.exports = {
  getFavorites,
  getRecent,
  isFavorite,
  toggleFavorite,
  addRecent,
};