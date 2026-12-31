const cards=require("../../data/cards.js");
Page({data:{list:cards},open(e){wx.navigateTo({url:"/pages/detail/detail?id="+e.currentTarget.dataset.id})}});
