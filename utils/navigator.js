function openLibrary(context, type) {
  const query = type ? '?type=' + type : '';
  wx.navigateTo({
    url: '/pages/library/index' + query,
  });
}

function openCase(context, id) {
  wx.navigateTo({
    url: '/pages/case-detail/index?id=' + id,
  });
}

function openMaterial(context, id, role) {
  wx.navigateTo({
    url: '/pages/material/index?id=' + id + '&role=' + (role || 'all'),
  });
}

function openMe(context) {
  wx.navigateTo({
    url: '/pages/me/index',
  });
}

module.exports = {
  openLibrary,
  openCase,
  openMaterial,
  openMe,
};