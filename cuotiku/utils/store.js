const FAV="favIds",REC="recentIds",CHK="checkState",IDT="identity",FONT="fontScale";
const get=(k,d)=>{try{return wx.getStorageSync(k)||d}catch(e){return d}};
module.exports={
 favs:()=>get(FAV,[]),
 toggleFav(id){let a=get(FAV,[]);a=a.includes(id)?a.filter(x=>x!==id):[id,...a];wx.setStorageSync(FAV,a);return a.includes(id)},
 isFav:id=>get(FAV,[]).includes(id),
 recents:()=>get(REC,[]),
 pushRecent(id){let a=[id,...get(REC,[]).filter(x=>x!==id)].slice(0,20);wx.setStorageSync(REC,a)},
 checks:()=>get(CHK,{}),
 identity:()=>get(IDT,""),
 setIdentity:v=>wx.setStorageSync(IDT,v),
 fontScale:()=>get(FONT,1),
 setFontScale:v=>wx.setStorageSync(FONT,v),
 setCheck(id,i,v){let o=get(CHK,{});o[id]=o[id]||{};o[id][i]=v;wx.setStorageSync(CHK,o)}
};
