const store = require("../../utils/store.js");
Page({
  data: { fontLevel: 1 },
  onShow() { this.setData({ fontLevel: store.fontLevel() }); }
});
