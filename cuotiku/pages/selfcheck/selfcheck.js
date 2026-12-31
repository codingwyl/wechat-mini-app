const cards=require("../../data/cards.js");
Page({data:{i:0,c:cards[0],show:false,known:0,total:cards.length},
 reveal(){this.setData({show:true})},
 next(e){const ok=e.currentTarget.dataset.ok==="1";let i=this.data.i+1;
  if(i>=cards.length){wx.showModal({title:"自查完成",content:"说出第一步 "+(this.data.known+(ok?1:0))+" / "+cards.length+" 张。说不出的就是今晚的漏洞。",showCancel:false});
   i=0;this.setData({known:0})}else if(ok)this.setData({known:this.data.known+1});
  this.setData({i,c:cards[i],show:false})},
 open(){wx.navigateTo({url:"/pages/detail/detail?id="+this.data.c.id})}
});
