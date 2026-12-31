const cards=require("../../data/cards.js");const store=require("../../utils/store.js");
Page({data:{list:[]},onShow(){const ids=store.recents();this.setData({list:ids.map(id=>cards.find(c=>c.id===id)).filter(Boolean)})},
open(e){wx.navigateTo({url:"/pages/detail/detail?id="+e.currentTarget.dataset.id})}});
