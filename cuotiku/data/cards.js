// 错题卡数据：月更时在本数组末尾追加新卡，字段勿改名。年级可填 初一/初二/初三/高一/高二/高三
const cards = [
 {
  "id": "c01",
  "title": "有理数符号先行",
  "grade": "初一",
  "chapter": "有理数",
  "mechanism": "执行",
  "signal": "题目里有负数、括号、乘方",
  "see": {
   "explicit": "先圈每个数的符号和运算顺序",
   "implicit": "−a不一定是负数，要看a本身",
   "goal": "先定符号，再算绝对值"
  },
  "route": {
   "basis": "乘除先数负号个数，奇负偶正",
   "wrong": "一上来就算数字大小，符号最后补",
   "breakpoint": "第一步没定符号就动笔计算"
  },
  "check": {
   "steps": [
    "圈符号",
    "数负号个数定结果符号",
    "再算绝对值"
   ],
   "verify": "用符号相反的数代入验大小方向",
   "checklist": [
    "负号个数数了吗",
    "括号和乘方顺序对吗",
    "结果符号单独写了吗"
   ],
   "boundary": "加减法不能数负号个数，要看绝对值大小"
  },
  "action": "今晚让孩子先只报符号，不报答案",
  "question": "今晚让孩子先只报符号，不报答案"
 },
 {
  "id": "c02",
  "title": "绝对值非负",
  "grade": "初一",
  "chapter": "有理数",
  "mechanism": "知识缺口",
  "signal": "出现 |x|、平方、算术平方根",
  "see": {
   "explicit": "圈出非负的式子有几个",
   "implicit": "几个非负数和为0，每个都为0",
   "goal": "把每个式子分别等于0"
  },
  "route": {
   "basis": "看到非负和为零，立刻拆开",
   "wrong": "只让其中一个为0",
   "breakpoint": "没意识到非负性"
  },
  "check": {
   "steps": [
    "标出非负式",
    "每个等于0",
    "分别求解"
   ],
   "verify": "代回原式看和是否为0",
   "checklist": [
    "每个非负式都拆了吗",
    "解都求全了吗"
   ],
   "boundary": "和不为0时不能拆，要用不等式"
  },
  "action": "问孩子：这几个式子最小能到几？",
  "question": "问孩子：这几个式子最小能到几？"
 },
 {
  "id": "c03",
  "title": "数轴距离",
  "grade": "初一",
  "chapter": "有理数",
  "mechanism": "条件识别",
  "signal": "数轴上两点距离、动点",
  "see": {
   "explicit": "标出两点坐标和谁在左谁在右",
   "implicit": "距离永远非负",
   "goal": "用大减小或绝对值表示"
  },
  "route": {
   "basis": "距离=|a−b|",
   "wrong": "直接a−b不加绝对值",
   "breakpoint": "忘了距离不能为负"
  },
  "check": {
   "steps": [
    "标坐标",
    "写|a−b|",
    "分类去绝对值"
   ],
   "verify": "取特殊值验距离为正",
   "checklist": [
    "绝对值加了吗",
    "分类讨论全吗"
   ],
   "boundary": "带方向的位移不能用距离公式"
  },
  "action": "问：距离能是负数吗？",
  "question": "问：距离能是负数吗？"
 },
 {
  "id": "c04",
  "title": "整式合并同类项",
  "grade": "初一",
  "chapter": "整式",
  "mechanism": "执行",
  "signal": "多项式化简",
  "see": {
   "explicit": "圈字母相同、指数相同的项",
   "implicit": "同类项与系数无关",
   "goal": "只合并系数，字母指数不变"
  },
  "route": {
   "basis": "先找同类项再合并",
   "wrong": "把不同类项也合并",
   "breakpoint": "没看清指数"
  },
  "check": {
   "steps": [
    "标记同类项",
    "系数相加",
    "字母部分照抄"
   ],
   "verify": "代入x=1验两边相等",
   "checklist": [
    "指数看清了吗",
    "符号跟项走了吗"
   ],
   "boundary": "字母相同指数不同不是同类项"
  },
  "action": "让孩子用不同颜色圈同类项",
  "question": "让孩子用不同颜色圈同类项"
 },
 {
  "id": "c05",
  "title": "去括号变号",
  "grade": "初一",
  "chapter": "整式",
  "mechanism": "执行",
  "signal": "括号前是负号",
  "see": {
   "explicit": "看括号前符号",
   "implicit": "负号要乘进每一项",
   "goal": "逐项变号再合并"
  },
  "route": {
   "basis": "括号前负号，每项都变号",
   "wrong": "只变第一项",
   "breakpoint": "第二项漏变号"
  },
  "check": {
   "steps": [
    "写变号箭头",
    "逐项变号",
    "合并"
   ],
   "verify": "代入数值验",
   "checklist": [
    "每一项都变了吗",
    "常数项变了吗"
   ],
   "boundary": "括号前正号不变号"
  },
  "action": "问：负号管几项？",
  "question": "问：负号管几项？"
 },
 {
  "id": "c06",
  "title": "一元一次方程移项",
  "grade": "初一",
  "chapter": "方程",
  "mechanism": "执行",
  "signal": "解方程移项",
  "see": {
   "explicit": "分清等号两边",
   "implicit": "移项要变号",
   "goal": "未知数一边，常数一边"
  },
  "route": {
   "basis": "过桥变号",
   "wrong": "移项不变号",
   "breakpoint": "过等号没变号"
  },
  "check": {
   "steps": [
    "划等号",
    "移项变号",
    "合并系数化1"
   ],
   "verify": "代回原方程",
   "checklist": [
    "移的项变号了吗",
    "没移的项符号动了吗"
   ],
   "boundary": "乘除变形不是移项，不变号"
  },
  "action": "让孩子指着说：这项过桥了吗？",
  "question": "让孩子指着说：这项过桥了吗？"
 },
 {
  "id": "c07",
  "title": "应用题设元",
  "grade": "初一",
  "chapter": "方程",
  "mechanism": "选路",
  "signal": "行程、工程、利润应用题",
  "see": {
   "explicit": "圈已知量、未知量、等量关系词",
   "implicit": "设谁为x要让关系好写",
   "goal": "先写等量关系再列方程"
  },
  "route": {
   "basis": "找不变量列方程",
   "wrong": "设元后关系写不出",
   "breakpoint": "没先找等量关系"
  },
  "check": {
   "steps": [
    "圈关系词",
    "写等量关系",
    "设元列式"
   ],
   "verify": "用解反推题意",
   "checklist": [
    "单位统一了吗",
    "等量关系对吗"
   ],
   "boundary": "两个未知量时考虑方程组"
  },
  "action": "问：题目里哪句话是等号？",
  "question": "问：题目里哪句话是等号？"
 },
 {
  "id": "c08",
  "title": "线段中点",
  "grade": "初一",
  "chapter": "几何初步",
  "mechanism": "条件识别",
  "signal": "出现中点M",
  "see": {
   "explicit": "标AB和AM、MB",
   "implicit": "中点潜台词：AM=MB=½AB",
   "goal": "把一半关系写出来"
  },
  "route": {
   "basis": "见中点写一半",
   "wrong": "只写相等不写一半",
   "breakpoint": "没用½"
  },
  "check": {
   "steps": [
    "标图",
    "写AM=MB=½AB",
    "代入求"
   ],
   "verify": "两段和等于全长",
   "checklist": [
    "一半写了吗",
    "求的是哪段"
   ],
   "boundary": "三等分点不是中点"
  },
  "action": "问：中点告诉你哪两个秘密？",
  "question": "问：中点告诉你哪两个秘密？"
 },
 {
  "id": "c09",
  "title": "角平分线",
  "grade": "初一",
  "chapter": "几何初步",
  "mechanism": "条件识别",
  "signal": "OC平分∠AOB",
  "see": {
   "explicit": "标两个小角",
   "implicit": "潜台词：两小角相等且各为一半",
   "goal": "写一半关系"
  },
  "route": {
   "basis": "见平分写一半",
   "wrong": "只写相等",
   "breakpoint": "漏½"
  },
  "check": {
   "steps": [
    "标角",
    "写∠AOC=∠COB=½∠AOB"
   ],
   "verify": "两小角和等于大角",
   "checklist": [
    "一半写了吗"
   ],
   "boundary": "平分线段和角要分清"
  },
  "action": "问：平分后每个角是原来的几分之几？",
  "question": "问：平分后每个角是原来的几分之几？"
 },
 {
  "id": "c10",
  "title": "余角补角",
  "grade": "初一",
  "chapter": "几何初步",
  "mechanism": "知识缺口",
  "signal": "互余、互补",
  "see": {
   "explicit": "看和是90°还是180°",
   "implicit": "余90补180",
   "goal": "列和的方程"
  },
  "route": {
   "basis": "余角和90，补角和180",
   "wrong": "余补记反",
   "breakpoint": "90和180混淆"
  },
  "check": {
   "steps": [
    "先判余/补",
    "写和的式子",
    "求解"
   ],
   "verify": "代回看和",
   "checklist": [
    "是90还是180",
    "单位写度了吗"
   ],
   "boundary": "同角的余角相等，补角也相等"
  },
  "action": "口诀：余下90，补满180",
  "question": "口诀：余下90，补满180"
 },
 {
  "id": "c11",
  "title": "平行线判定与性质混淆",
  "grade": "初一",
  "chapter": "相交线与平行线",
  "mechanism": "选路",
  "signal": "给角关系证平行，或给平行求角",
  "see": {
   "explicit": "分清已知和要证",
   "implicit": "判定：角→平行；性质：平行→角",
   "goal": "先判方向再选定理"
  },
  "route": {
   "basis": "已知平行用性质，要证平行用判定",
   "wrong": "方向用反",
   "breakpoint": "没分已知结论"
  },
  "check": {
   "steps": [
    "圈已知",
    "圈结论",
    "选判定或性质"
   ],
   "verify": "检查推理方向",
   "checklist": [
    "方向对吗",
    "角的位置对吗"
   ],
   "boundary": "同位角相等是判定也是性质，看方向"
  },
  "action": "问：平行是已知还是要证的？",
  "question": "问：平行是已知还是要证的？"
 },
 {
  "id": "c12",
  "title": "坐标象限符号",
  "grade": "初一",
  "chapter": "平面直角坐标系",
  "mechanism": "知识缺口",
  "signal": "点在第几象限",
  "see": {
   "explicit": "看横坐标x、纵坐标y符号",
   "implicit": "一正正二负正三负负四正负",
   "goal": "先x后y定象限"
  },
  "route": {
   "basis": "横轴管左右，纵轴管上下",
   "wrong": "x y顺序反",
   "breakpoint": "坐标顺序写反"
  },
  "check": {
   "steps": [
    "先看x符号",
    "再看y符号",
    "定象限"
   ],
   "verify": "画草图点位置",
   "checklist": [
    "x在前了吗",
    "轴上点不属于象限"
   ],
   "boundary": "坐标轴上的点不在任何象限"
  },
  "action": "问：第一个数管左右还是上下？",
  "question": "问：第一个数管左右还是上下？"
 },
 {
  "id": "c13",
  "title": "平移坐标变化",
  "grade": "初一",
  "chapter": "平面直角坐标系",
  "mechanism": "执行",
  "signal": "点平移几单位",
  "see": {
   "explicit": "看左右、上下方向",
   "implicit": "右加左减，上加下减",
   "goal": "x管左右，y管上下"
  },
  "route": {
   "basis": "右+左−，上+下−",
   "wrong": "左右上下加反",
   "breakpoint": "方向符号反"
  },
  "check": {
   "steps": [
    "分开写x变化",
    "写y变化",
    "合成新坐标"
   ],
   "verify": "画图验位置",
   "checklist": [
    "x只管左右了吗",
    "符号对吗"
   ],
   "boundary": "平移图形每点都同样变化"
  },
  "action": "口诀背三遍再做题",
  "question": "口诀背三遍再做题"
 },
 {
  "id": "c14",
  "title": "统计图读数",
  "grade": "初一",
  "chapter": "数据收集",
  "mechanism": "条件识别",
  "signal": "条形图、扇形图、折线图",
  "see": {
   "explicit": "看标题、横纵轴、单位",
   "implicit": "扇形图看百分比乘总数",
   "goal": "先读轴再读数"
  },
  "route": {
   "basis": "先看单位和总数",
   "wrong": "直接读数不看单位",
   "breakpoint": "漏单位或总数"
  },
  "check": {
   "steps": [
    "读标题轴",
    "找单位总数",
    "计算"
   ],
   "verify": "各部分和等于总数",
   "checklist": [
    "单位看了吗",
    "百分比乘总数了吗"
   ],
   "boundary": "折线图看趋势不看面积"
  },
  "action": "问：纵轴一格代表多少？",
  "question": "问：纵轴一格代表多少？"
 },
 {
  "id": "c15",
  "title": "规律题找通式",
  "grade": "初一",
  "chapter": "整式",
  "mechanism": "选路",
  "signal": "第n个图形/数",
  "see": {
   "explicit": "列前3项数值表",
   "implicit": "规律多与n或n²有关",
   "goal": "用n表示并验前3项"
  },
  "route": {
   "basis": "列表找差",
   "wrong": "只看图形不列表",
   "breakpoint": "没列表找差"
  },
  "check": {
   "steps": [
    "列n与值表",
    "看差的变化",
    "写通式验算"
   ],
   "verify": "代n=1,2,3验",
   "checklist": [
    "前3项都符合吗"
   ],
   "boundary": "差不固定时看二阶差"
  },
  "action": "先列表，再猜公式",
  "question": "先列表，再猜公式"
 },
 {
  "id": "c16",
  "title": "一次函数k和b分清",
  "grade": "初二",
  "chapter": "一次函数",
  "mechanism": "条件识别",
  "signal": "y=kx+b图像象限",
  "see": {
   "explicit": "看k符号、b符号",
   "implicit": "k管方向，b管与y轴交点",
   "goal": "先k后b判象限"
  },
  "route": {
   "basis": "k正上升k负下降，b正交正半轴",
   "wrong": "k b作用记反",
   "breakpoint": "把b当斜率"
  },
  "check": {
   "steps": [
    "先判k方向",
    "再判b交点",
    "定象限"
   ],
   "verify": "取两点画草图",
   "checklist": [
    "k看了吗",
    "b是交点纵坐标吗"
   ],
   "boundary": "k=0不是一次函数"
  },
  "action": "口诀：k管方向，b管落点",
  "question": "口诀：k管方向，b管落点"
 },
 {
  "id": "c17",
  "title": "待定系数法",
  "grade": "初二",
  "chapter": "一次函数",
  "mechanism": "选路",
  "signal": "给两点求解析式",
  "see": {
   "explicit": "设y=kx+b，列方程组",
   "implicit": "两点定一条直线",
   "goal": "代点列方程组求k b"
  },
  "route": {
   "basis": "设式代点解组回代",
   "wrong": "只代一个点",
   "breakpoint": "方程个数不够"
  },
  "check": {
   "steps": [
    "设解析式",
    "代两点",
    "解方程组回代"
   ],
   "verify": "两点代回验",
   "checklist": [
    "设式了吗",
    "回代写解析式了吗"
   ],
   "boundary": "正比例函数只设y=kx"
  },
  "action": "问：几个未知数要几个方程？",
  "question": "问：几个未知数要几个方程？"
 },
 {
  "id": "c18",
  "title": "函数图像交点",
  "grade": "初二",
  "chapter": "一次函数",
  "mechanism": "选路",
  "signal": "两直线交点、不等式看图",
  "see": {
   "explicit": "找交点坐标",
   "implicit": "交点潜台词：两函数值相等",
   "goal": "交点横坐标是方程的解"
  },
  "route": {
   "basis": "交点即方程组解",
   "wrong": "只看纵坐标",
   "breakpoint": "横纵坐标混淆"
  },
  "check": {
   "steps": [
    "找交点",
    "读横坐标",
    "判不等式区间"
   ],
   "verify": "代入两解析式验",
   "checklist": [
    "横坐标读对了吗",
    "区间方向对吗"
   ],
   "boundary": "看图比大小看上下位置"
  },
  "action": "问：交点处两个y什么关系？",
  "question": "问：交点处两个y什么关系？"
 },
 {
  "id": "c19",
  "title": "方程组消元",
  "grade": "初二",
  "chapter": "方程组",
  "mechanism": "执行",
  "signal": "二元一次方程组",
  "see": {
   "explicit": "看系数选代入或加减",
   "implicit": "系数成倍数用代入，相反用加减",
   "goal": "消一个未知数"
  },
  "route": {
   "basis": "先选消谁",
   "wrong": "硬算不选方法",
   "breakpoint": "没先选路"
  },
  "check": {
   "steps": [
    "选消元对象",
    "消元求一元",
    "回代求另一个"
   ],
   "verify": "代回两方程验",
   "checklist": [
    "回代了吗",
    "两方程都满足吗"
   ],
   "boundary": "三元先消成二元"
  },
  "action": "先说消谁再动笔",
  "question": "先说消谁再动笔"
 },
 {
  "id": "c20",
  "title": "因式分解先提公因式",
  "grade": "初二",
  "chapter": "整式乘除与因式分解",
  "mechanism": "选路",
  "signal": "多项式分解因式",
  "see": {
   "explicit": "看各项公因式",
   "implicit": "有公因式先提，再看公式",
   "goal": "提完再套平方差/完全平方"
  },
  "route": {
   "basis": "一提二套三查",
   "wrong": "直接套公式漏公因式",
   "breakpoint": "第一步没提公因式"
  },
  "check": {
   "steps": [
    "提公因式",
    "套公式",
    "查分解彻底"
   ],
   "verify": "展开验回原式",
   "checklist": [
    "公因式提了吗",
    "分解彻底了吗"
   ],
   "boundary": "分解到不能再分才算完"
  },
  "action": "口诀：一提二套三查",
  "question": "口诀：一提二套三查"
 },
 {
  "id": "c21",
  "title": "全等判定选条件",
  "grade": "初二",
  "chapter": "全等三角形",
  "mechanism": "选路",
  "signal": "证两三角形全等",
  "see": {
   "explicit": "标已知边角，找公共边/对顶角",
   "implicit": "SSS SAS ASA AAS HL",
   "goal": "凑齐三个条件且含边"
  },
  "route": {
   "basis": "先找隐藏条件",
   "wrong": "用SSA证全等",
   "breakpoint": "用了不存在的SSA"
  },
  "check": {
   "steps": [
    "标已知",
    "找公共隐藏条件",
    "选判定"
   ],
   "verify": "条件对应顶点顺序",
   "checklist": [
    "有边吗",
    "SSA误用了吗"
   ],
   "boundary": "AAA不能证全等"
  },
  "action": "问：三个条件里有边吗？",
  "question": "问：三个条件里有边吗？"
 },
 {
  "id": "c22",
  "title": "角平分线性质",
  "grade": "初二",
  "chapter": "全等三角形",
  "mechanism": "条件识别",
  "signal": "角平分线上一点到两边距离",
  "see": {
   "explicit": "作垂线段",
   "implicit": "潜台词：到角两边距离相等",
   "goal": "作垂线用距离相等"
  },
  "route": {
   "basis": "见平分线作垂线",
   "wrong": "直接连线不作垂线",
   "breakpoint": "没作垂线段"
  },
  "check": {
   "steps": [
    "作两垂线",
    "写距离相等",
    "转化求解"
   ],
   "verify": "垂线段长度相等验",
   "checklist": [
    "垂线作了吗",
    "距离是垂线段吗"
   ],
   "boundary": "逆定理：距离相等则在平分线上"
  },
  "action": "问：距离指的是哪条线段？",
  "question": "问：距离指的是哪条线段？"
 },
 {
  "id": "c23",
  "title": "等腰三角形三线合一",
  "grade": "初二",
  "chapter": "轴对称",
  "mechanism": "条件识别",
  "signal": "等腰三角形底边中线/高/顶角平分线",
  "see": {
   "explicit": "标腰、底边、顶角",
   "implicit": "三线合一：知一推二",
   "goal": "用一条推出另两条"
  },
  "route": {
   "basis": "等腰见底边中点想三线合一",
   "wrong": "对任意三角形用三线合一",
   "breakpoint": "没确认等腰"
  },
  "check": {
   "steps": [
    "确认等腰",
    "选已知线",
    "推出另两线"
   ],
   "verify": "底角相等验",
   "checklist": [
    "是等腰吗",
    "线是对底边的吗"
   ],
   "boundary": "只有顶角平分线、底边中线、高才合一"
  },
  "action": "问：这条线对的是底边吗？",
  "question": "问：这条线对的是底边吗？"
 },
 {
  "id": "c24",
  "title": "勾股逆定理判直角",
  "grade": "初二",
  "chapter": "勾股定理",
  "mechanism": "选路",
  "signal": "给三边判三角形形状",
  "see": {
   "explicit": "找最长边",
   "implicit": "最长边平方与另两边平方和比",
   "goal": "相等直角，大于钝角，小于锐角"
  },
  "route": {
   "basis": "先定最长边再平方比",
   "wrong": "拿短边当斜边比",
   "breakpoint": "最长边选错"
  },
  "check": {
   "steps": [
    "定最长边",
    "算三平方",
    "比较判断"
   ],
   "verify": "平方计算复核",
   "checklist": [
    "最长边对吗",
    "平方算对吗"
   ],
   "boundary": "勾股定理是已知直角求边，逆定理是判直角"
  },
  "action": "先圈最长边",
  "question": "先圈最长边"
 },
 {
  "id": "c25",
  "title": "平方根与定义域",
  "grade": "初二",
  "chapter": "实数",
  "mechanism": "知识缺口",
  "signal": "√a、√(x−1)有意义",
  "see": {
   "explicit": "看被开方数",
   "implicit": "被开方数非负，算术平方根非负",
   "goal": "列不等式求范围"
  },
  "route": {
   "basis": "忘了被开方数≥0",
   "wrong": "没列定义域",
   "breakpoint": "没列定义域"
  },
  "check": {
   "steps": [
    "圈被开方数",
    "列≥0",
    "解不等式"
   ],
   "verify": "取边界值验",
   "checklist": [
    "≥0写了吗",
    "分母不为0考虑了吗"
   ],
   "boundary": "立方根无此限制"
  },
  "action": "问：根号里面能是负数吗？",
  "question": "问：根号里面能是负数吗？"
 },
 {
  "id": "c26",
  "title": "二次根式化简",
  "grade": "初二",
  "chapter": "二次根式",
  "mechanism": "执行",
  "signal": "√12、√(a²)化简",
  "see": {
   "explicit": "把被开方数拆平方因数",
   "implicit": "√(a²)=|a|",
   "goal": "提平方因数到根号外"
  },
  "route": {
   "basis": "√(a²)直接写a",
   "wrong": "没加绝对值",
   "breakpoint": "没加绝对值"
  },
  "check": {
   "steps": [
    "拆平方因数",
    "提出根号",
    "判a符号"
   ],
   "verify": "平方验回",
   "checklist": [
    "绝对值考虑了吗",
    "化到最简了吗"
   ],
   "boundary": "最简二次根式被开方数无平方因数"
  },
  "action": "问：a是正是负？",
  "question": "问：a是正是负？"
 },
 {
  "id": "c27",
  "title": "分式方程验根",
  "grade": "初二",
  "chapter": "分式",
  "mechanism": "执行",
  "signal": "解分式方程",
  "see": {
   "explicit": "找最简公分母和分母为0的值",
   "implicit": "增根使分母为0",
   "goal": "去分母求解后必须验根"
  },
  "route": {
   "basis": "解完不验根",
   "wrong": "漏验根",
   "breakpoint": "漏验根"
  },
  "check": {
   "steps": [
    "记分母零点",
    "去分母求解",
    "代回验分母"
   ],
   "verify": "分母不为0验",
   "checklist": [
    "验根了吗",
    "增根舍了吗"
   ],
   "boundary": "整式方程不用验根"
  },
  "action": "最后一行必须写检验",
  "question": "最后一行必须写检验"
 },
 {
  "id": "c28",
  "title": "几何证明书写理由",
  "grade": "初二",
  "chapter": "全等三角形",
  "mechanism": "表达",
  "signal": "证明题步骤",
  "see": {
   "explicit": "每步结论找依据",
   "implicit": "每一步都要有理由",
   "goal": "结论后括号写定理名"
  },
  "route": {
   "basis": "跳步不写理由",
   "wrong": "理由缺失或写错",
   "breakpoint": "理由缺失或写错"
  },
  "check": {
   "steps": [
    "一步一理由",
    "标定理名",
    "顺序对应"
   ],
   "verify": "逐行查依据",
   "checklist": [
    "每步有理由吗",
    "定理名对吗"
   ],
   "boundary": "计算题可简写，证明题不行"
  },
  "action": "写完逐行指理由",
  "question": "写完逐行指理由"
 },
 {
  "id": "c29",
  "title": "中点辅助线倍长中线",
  "grade": "初二",
  "chapter": "全等三角形",
  "mechanism": "选路",
  "signal": "中线、中点构造全等",
  "see": {
   "explicit": "标中点和中线",
   "implicit": "倍长中线造全等",
   "goal": "延长中线一倍连线"
  },
  "route": {
   "basis": "乱作辅助线",
   "wrong": "没用中点条件",
   "breakpoint": "没用中点条件"
  },
  "check": {
   "steps": [
    "延长中线一倍",
    "连线造全等",
    "转化边角"
   ],
   "verify": "全等条件凑齐验",
   "checklist": [
    "倍长了吗",
    "全等条件够吗"
   ],
   "boundary": "中位线是连两中点，别混"
  },
  "action": "见中线想倍长",
  "question": "见中线想倍长"
 },
 {
  "id": "c30",
  "title": "方差意义",
  "grade": "初二",
  "chapter": "数据分析",
  "mechanism": "知识缺口",
  "signal": "比较两组数据稳定性",
  "see": {
   "explicit": "看平均数是否接近",
   "implicit": "方差越小越稳定",
   "goal": "先比平均再比方差"
  },
  "route": {
   "basis": "方差大说稳定",
   "wrong": "大小意义记反",
   "breakpoint": "大小意义记反"
  },
  "check": {
   "steps": [
    "比平均数",
    "比方差",
    "下结论"
   ],
   "verify": "方差小波动小",
   "checklist": [
    "平均接近吗",
    "方差小稳定记对了吗"
   ],
   "boundary": "平均数差很多时不能只看方差"
  },
  "action": "口诀：方差小，稳",
  "question": "口诀：方差小，稳"
 }
];

// v1.1.0 补：时间管理机制卡
cards.push(
{id:"c31",title:"考试时间分配先易后难",grade:"初二",chapter:"考试策略",mechanism:"时间管理",signal:"卷子做不完、压轴题耗太久",see:{explicit:"先扫全卷题量和分值",implicit:"会做的分先拿到手",goal:"给每类题设时间上限"},route:{basis:"卡住超3分钟先标记跳过",wrong:"死磕一道压轴丢后面基础分",breakpoint:"没设止损时间"},check:{steps:["扫卷","先做会做的","标记难题回头攻"],verify:"最后留10分钟检查",checklist:["难题标记了吗","检查时间留了吗"],boundary:"平时练习要限时训练才有效"},action:"问孩子：哪道题你耗最久？",question:"问孩子：哪道题你耗最久？"},
{id:"c32",title:"作业排序先数学后背诵",grade:"初一",chapter:"学习习惯",mechanism:"时间管理",signal:"作业拖到深夜、越写越慢",see:{explicit:"列今晚全部作业和预估时间",implicit:"精力最好的时段给最难的",goal:"数学先行限时完成"},route:{basis:"先难后易、番茄钟25分钟",wrong:"先抄写拖到没精力做数学",breakpoint:"没排序就开写"},check:{steps:["列清单","数学先行","25分钟一轮"],verify:"记录实际用时对比预估",checklist:["清单列了吗","手机放远了吗"],boundary:"考试前夜以复习检查为主"},action:"今晚陪孩子先列作业清单",question:"今晚陪孩子先列作业清单"}
);

// 批量导入 2026-12-30（new-初三.json）
cards.push(
{"id":"c33","title":"二次函数先选式子","grade":"初三","chapter":"二次函数","mechanism":"选路","signal":"给顶点、给交点、给三点，求解析式","see":{"explicit":"圈已知的是顶点、交点还是普通点","implicit":"y=a(x−h)²+k的顶点是(h,k)，括号里符号反着读","goal":"按已知条件选顶点式、交点式或一般式"},"route":{"basis":"给顶点用顶点式，给x轴交点用交点式，给三点用一般式","wrong":"不管给什么都设一般式，方程组算到崩","breakpoint":"没先看条件就动笔设式子"},"check":{"steps":["标出已知类型","选式子代入求a","写回解析式并读顶点"],"verify":"把顶点横坐标代入，看函数值是不是k","checklist":["(x+2)²的顶点横坐标读成−2了吗","a的符号和开口方向对得上吗","对称轴写成x=h了吗"],"boundary":"交点式y=a(x−x₁)(x−x₂)要先确认真与x轴有交点"},"action":"问孩子：这题给了顶点还是交点？你选哪个式子？","question":"先别算，你打算设哪个式子，为什么？"},
{"id":"c34","title":"判别式看交点个数","grade":"初三","chapter":"二次函数","mechanism":"条件识别","signal":"问抛物线与x轴交点个数、方程根的情况","see":{"explicit":"先写出a、b、c各自是多少","implicit":"交点个数就是方程ax²+bx+c=0实数根的个数","goal":"算Δ=b²−4ac，再和0比大小"},"route":{"basis":"Δ>0两个交点，Δ=0一个交点，Δ<0没有交点","wrong":"直接求根公式硬算，算不出就乱猜个数","breakpoint":"没把交点问题翻译成判别式"},"check":{"steps":["抄准a、b、c的符号","算Δ=b²−4ac","按Δ与0的大小下结论"],"verify":"再看开口方向和顶点纵坐标，符号对不对得上","checklist":["c的符号抄对了吗","−4ac这一步符号处理了吗","Δ=0时写的是一个交点吗"],"boundary":"二次项系数含参数时，先单独看它等于0的情形"},"action":"问孩子：先别求根，Δ算出来是正还是负？","question":"交点有几个，你是靠什么判断的？"},
{"id":"c35","title":"抛物线平移符号","grade":"初三","chapter":"二次函数","mechanism":"执行","signal":"抛物线向左、向右、向上、向下平移","see":{"explicit":"先化成顶点式y=a(x−h)²+k，标出原顶点","implicit":"平移只动顶点，a不变，开口形状不变","goal":"写出新顶点，再套回顶点式"},"route":{"basis":"左右平移改h，上下平移改k","wrong":"向右移就把括号里加号，越移越反","breakpoint":"凭感觉改符号，没先找新顶点"},"check":{"steps":["写原顶点(h,k)","按方向算新顶点","套y=a(x−新h)²+新k"],"verify":"把新顶点横坐标代入新式子，函数值应等于新k","checklist":["左移h变小、右移h变大了吗","a有没有被误改","括号里是x减新h吗"],"boundary":"一般式不能直接改常数项判左右，先配方"},"action":"让孩子先只报新顶点坐标，再写式子","question":"平移后顶点跑到哪了？先说坐标"},
{"id":"c36","title":"圆周角对同一条弧","grade":"初三","chapter":"圆","mechanism":"知识缺口","signal":"圆里出现圆周角、圆心角、直径","see":{"explicit":"标出角的两边交圆于哪两点，弧是哪一段","implicit":"同弧所对的圆周角相等，是圆心角的一半","goal":"先认弧，再用角的关系"},"route":{"basis":"直径所对的圆周角是90°，同弧圆周角相等","wrong":"看见圆里的角就说相等，不管对的弧","breakpoint":"没先确认是不是同一条弧"},"check":{"steps":["描出角所对的弧","找同弧的另一个角","用相等或一半列式"],"verify":"换一条同弧的角再算一遍，度数应一致","checklist":["两个角对的是同一条弧吗","用的是相等还是二倍关系","直角是不是直径所对的"],"boundary":"同弦所对的圆周角在弦两侧时互补，不相等"},"action":"问孩子：这个角对的是哪段弧？指给我看","question":"这两个角凭什么相等？对的弧一样吗？"},
{"id":"c37","title":"切线证明三步写全","grade":"初三","chapter":"圆","mechanism":"表达","signal":"证明某条直线是圆的切线","see":{"explicit":"看直线与圆的公共点是否已经明确","implicit":"切线判定要过半径外端且垂直于半径","goal":"连半径，证垂直，下结论"},"route":{"basis":"有公共点连半径证垂直，没公共点作垂线证d=r","wrong":"只写垂直就下结论，没交代连的是半径","breakpoint":"判定定理的两个条件只写了一个"},"check":{"steps":["连圆心与公共点得半径","证半径与直线垂直","写明所以是切线"],"verify":"回读证明，点在圆上、连半径、垂直三件事齐了吗","checklist":["公共点在圆上写明了吗","垂直证的是半径吗","结论句写了吗"],"boundary":"不知道公共点时不能硬连半径，改证圆心到直线距离等于r"},"action":"让孩子把证明念一遍，听三步齐不齐","question":"你连的那条线，凭什么叫半径？"},
{"id":"c38","title":"垂径定理先看条件","grade":"初三","chapter":"圆","mechanism":"条件识别","signal":"圆里有弦、弦心距、求半径或弦长","see":{"explicit":"标出弦、圆心、垂足，连半径","implicit":"过圆心且垂直于弦的线平分弦","goal":"凑出r²=(弦长/2)²+d²这个直角三角形"},"route":{"basis":"垂径定理把弦长问题变成勾股定理","wrong":"弦长直接当直角边，没先取一半","breakpoint":"忘了平分，半弦才是直角边"},"check":{"steps":["连半径，标垂足","写半弦长","用勾股定理列方程"],"verify":"算出的半径应比半弦长和弦心距都大","checklist":["弦取一半了吗","垂直条件用上了吗","未知数设的是半径吗"],"boundary":"平分弦的直径垂直于弦，要补一句这条弦不是直径"},"action":"问孩子：直角三角形的三条边分别是谁？","question":"弦长为什么要先除以2？"},
{"id":"c39","title":"相似对应顺序别写反","grade":"初三","chapter":"相似","mechanism":"表达","signal":"证明两三角形相似、写对应边比例","see":{"explicit":"标出相等的角和成比例的边","implicit":"相似符号两边的顶点顺序就是对应顺序","goal":"先定对应关系，再写比例式"},"route":{"basis":"两角相等，或两边成比例且夹角相等","wrong":"比例式凭感觉写，对应边张冠李戴","breakpoint":"没排对应顺序就写△ABC∽△DEF"},"check":{"steps":["按等角排对应顶点","写相似式","按顺序写对应边比例"],"verify":"任取一对对应边，比例应和相似比一致","checklist":["夹角是成比例两边的夹角吗","顶点顺序对应了吗","比例式分子分母方向一致吗"],"boundary":"两边成比例但角不是夹角，不能判定相似"},"action":"让孩子先口头报对应顶点，再动笔","question":"A对应谁？B对应谁？先说清再写"},
{"id":"c40","title":"三角函数对边邻边","grade":"初三","chapter":"锐角三角函数","mechanism":"知识缺口","signal":"直角三角形里求sin、cos、tan或边长","see":{"explicit":"圈定看的是哪个锐角，标对边、邻边、斜边","implicit":"对边邻边随所看的角变，斜边不变","goal":"sin=对/斜，cos=邻/斜，tan=对/邻"},"route":{"basis":"先定角，再认边，最后选函数名","wrong":"sin和cos记混，特殊角的值张冠李戴","breakpoint":"没标边就套公式"},"check":{"steps":["标对边、邻边、斜边","选sin、cos或tan","代入特殊角的值"],"verify":"用sin²A+cos²A=1验一遍","checklist":["sin30°=½、cos30°=√3/2记对了吗","对边是所看角对面的边吗","结果在0到1之间吗（tan除外）"],"boundary":"互余两角sinA=cos(90°−A)，别套到任意两角"},"action":"问孩子：站在这个角看，对边是哪条？","question":"sin30°和cos30°，哪个是½？"},
{"id":"c41","title":"解直角应用先画图","grade":"初三","chapter":"锐角三角函数","mechanism":"时间管理","signal":"测高、测距、仰角俯角、坡度，文字一大段","see":{"explicit":"把人、建筑、地面画成直角三角形，标已知边和角","implicit":"仰角俯角都是与水平线的夹角","goal":"三分钟内画完图、列出tan的式子"},"route":{"basis":"画图列式比在文字里想快得多","wrong":"读三遍题还不动笔，一题耗掉十分钟","breakpoint":"卡在读题，没把文字翻译成图"},"check":{"steps":["画直角三角形标数据","设未知边列tan式子","解方程写答句带单位"],"verify":"估一下结果量级，楼高算出几百米多半错了","checklist":["仰角标在水平线上了吗","眼睛离地高度加上了吗","单位和答句写了吗"],"boundary":"坡度i=铅直高度/水平距离，等于坡角的tan值"},"action":"计时让孩子只画图列式，先不求解","question":"图画出来了吗？直角在哪？"},
{"id":"c42","title":"概率先分放回不放回","grade":"初三","chapter":"概率","mechanism":"执行","signal":"摸球、抽签、转盘，两步试验求概率","see":{"explicit":"圈关键词：放回还是不放回","implicit":"不放回时第二步总数少一个","goal":"树状图列全所有等可能结果"},"route":{"basis":"先定每步有几种可能，再画树状图","wrong":"不放回还按原来的总数画分支","breakpoint":"没看清放回条件就画图"},"check":{"steps":["确认放回与否","画树状图数总结果","数有利结果写P=有利/总"],"verify":"分支总数应等于每步可能数相乘","checklist":["第二步总数变了吗","分支有漏有重吗","概率化到最简了吗"],"boundary":"结果不等可能时不能直接数个数求概率"},"action":"问孩子：摸完第一个，袋里还剩几个？","question":"这题放回吗？第二步有几种可能？"},
{"id":"c43","title":"韦达定理先查判别式","grade":"初三","chapter":"一元二次方程","mechanism":"条件识别","signal":"已知两根关系求参数、求x₁²+x₂²","see":{"explicit":"写出a、b、c，标题目给的根的关系","implicit":"有实数根才谈得上两根之和与积","goal":"用x₁+x₂=−b/a，x₁x₂=c/a列方程"},"route":{"basis":"先用韦达求参数，再用Δ≥0筛掉多余的","wrong":"求出参数直接交卷，忘了验Δ≥0","breakpoint":"把韦达当无条件公式"},"check":{"steps":["写两根和与积","代入关系求参数","逐个验Δ≥0取舍"],"verify":"把参数代回原方程，看是否真有实数根","checklist":["−b/a的负号写了吗","Δ≥0验了吗","x₁²+x₂²化成(x₁+x₂)²−2x₁x₂了吗"],"boundary":"a=0时不是一元二次方程，韦达不能用"},"action":"问孩子：求出的参数，方程真有根吗？","question":"用韦达之前，要先确认什么？"},
{"id":"c44","title":"反比例k的几何意义","grade":"初三","chapter":"反比例函数","mechanism":"知识缺口","signal":"双曲线上一点作垂线，求矩形或三角形面积","see":{"explicit":"标点坐标，画到两坐标轴的垂线","implicit":"面积是正数，要带绝对值","goal":"矩形面积=|k|，三角形面积=|k|/2"},"route":{"basis":"点在y=k/x上，横纵坐标乘积等于k","wrong":"面积直接写k，k为负时面积成负数","breakpoint":"忘了面积非负，丢了绝对值"},"check":{"steps":["确认点在双曲线上","写坐标乘积等于k","面积取|k|或|k|/2"],"verify":"看k的符号与点所在象限对不对得上","checklist":["绝对值加了吗","矩形还是三角形，分清了吗","k>0在一三象限、k<0在二四象限吗"],"boundary":"点不在双曲线上时，坐标乘积不等于k"},"action":"问孩子：面积能是负数吗？k要不要加绝对值？","question":"这个矩形面积和k是什么关系？"},
{"id":"c45","title":"旋转找对应点","grade":"初三","chapter":"旋转","mechanism":"选路","signal":"图形旋转、等边三角形共顶点、手拉手","see":{"explicit":"标旋转中心、旋转角、每条边的对应边","implicit":"旋转前后对应边、对应角相等","goal":"找出一组全等三角形当桥梁"},"route":{"basis":"等边加公共角凑夹角，用SAS证全等","wrong":"对应点找错，全等式子全乱","breakpoint":"没先定谁转到谁"},"check":{"steps":["标旋转中心和角度","写对应点和对应边","凑夹角证全等"],"verify":"对应边长度应相等，量一量或算一算","checklist":["旋转角是同一个吗","公共角加减对了吗","夹角是两边的夹角吗"],"boundary":"旋转方向和角度不一致时，不能直接套全等"},"action":"让孩子用手指沿旋转方向转一遍，报对应点","question":"这个点旋转后跑到哪？谁对应谁？"},
{"id":"c46","title":"将军饮马作对称","grade":"初三","chapter":"轴对称与最值","mechanism":"选路","signal":"直线上一动点，求PA+PB最小","see":{"explicit":"看两定点在直线同侧还是异侧","implicit":"对称后PA=PA′，折线变直线最短","goal":"作一点关于直线的对称点，连线找交点"},"route":{"basis":"同侧作对称化异侧，两点之间线段最短","wrong":"同侧直接连AB，交点当最优点","breakpoint":"没判断同侧异侧就连线"},"check":{"steps":["判同侧异侧","作对称点A′","连A′B交直线于P"],"verify":"验PA=PA′，最小值应等于A′B长","checklist":["对称轴是动点所在直线吗","最小值写的是A′B吗","P的位置求对了吗"],"boundary":"动点有范围限制时，交点不在范围内要取端点"},"action":"问孩子：两点在直线同侧还是异侧？","question":"为什么作对称后就能连直线了？"},
{"id":"c47","title":"压轴题先拿小问分","grade":"初三","chapter":"中考压轴","mechanism":"时间管理","signal":"期末或中考卷最后一题，多小问层层递进","see":{"explicit":"先扫全卷，标出每道大题的预计用时","implicit":"压轴第一问通常是送分入口，后面才难","goal":"先易后难，卡住标记跳过，留时间检查"},"route":{"basis":"按小问拿分，难问不拖住整张卷","wrong":"死磕最后一问，前面会做的没时间检查","breakpoint":"没设止损时间，一题耗到底"},"check":{"steps":["先做压轴第一问","卡超过五分钟标记跳过","最后留十分钟回头和检查"],"verify":"交卷前数一遍标记题，确认都回头看过","checklist":["每道题都动笔了吗","跳过的题标记了吗","粗心错的是哪一类，记下来了吗"],"boundary":"跳过不是放弃，顺序是先补会做的再啃难的"},"action":"陪孩子用真题计时练一次取舍，只看节奏","question":"这题卡了几分钟了？要不要先标记跳过？"}
);

// 批量导入 2026-12-30（new-高一.json）
cards.push(
{"id":"c48","title":"集合交并补先看全集","grade":"高一","chapter":"集合与常用逻辑用语","mechanism":"条件识别","signal":"出现A∩B、A∪B、∁ᵤA，尤其有补集","see":{"explicit":"先抄全集U，再圈A、B各自范围","implicit":"补集是相对全集说的，换U答案就变；端点取不取看≤还是<","goal":"数轴上先涂A、B，再读交并补"},"route":{"basis":"交取公共，并取全部，补取U里剩下的","wrong":"不看U直接写补集；端点开闭随手写","breakpoint":"不是粗心，是没把全集当条件圈出来"},"check":{"steps":["写清U","数轴涂A、B","逐段读结果并核端点"],"verify":"拿端点值代回，验它到底在不在集合里","checklist":["全集写了吗","端点开闭对吗","补集有没有超出U"],"boundary":"A、B是点集还是数集先分清，写法不能混"},"action":"问：这个补集，是在哪个全集里补？","question":"问：这个补集，是在哪个全集里补？"},
{"id":"c49","title":"充分必要先分清谁推谁","grade":"高一","chapter":"集合与常用逻辑用语","mechanism":"知识缺口","signal":"判断p是q的什么条件","see":{"explicit":"先写清p、q各是什么，别急着选","implicit":"p⇒q时p是q的充分条件，q⇒p时p是q的必要条件","goal":"两个方向都验，再下结论"},"route":{"basis":"画箭头：p⇒q通不通，q⇒p通不通","wrong":"看到p能推q就答必要，方向反了","breakpoint":"概念三问没过：定义没说清就套词"},"check":{"steps":["写p、q","验p⇒q","验q⇒p再命名"],"verify":"找反例：满足一边不满足另一边，箭头就断","checklist":["两个方向都验了吗","反例试了吗"],"boundary":"p、q等价时是充要；都推不出是既不充分也不必要"},"action":"问：箭头从谁指向谁？先画再答。","question":"问：箭头从谁指向谁？先画再答。"},
{"id":"c50","title":"基本不等式取等先验三条件","grade":"高一","chapter":"一元二次函数、方程和不等式","mechanism":"条件识别","signal":"求最值，式子像a+b、ab、x+1/x","see":{"explicit":"圈正数条件、定值、取等点","implicit":"a,b>0时a+b≥2√(ab)，等号在a=b时取","goal":"不光算出界，还要证明取得到"},"route":{"basis":"一正二定三相等，三条齐了才用","wrong":"x+1/x直接≥2，不看x正负；凑出常数却取不到等","breakpoint":"只记公式，忘了公式有门槛"},"check":{"steps":["验正数","凑定值","解a=b验取等"],"verify":"把取等点代回，看最值真能取到","checklist":["正数验了吗","积或和是定值吗","取等点在范围内吗"],"boundary":"x<0时x+1/x≤−2，方向别照抄"},"action":"问：这个等号，到底在哪一点取？","question":"问：这个等号，到底在哪一点取？"},
{"id":"c51","title":"函数定义域先列禁区","grade":"高一","chapter":"函数的概念与性质","mechanism":"条件识别","signal":"式子里有分母、根号、对数","see":{"explicit":"逐个圈分母、偶次根号、log真数","implicit":"分母≠0，√内≥0，log真数>0，三条同时成立","goal":"列不等式组，取交集"},"route":{"basis":"有几个禁区列几条，最后求交","wrong":"只看一个条件；log真数写成≥0","breakpoint":"条件漏检，不是算错"},"check":{"steps":["圈禁区","逐条列不等式","数轴取交集"],"verify":"拿端点和区间外各一个数代回验","checklist":["分母≠0了吗","根号内≥0了吗","真数>0了吗"],"boundary":"实际问题还要加现实范围，如长度>0"},"action":"期末先练：不求值，只报定义域。","question":"期末先练：不求值，只报定义域。"},
{"id":"c52","title":"单调性证明五步别跳","grade":"高一","chapter":"函数的概念与性质","mechanism":"表达","signal":"证明f(x)在某区间递增或递减","see":{"explicit":"先写区间，再任取x₁<x₂","implicit":"要证的是f(x₁)−f(x₂)的符号，不是代两个数","goal":"作差、变形、定号、结论，四段齐全"},"route":{"basis":"取值→作差→变形→定号→下结论","wrong":"代x=1、2就说递增；变形后不定号直接结论","breakpoint":"把举例当证明，表达断链"},"check":{"steps":["任取x₁<x₂","作差变形到能定号","写清符号与结论"],"verify":"检查变形每一步符号理由，如x₁−x₂<0","checklist":["任取写了吗","定号有依据吗","结论带区间了吗"],"boundary":"单调区间不能随便并，如1/x在(−∞,0)、(0,+∞)分别递减"},"action":"问：你取的是任意两个，还是恰好两个？","question":"问：你取的是任意两个，还是恰好两个？"},
{"id":"c53","title":"奇偶性先看定义域对称","grade":"高一","chapter":"函数的概念与性质","mechanism":"表达","signal":"判断奇函数、偶函数","see":{"explicit":"先写定义域，看是否关于原点对称","implicit":"偶：f(−x)=f(x)；奇：f(−x)=−f(x)，前提是−x也在定义域","goal":"先过对称关，再算f(−x)"},"route":{"basis":"定义域不对称，直接非奇非偶","wrong":"上来就化简f(−x)，定义域根本不对称","breakpoint":"跳过前提，公式算对也白算"},"check":{"steps":["查定义域对称","算f(−x)","与f(x)、−f(x)比"],"verify":"代一对相反数，如f(1)与f(−1)对一下","checklist":["定义域对称吗","f(−x)化简对吗"],"boundary":"f(x)=0在对称定义域上既奇又偶，别硬选一个"},"action":"问：定义域关于原点对称吗？先答这句。","question":"问：定义域关于原点对称吗？先答这句。"},
{"id":"c54","title":"指数运算先化同底","grade":"高一","chapter":"指数函数与对数函数","mechanism":"执行","signal":"aᵐ·aⁿ、(aᵐ)ⁿ、根式混在一起","see":{"explicit":"圈底数和指数，先看能不能化同底","implicit":"aᵐ·aⁿ=aᵐ⁺ⁿ，(aᵐ)ⁿ=aᵐⁿ，ⁿ√a=a^(1/n)（a>0）","goal":"统一成同底幂再算指数"},"route":{"basis":"同底乘加指数，幂的幂乘指数","wrong":"a²·a³=a⁶，把加指数做成乘","breakpoint":"两条法则记混，动手前没先念一遍"},"check":{"steps":["化同底","分清加还是乘指数","算完回看底数"],"verify":"代a=2小算一遍，验指数对不对","checklist":["同底了吗","负指数翻倒数了吗"],"boundary":"a⁰=1要a≠0；负数开偶次方在实数里不行"},"action":"问：这一步指数是相加还是相乘？","question":"问：这一步指数是相加还是相乘？"},
{"id":"c55","title":"对数运算先查真数","grade":"高一","chapter":"指数函数与对数函数","mechanism":"执行","signal":"log₂、ln、lg混算，化简求值","see":{"explicit":"先圈底数和真数，确认真数>0","implicit":"logₐ(MN)=logₐM+logₐN（M,N>0）；logₐMⁿ=n·logₐM","goal":"化同底或凑成logₐa=1、logₐ1=0"},"route":{"basis":"乘变加、除变减、幂提系数","wrong":"log₂(4+4)拆成log₂4+log₂4；真数是和不能拆","breakpoint":"法则用在加法上，对象看错了"},"check":{"steps":["查真数>0","看法则是乘除还是和","化同底再算"],"verify":"用定义验：a的几次方等于真数","checklist":["真数>0吗","拆的是乘积不是和吗","底数统一了吗"],"boundary":"底数a>0且a≠1，换底时新底也一样"},"action":"问：log里面是乘法，还是加法？","question":"问：log里面是乘法，还是加法？"},
{"id":"c56","title":"幂函数图像三十秒速判","grade":"高一","chapter":"指数函数与对数函数","mechanism":"时间管理","signal":"选择题比大小、认图像，出现xᵅ","see":{"explicit":"先看α正负，再看α与1大小","implicit":"在(0,+∞)上α>0递增、α<0递减；图像都过(1,1)","goal":"不描点，靠α定走向"},"route":{"basis":"先定增减，再看弯向，最后用(1,1)卡位置","wrong":"每个函数都描五点，时间全耗在选择题","breakpoint":"没把图像题当速判题做"},"check":{"steps":["看α正负定增减","看α与1比弯向","用(1,1)核对"],"verify":"代x=2或x=1/2，比谁在上面","checklist":["α正负看了吗","(1,1)过了吗"],"boundary":"α为分数时定义域可能受限，如√x要x≥0"},"action":"期末选择题：先报增减，再看选项。","question":"期末选择题：先报增减，再看选项。"},
{"id":"c57","title":"零点二分法先估轮次","grade":"高一","chapter":"函数与方程","mechanism":"时间管理","signal":"用二分法求零点近似值，给了精确度","see":{"explicit":"先圈区间[a,b]和精确度","implicit":"f(a)·f(b)<0保证区间里有零点；每二分一次区间减半","goal":"区间长度<精确度就停，取端点作近似"},"route":{"basis":"先算要分几次，再逐次取中点定符号","wrong":"一直算下去不停；中点符号判反，区间留错一半","breakpoint":"没先估轮次，计算失控耗时间"},"check":{"steps":["验f(a)·f(b)<0","取中点判符号留区间","长度达标就停"],"verify":"每轮新区间两端函数值仍异号","checklist":["异号验了吗","中点算对了吗","长度<精确度了吗"],"boundary":"f(a)·f(b)>0不代表没零点，可能有偶数个"},"action":"问：还要分几次？动手前先估。","question":"问：还要分几次？动手前先估。"},
{"id":"c58","title":"诱导公式奇变偶不变","grade":"高一","chapter":"三角函数","mechanism":"执行","signal":"sin(π/2+α)、cos(3π/2−α)这类化简","see":{"explicit":"先数π/2的倍数是奇数还是偶数","implicit":"奇变偶不变，符号看象限（把α看锐角）","goal":"先定函数名，再定符号"},"route":{"basis":"k为奇数sin变cos，k为偶数名不变","wrong":"sin(π/2+α)写成−cosα，符号看错象限","breakpoint":"名和符号两步混在一起算"},"check":{"steps":["数k奇偶定函数名","把α看锐角定象限","写符号"],"verify":"代α=30°小角验一遍正负","checklist":["函数名变了吗","符号按象限定了吗"],"boundary":"口诀里的符号是原函数在该象限的符号"},"action":"问：先变名，还是先定号？分两步说。","question":"问：先变名，还是先定号？分两步说。"},
{"id":"c59","title":"三角平移先提系数","grade":"高一","chapter":"三角函数","mechanism":"选路","signal":"y=sin(2x+π/3)由y=sin2x平移得到","see":{"explicit":"先把x的系数提出来：sin[2(x+π/6)]","implicit":"平移量看x加减多少，不是括号里常数本身","goal":"向左移π/6，不是π/3"},"route":{"basis":"先提系数，再读平移；左加右减对x而言","wrong":"看到+π/3就答左移π/3","breakpoint":"没提系数，平移量读错一倍"},"check":{"steps":["提x的系数","读x±h","左加右减下结论"],"verify":"代x=−π/6，验相位是否为0","checklist":["系数提了吗","左右方向对吗"],"boundary":"先平移再伸缩与先伸缩再平移，平移量不同"},"action":"问：括号里，x到底加了多少？","question":"问：括号里，x到底加了多少？"},
{"id":"c60","title":"正余弦定理选边角","grade":"高一","chapter":"平面向量及其应用","mechanism":"选路","signal":"解三角形，给边给角求未知","see":{"explicit":"标清已知是几边几角，有没有对边对角","implicit":"正弦定理a/sinA=b/sinB=2R；余弦定理c²=a²+b²−2ab·cosC","goal":"有对边对角优先正弦，三边或两边夹角用余弦"},"route":{"basis":"见对边对角用正弦，见夹角或三边用余弦","wrong":"两边及一边的对角只算一解，漏掉两解可能","breakpoint":"选定理前没数清边角搭配"},"check":{"steps":["标边角搭配","选正弦或余弦","查多解与角的范围"],"verify":"大边对大角，算出的角与边对得上吗","checklist":["对边对角齐了吗","两解查了吗","角和<180°吗"],"boundary":"SSA可能无解、一解或两解，不能默认一解"},"action":"问：已知的边，对面是哪个角？","question":"问：已知的边，对面是哪个角？"},
{"id":"c61","title":"向量数量积先选坐标还是定义","grade":"高一","chapter":"平面向量及其应用","mechanism":"选路","signal":"求a·b、夹角、垂直、模","see":{"explicit":"看题目给的是坐标，还是模与夹角","implicit":"a·b=|a||b|cosθ；坐标下a·b=x₁x₂+y₁y₂；非零向量垂直⇔a·b=0","goal":"给坐标用坐标，给模角用定义"},"route":{"basis":"有坐标走坐标，没坐标走定义","wrong":"把a·b算成向量；垂直条件写成x₁y₁+x₂y₂=0","breakpoint":"数量积是数不是向量，这关没过"},"check":{"steps":["看给坐标还是模角","选公式代入","查结果是数"],"verify":"夹角余弦应在[−1,1]内，超出必算错","checklist":["公式选对了吗","结果是数吗","垂直验a·b=0了吗"],"boundary":"a·b=0推出垂直要a、b非零"},"action":"问：数量积算出来，是数还是向量？","question":"问：数量积算出来，是数还是向量？"},
{"id":"c62","title":"复数模与共轭分清实虚部","grade":"高一","chapter":"复数","mechanism":"知识缺口","signal":"z=a+bi，求|z|、共轭、z·z̄","see":{"explicit":"先标实部a、虚部b（b是实数）","implicit":"|z|=√(a²+b²)；共轭z̄=a−bi；z·z̄=a²+b²=|z|²","goal":"模是非负实数，共轭只变虚部符号"},"route":{"basis":"模用勾股，共轭翻虚部符号","wrong":"|3+4i|写成3+4=7；共轭写成−3−4i","breakpoint":"把复数当实数加减，结构没看清"},"check":{"steps":["标实部虚部","模套√(a²+b²)","共轭只翻虚部符号"],"verify":"z·z̄算出来应是非负实数","checklist":["虚部是b不是bi吗","模是非负数吗"],"boundary":"纯虚数要a=0且b≠0，别漏b≠0"},"action":"问：虚部是几？是4，还是4i？","question":"问：虚部是几？是4，还是4i？"}
);

// 批量导入 2026-12-30（new-高二.json）
cards.push(
{"action":"今晚只练一件事：报出 a₁ 到 a₈ 走了几步","chapter":"数列","check":{"boundary":"a₁、d、n、aₙ、Sₙ 五个量，知三求二","checklist":["步数是 n−1 吗","Sₙ 里乘 n/2 了吗","项数和末项对得上吗"],"steps":["写 aₙ=a₁+(n−1)d","求和先算 a₁+aₙ 再乘 n/2","代 n=1、2 对照已知项"],"verify":"a₂−a₁ 应等于 d，S₁ 应等于 a₁"},"grade":"高二","id":"c63","mechanism":"条件识别","question":"问孩子：到第 8 项，到底加了几次 d？","route":{"basis":"aₙ=a₁+(n−1)d；Sₙ=n(a₁+aₙ)/2","breakpoint":"把下标 n 直接当步数","wrong":"写成 a₅=a₁+5d，多加一个 d"},"see":{"explicit":"圈 a₁、d、n，数清一共几项","goal":"先定项数，再选通项或求和公式","implicit":"从 a₁ 到 aₙ 只走 n−1 步"},"signal":"给 a₁、d 求 aₙ，或给几项求 Sₙ","title":"等差数列先数清走了几步"},
{"action":"让孩子用红笔圈出相减后的最后一项","chapter":"数列","check":{"boundary":"q=1 时不能这样除，直接按等差求和","checklist":["q 写对了吗","最后一项符号对吗","除以 1−q 了吗"],"steps":["写 Sₙ 和 qSₙ 并错位对齐","相减，中间化成等比求和","两边除以 1−q 得 Sₙ"],"verify":"代 n=1，S₁ 应等于第一项"},"grade":"高二","id":"c64","mechanism":"选路","question":"问孩子：错位以后，哪一项没有伙伴？","route":{"basis":"写 Sₙ，再写 qSₙ，错位对齐后相减","breakpoint":"qSₙ 的末项没单独盯住","wrong":"相减时最后一项符号写反，或整项漏掉"},"see":{"explicit":"分清哪部分等差、哪部分等比，圈公比 q","goal":"把 Sₙ 变成一个等比数列求和","implicit":"乘 q 后错一位，同次幂才能相减"},"signal":"通项是等差乘等比，如 (2n−1)·2ⁿ⁻¹ 求和","title":"等比错位相减别漏最后一项"},
{"action":"先只裂一项、验一项，再动笔求和","chapter":"数列","check":{"boundary":"差 2 时首尾各剩两项，别只留一项","checklist":["系数配了吗","剩下的项数对吗","首尾项符号对吗"],"steps":["看分母差，定系数","裂成两项之差","写出首尾剩下的项再求和"],"verify":"代 n=1 验裂项前后相等"},"grade":"高二","id":"c65","mechanism":"执行","question":"问孩子：分母差 2，前面为什么要乘 ½？","route":{"basis":"1/[n(n+1)]=1/n−1/(n+1)；1/[n(n+2)]=½(1/n−1/(n+2))","breakpoint":"裂完没回代验系数","wrong":"分母差 2 还不写 ½，结果大一倍"},"see":{"explicit":"看分母两个因式相差几","goal":"裂成两项之差，让中间项抵消","implicit":"差几，裂开时前面就配几分之一"},"signal":"通项是分式，分母是两个一次式相乘","title":"裂项相消先看分母差几"},
{"action":"把题里的“在”和“过”各圈一次再做","chapter":"导数及其应用","check":{"boundary":"f′(x₀) 不存在时切线可能竖直，要单独看","checklist":["切点定了吗","f(x₀) 和 f′(x₀) 分清了吗","方程过已知点吗"],"steps":["判在点还是过点","过点先设切点 (x₀,f(x₀)) 列方程","求 f′(x₀) 写切线方程"],"verify":"切点在曲线上，且斜率等于该点导数"},"grade":"高二","id":"c66","mechanism":"条件识别","question":"问孩子：这个点一定在切点位置上吗？","route":{"basis":"切点 (x₀,f(x₀))，斜率 k=f′(x₀)，方程 y−f(x₀)=f′(x₀)(x−x₀)","breakpoint":"没先设切点就求斜率","wrong":"把“过点”直接当切点代导数"},"see":{"explicit":"圈是“在点”还是“过点”","goal":"先定切点，再用斜率写方程","implicit":"在点就是切点，过点未必是切点"},"signal":"求曲线在某点、过某点的切线方程","title":"切线先分清在点还是过点"},
{"action":"以后这类题第一行只许写定义域","chapter":"导数及其应用","check":{"boundary":"多个单调区间分开写，不用并集符号硬连","checklist":["定义域写了吗","增减和 f′ 符号对吗","区间超出定义域了吗"],"steps":["先写定义域","求导并解符号不等式","与定义域取交集写区间"],"verify":"在每个区间取一个数，验 f′ 符号"},"grade":"高二","id":"c67","mechanism":"知识缺口","question":"问孩子：这个函数，x 能随便取吗？","route":{"basis":"定义域→求导→解 f′>0 和 f′<0→取交集","breakpoint":"第一行没写定义域","wrong":"解出区间就写，忘了 x>0 之类的限制"},"see":{"explicit":"先看 ln x、分式、根式给的限制","goal":"f′>0 求增区间，f′<0 求减区间，再与定义域取交集","implicit":"导数符号只在定义域内说话"},"signal":"求 f(x) 的单调递增、递减区间","title":"求单调区间先写定义域"},
{"action":"让孩子先口头分清：极值点和极值不是一回事","chapter":"导数及其应用","check":{"boundary":"开区间上最值可能不存在，极值却可以有","checklist":["变号了吗","极值写的是函数值吗","端点比了吗"],"steps":["求导找 f′=0 的点","列表判 f′ 是否变号","求最值时补算端点值再比较"],"verify":"想想 f(x)=x³ 在 x=0 处 f′=0 但无极值"},"grade":"高二","id":"c68","mechanism":"知识缺口","question":"问孩子：f′=0 的地方，函数一定拐弯吗？","route":{"basis":"列表看 f′ 符号变化；闭区间最值比较极值与端点值","breakpoint":"把驻点直接当极值点","wrong":"f′=0 就报极值，或求最值漏比端点"},"see":{"explicit":"分清问的是极值还是最值，区间开还是闭","goal":"极值看 f′ 变号，最值把端点一起比","implicit":"f′=0 只是候选，变号才有极值"},"signal":"求极大值、极小值，或闭区间上的最大值最小值","title":"极值看变号，最值比端点"},
{"action":"先只做一步：把两边改写成同一个 f 的样子","chapter":"函数与导数","check":{"boundary":"只有在单调区间内才能脱外层，定义域先行","checklist":["两边结构真的一样吗","单调性写了吗","ln 的真数大于 0 吗"],"steps":["把两边凑成同一结构 f(□)=f(□)","写明 f 的单调性","脱掉外层，解 □=□ 并验定义域"],"verify":"把解代回原式，看两边是否相等"},"grade":"高二","id":"c69","mechanism":"选路","question":"问孩子：这两边能不能穿上同一件外套？","route":{"basis":"如 eᵃ+a=eᵇ+b，设 f(t)=eᵗ+t，f 单调递增，所以 a=b","breakpoint":"没先凑同构就硬算","wrong":"直接消掉 e 和 ln，或两边乱取对数"},"see":{"explicit":"找 e 的指数和 ln 的真数，看结构像不像","goal":"降维成 □=□ 的普通方程或不等式","implicit":"把两边凑成 f(□)=f(□)，再靠单调性脱外层"},"signal":"式子里同时有 eˣ 和 ln x，硬算算不动","title":"指对同构：先凑成同一个样子"},
{"action":"动笔前先在草稿上写一句：对称还是不对称","chapter":"圆锥曲线","check":{"boundary":"对称式直接韦达，非对称才用这套拆法","checklist":["对称性判了吗","Δ>0 验了吗","斜率不存在讨论了吗"],"steps":["联立直线与曲线，写 x₁+x₂ 和 x₁x₂","用和与所求式解出 x₁、x₂","代入积式求参数，并验 Δ>0"],"verify":"解出的 x₁、x₂ 代回，和与积都对得上"},"grade":"高二","id":"c70","mechanism":"选路","question":"问孩子：交换 x₁ 和 x₂，这个式子变不变？","route":{"basis":"设 x₁+x₂=S、x₁+2x₂=m，则 x₂=m−S、x₁=2S−m，代入 x₁x₂=P","breakpoint":"没判断对称性就套韦达","wrong":"把 x₁+2x₂ 硬凑成 (x₁+x₂)+x₂ 后卡住"},"see":{"explicit":"看所求式对 x₁、x₂ 是否对称","goal":"用 x₁+x₂ 和所求式联立，解出 x₁、x₂ 再代入 x₁x₂","implicit":"不对称就不能直接套韦达，要先拆"},"signal":"直线交圆锥曲线，条件里出现 x₁+2x₂ 这类不对称式","title":"非对称韦达：先拆出 x₁ 和 x₂"},
{"action":"算完 e 先自问一句：它比 1 小吗？","chapter":"圆锥曲线","check":{"boundary":"焦点在 x 轴还是 y 轴不影响 e，但影响方程写法","checklist":["a 是最大边吗","c² 是相减吗","e<1 吗"],"steps":["比较分母定 a² 和 b²","用 c²=a²−b² 求 c","算 e=c/a 并看是否小于 1"],"verify":"e 必须在 0 和 1 之间，超出就回头查"},"grade":"高二","id":"c71","mechanism":"知识缺口","question":"问孩子：椭圆的 e 能大于 1 吗？","route":{"basis":"c²=a²−b²，e=c/a，0<e<1","breakpoint":"a、b 认反，或公式记串","wrong":"套成双曲线的 c²=a²+b²，算出 e>1 还不回头"},"see":{"explicit":"先认准哪个分母是 a²，a 是最大的","goal":"先定 a、b，再求 c，最后算 e","implicit":"椭圆里 c²=a²−b²，e=c/a 在 0 和 1 之间"},"signal":"求椭圆离心率 e，或由 e 反求 a、b","title":"椭圆离心率别把 c 算反"},
{"action":"以后不背比值，只练“右边变 0”这一步","chapter":"圆锥曲线","check":{"boundary":"a=b 时是等轴双曲线，渐近线 y=±x 且互相垂直","checklist":["焦点轴看清了吗","正负号都写了吗","过原点吗"],"steps":["写标准方程","把右边 1 改成 0","开方整理成 y=±kx"],"verify":"渐近线过原点，斜率正负成对出现"},"grade":"高二","id":"c72","mechanism":"条件识别","question":"问孩子：把 1 换成 0，方程变成什么？","route":{"basis":"x²/a²−y²/b²=1 令右边为 0，得 y=±(b/a)x","breakpoint":"背公式没看焦点位置","wrong":"焦点在 y 轴还写 y=±(b/a)x，比值记反"},"see":{"explicit":"先看焦点在 x 轴还是 y 轴","goal":"不用背 b/a 还是 a/b，现场推","implicit":"把方程右边的 1 换成 0，就是渐近线"},"signal":"求双曲线的渐近线方程","title":"双曲线渐近线令右边为 0"},
{"action":"这类题先写弦长式，卡住也先把韦达写全","chapter":"圆锥曲线","check":{"boundary":"不过焦点的弦不能用这式，要用 √(1+k²)|x₁−x₂|","checklist":["p 和 2p 分清了吗","漏加 p 了吗","直线过焦点确认了吗"],"steps":["设直线并与抛物线联立","韦达写 x₁+x₂","代入 |AB|=x₁+x₂+p"],"verify":"通径时 x₁=x₂=p/2，弦长应为 2p"},"grade":"高二","id":"c73","mechanism":"时间管理","question":"问孩子：不求坐标，能不能先写出弦长？","route":{"basis":"y²=2px（p>0）焦点弦长 |AB|=x₁+x₂+p，且 x₁x₂=p²/4","breakpoint":"没先写结论式就埋头解方程组","wrong":"求出两点坐标再算距离，耗时还易错；或漏加 p"},"see":{"explicit":"确认直线过焦点，圈 p 的值","goal":"先写 |AB|=x₁+x₂+p，再用韦达代入","implicit":"焦点弦不用硬算两点坐标，设而不求"},"signal":"过焦点的直线交抛物线，求弦长 |AB|","title":"抛物线焦点弦先写弦长式再算"},
{"action":"写完证明，逐行数一遍三个条件","chapter":"立体几何","check":{"boundary":"线在面内不是线面平行，两者没有公共点才叫平行","checklist":["a⊄α 写了吗","b⊂α 写了吗","a∥b 证了吗"],"steps":["写目标线在面外","写参照线在面内","证两线平行后下结论"],"verify":"逐条对：面外、面内、平行，缺一不可"},"grade":"高二","id":"c74","mechanism":"表达","question":"问孩子：这三句话，你写全了吗？","route":{"basis":"a⊄α，b⊂α，a∥b，则 a∥α","breakpoint":"结论对了，书写丢条件","wrong":"只写 a∥b 就推出 a∥α，条件缺两个"},"see":{"explicit":"找面内一条线，看它和目标线是否平行","goal":"把 a⊄α、b⊂α、a∥b 写全再下结论","implicit":"判定要三条件：线在面外、线在面内、两线平行"},"signal":"证明一条直线与一个平面平行","title":"线面平行证明三句话写全"},
{"action":"动笔前先在图旁写一个字：锐，或钝","chapter":"空间向量与立体几何","check":{"boundary":"题目只要锐二面角时才取绝对值，看清问法","checklist":["锐钝判了吗","法向量求对了吗","符号对得上图吗"],"steps":["看图判二面角锐钝","求两平面法向量 n₁、n₂","算余弦并按锐钝定符号"],"verify":"余弦正负与图上锐钝一致"},"grade":"高二","id":"c75","mechanism":"时间管理","question":"问孩子：这个二面角看着像锐角还是钝角？","route":{"basis":"cosθ=±(n₁·n₂)/(|n₁||n₂|)，符号由锐钝决定","breakpoint":"没先判锐钝就套公式","wrong":"算完直接取绝对值，钝角答成锐角"},"see":{"explicit":"先看图，估二面角是锐角还是钝角","goal":"先定符号，再算 cos，避免算完返工","implicit":"法向量夹角与二面角相等或互补"},"signal":"用向量法求二面角或其余弦值","title":"二面角先判锐钝再用法向量"},
{"action":"建系前先指着图说出三条垂线","chapter":"空间向量与立体几何","check":{"boundary":"找不到三垂直时先作垂线，或改用基向量法","checklist":["三轴两两垂直吗","坐标顺序 x、y、z 对吗","中点坐标取平均了吗"],"steps":["找三垂直定原点和轴向","逐点写坐标，中点用平均","求法向量时列 n·a=0、n·b=0"],"verify":"挑一条已知长度，用坐标距离验一遍"},"grade":"高二","id":"c76","mechanism":"执行","question":"问孩子：这三条线，两两都垂直吗？","route":{"basis":"以垂足或顶点为原点，三条垂线为 x、y、z 轴","breakpoint":"没验垂直就写坐标","wrong":"随便抓一个顶点建系，轴不垂直硬算"},"see":{"explicit":"找一个点出发三条两两垂直的线","goal":"原点和三轴定了，再逐点写坐标","implicit":"没有三垂直，坐标系就立不起来"},"signal":"立体几何用坐标法求角、求距离","title":"空间建系先找三条垂线"},
{"action":"列式前先写一句话：我按什么分类","chapter":"计数原理","check":{"boundary":"平均分组且组无区别时，要除以组数的阶乘","checklist":["分类标准写了吗","有序无序判对了吗","重复漏数查了吗"],"steps":["判有序无序，定分类或分步","特殊元素、特殊位置优先处理","列式后查重复和遗漏"],"verify":"缩小数字枚举一遍，或用总数减对立面验"},"grade":"高二","id":"c77","mechanism":"表达","question":"问孩子：交换顺序，算不算新的一种？","route":{"basis":"有序用排列 A，无序用组合 C；先选后排防重复","breakpoint":"没写标准就开始乘加","wrong":"分类标准含糊，重复数或漏数"},"see":{"explicit":"先判有序还是无序，圈特殊元素和特殊位置","goal":"先写分类标准，再列式计算","implicit":"分类用加法，分步用乘法，标准要不重不漏"},"signal":"选人、排队、分组等计数问题","title":"排列组合先写清分类还是分步"}
);

// 批量导入 2026-12-30（new-高三.json）
cards.push(
{"action":"拿一道含参导数题，先只写分界点清单，不求解","chapter":"导数","check":{"boundary":"驻点在区间外时函数在区间内单调，不能硬报极值","checklist":["a=0 单独讨论了吗","驻点在定义域内吗","端点重合时归入哪一类写清了吗"],"steps":["求 f′(x) 并因式分解","列分界点：系数零、Δ 零、驻点等于端点","按分界点切参数范围，逐段写单调表"],"verify":"每个参数段取一个具体 a 值，代回看 f′(x) 符号是否与结论一致"},"grade":"高三","id":"c78","mechanism":"选路","question":"问自己：这道题的分界点有几个，分别从哪来？","route":{"basis":"f′(x) 因式分解后，看每个因子的零点是否落在定义域内","breakpoint":"没先解出分界点就开始分情况，越分越乱","wrong":"随手分 a>0、a<0，漏掉 a=0 和驻点出界的情况"},"see":{"explicit":"圈定义域、参数位置、问的是单调还是极值","goal":"先列全分界点，再逐段判 f′(x) 符号","implicit":"分界点只有三类：系数为 0、判别式 Δ=0、驻点与区间端点重合"},"signal":"含参求单调、极值，f′(x) 符号随 a 变","title":"导数压轴分类讨论先找分界点"},
{"action":"做恒成立题前，先在草稿纸写一句：我除的是正还是负","chapter":"函数与导数","check":{"boundary":"开区间端点取不到时，等号能不能带要代回原式判，不能一律去掉","checklist":["除数为 0 的 x 单独验了吗","不等号翻没翻对吗","g(x) 最值在 D 内取得到吗"],"steps":["判除数在 D 上的符号，必要时分段","分离参数得 a≥g(x) 或 a≤g(x)","求 g(x) 最值，写出 a 的范围"],"verify":"取 a 的边界值代回原式，查 ∀x 是否真的成立"},"grade":"高三","id":"c79","mechanism":"条件识别","question":"问自己：分离时除的那个式子，在范围内恒正、恒负还是变号？","route":{"basis":"分离后求 g(x) 在 D 上的最大值或最小值，再定 a 的界","breakpoint":"分离那一步除数符号没判，后面全错","wrong":"除以含 x 的式子时不看正负，不等号该翻没翻"},"see":{"explicit":"圈量词 ∀、x 的范围 D、不等号方向","goal":"把 a 单独分离到一边，另一边只剩 x","implicit":"a≥g(x) 对一切 x 成立，等价于 a≥g(x) 的上确界"},"signal":"∀x∈D 恒成立、求参数 a 的范围","title":"恒成立分离参数先看除数符号"},
{"action":"练一道定值题，只写设线、联立、韦达三行就停，检查框架","chapter":"圆锥曲线","check":{"boundary":"直线与曲线相切或无交点时韦达式不能用，先看 Δ","checklist":["斜率不存在单独验了吗","Δ>0 写了吗","分母为 0 的情形排除了吗"],"steps":["设直线方程，注明斜率不存在的情形","联立得二次方程，写 Δ>0 和韦达式","目标量代入韦达，化简看参数是否消掉"],"verify":"取一个具体 k 值算一遍数值，和所得定值对不对得上"},"grade":"高三","id":"c80","mechanism":"执行","question":"问自己：我要证的量，能不能只用 x₁+x₂ 和 x₁x₂ 表示？","route":{"basis":"设 y=kx+m，联立消元，用 x₁+x₂、x₁x₂ 表达目标量","breakpoint":"没把目标量化成韦达式，就陷进坐标运算","wrong":"一上来设点坐标硬算，式子越写越长"},"see":{"explicit":"圈曲线方程、直线过的已知点、要证的定点或定值","goal":"把目标量写成 k、m 的式子，再用韦达代入消参","implicit":"定值就是表达式化简后参数 k、m 全部消掉"},"signal":"直线过定点、斜率之积为定值、面积为定值","title":"圆锥曲线定点定值先设线再韦达"},
{"action":"做范围题先写一行：我统一成角还是边，为什么","chapter":"解三角形","check":{"boundary":"角趋于 0 或 π 时三角形退化，端点通常取不到，范围要写开区间","checklist":["角的范围写了吗","等号条件与三角形条件冲突吗","范围端点是开还是闭判了吗"],"steps":["用正弦或余弦定理统一边角","化成单变量函数或不等式，标明变量范围","求范围并查等号或端点能否取到"],"verify":"把取等时的边角代回，看是否满足 A+B+C=π 和已知条件"},"grade":"高三","id":"c81","mechanism":"条件识别","question":"问自己：目标式里现在有几个未知量，能不能变成一个？","route":{"basis":"边多用余弦定理加基本不等式，角多用正弦定理化为一个角的函数","breakpoint":"没统一变量就动手，式子里两个未知量互相牵制","wrong":"边角混着写，既用不了不等式也求不了函数范围"},"see":{"explicit":"圈已知边角条件、目标量、角的范围 A+B+C=π","goal":"把目标统一成只含角或只含边的式子再求范围","implicit":"a=2R sinA，边和角可以互相转化；角在 (0,π) 内 sinA>0"},"signal":"求边、角、面积的范围或最值","title":"解三角形范围先把边角统一"},
{"action":"把 1/n²、1/(n(n+1))、1/(2ⁿ) 三种通项的裂项式默写一遍","chapter":"数列","check":{"boundary":"1/(n(n−1)) 在 n=1 时无意义，裂项必须从 n≥2 开始","checklist":["放大方向对吗（证小于要放大）","首项单独处理了吗","裂项相消后剩哪几项写清了吗"],"steps":["先留出首项或前几项不动","其余项放大成裂项式并求和","合并后与目标上界比较"],"verify":"取 n=2、3 算前几项的和，看离上界还有多少余量"},"grade":"高三","id":"c82","mechanism":"选路","question":"问自己：我放大的这一项，求和后还压得住目标上界吗？","route":{"basis":"证和小于常数要逐项放大；n≥2 时 1/n²<1/(n(n−1))=1/(n−1)−1/n","breakpoint":"只想着能裂项，没算放大后的总和还够不够小","wrong":"放大太狠，裂项求和后反而超过要证的上界"},"see":{"explicit":"圈通项形式、要证的上界、n 从几开始","goal":"把每一项放大成能裂项相消的式子","implicit":"1/(n(n+1))=1/n−1/(n+1)，裂项后中间全消"},"signal":"证明数列和小于某常数，如 Σ1/n²<2","title":"数列放缩先想裂项，放大别过头"},
{"action":"以后每道分布列题，算完概率先求和，写在草稿纸边上","chapter":"概率","check":{"boundary":"二项分布要求每次独立且概率不变，无放回抽取不能套","checklist":["概率和等于 1 吗","有放回无放回分清了吗","期望落在 X 取值范围内吗"],"steps":["列全 X 的所有取值","逐个算 P(X=xᵢ) 并求和验 1","E(X)=Σxᵢpᵢ，D(X)=E(X²)−[E(X)]²"],"verify":"概率和不为 1 就回头查漏了哪个取值或计数错在哪"},"grade":"高三","id":"c83","mechanism":"执行","question":"问自己：这几次抽取互相影响吗，概率变不变？","route":{"basis":"无放回用超几何计数，有放回独立重复才用二项分布 E(X)=np","breakpoint":"X 取值漏了或概率算错，期望跟着全错","wrong":"不管抽取方式，看到次数就套二项分布"},"see":{"explicit":"圈 X 的取值范围、抽取方式是有放回还是无放回","goal":"先列全 X 的取值，再逐个算概率","implicit":"所有 P(X=xᵢ) 之和必须等于 1，这是免费的质检"},"signal":"求分布列、期望 E(X)、方差 D(X)","title":"分布列先查概率和为 1"},
{"action":"用 1000 人的具体数字，把一道条件概率题重算一遍","chapter":"概率","check":{"boundary":"P(B)=0 时条件概率无定义，不能硬套公式","checklist":["竖线后是已知条件吗","全概率的 Bᵢ 互斥且不重不漏吗","分母 P(B)>0 吗"],"steps":["写清条件事件和目标事件","画树状图，第一层放来源或条件","按公式代入，分母是条件事件的概率"],"verify":"结果应在 0 到 1 之间；再用具体人数例子粗算一遍对照"},"grade":"高三","id":"c84","mechanism":"知识缺口","question":"问自己：题目说已经发生的是哪件事，我要求的是哪件事？","route":{"basis":"来源不止一种时用全概率 P(A)=ΣP(Bᵢ)P(A|Bᵢ)，Bᵢ 互斥且并为全集","breakpoint":"条件方向一反，整道题的模型就错了","wrong":"把 P(阳性|患病) 直接当成 P(患病|阳性)"},"see":{"explicit":"圈已知条件是谁、要求的是谁","goal":"先分清 P(A|B) 和 P(B|A) 不是一回事","implicit":"P(A|B)=P(AB)/P(B)，竖线后面是已经发生的条件"},"signal":"已知发生求概率、两种来源混合、阳性里真病的比例","title":"条件概率别把方向看反"},
{"action":"把最近一道回归题的结论句重写一遍，带上单位","chapter":"统计","check":{"boundary":"相关不等于因果；超出样本范围外推预测不可靠，要说明","checklist":["x 和 y 没写反吗","预测的 x 在样本范围内吗","结论写了单位和方向吗"],"steps":["先算 x̄、ȳ，再算 b̂ 和 â","写回归方程并代入预测","结论写清：x 每增加 1 单位，y 平均变化多少"],"verify":"把 x=x̄ 代入，ŷ 应等于 ȳ；r 的符号应与 b̂ 一致"},"grade":"高三","id":"c85","mechanism":"表达","question":"问自己：我的结论句里，谁随谁变、变多少，写清了吗？","route":{"basis":"b̂=Σ(xᵢ−x̄)(yᵢ−ȳ)/Σ(xᵢ−x̄)²，â=ȳ−b̂x̄","breakpoint":"变量方向没定清，斜率的含义就说反了","wrong":"x、y 写反，或算完只报数字不写结论"},"see":{"explicit":"圈解释变量 x、响应变量 y、样本数据范围","goal":"算对系数，并把结论写成能读懂的话","implicit":"回归直线必过样本中心 (x̄,ȳ)，b̂ 与 r 同号"},"signal":"求回归方程 ŷ=b̂x+â、相关系数 r、预测值","title":"回归分析结论要写清方向和范围"},
{"action":"找一道点面距离题，先只写选哪个底面、为什么好算","chapter":"立体几何","check":{"boundary":"底面选的点必须与顶点构成同一三棱锥，换错顶点体积就变了","checklist":["高是垂直距离不是斜棱长吗","底面面积公式用对了吗","V 的两种算法指的是同一三棱锥吗"],"steps":["选易算底面和对应高，求体积 V","算目标面的面积 S","由 h=3V/S 得点面距离"],"verify":"距离应不大于该点到平面内任一点的线段长，量级对不对"},"grade":"高三","id":"c86","mechanism":"选路","question":"问自己：这个三棱锥哪个面的面积和高最容易算？","route":{"basis":"先找一个底面和高都现成的方向算 V，再换到目标面解 h","breakpoint":"只盯着作垂线，没想到距离可以由体积反求","wrong":"硬找垂足做辅助线，垂足位置半天定不下来"},"see":{"explicit":"圈要求的距离、已知的棱长和垂直关系","goal":"选面积好算的面作底，已知高求体积，再反求所求高","implicit":"同一三棱锥换个底面，体积不变：⅓S₁h₁=⅓S₂h₂"},"signal":"求点到平面距离、线面角，三棱锥体积可算","title":"点面距离卡住时换底面用体积法"},
{"action":"默写 sin2α、cos2α 三种形式和辅助角公式，各配一个例子","chapter":"三角函数","check":{"boundary":"齐次式同除 cos²α 的前提是 cosα≠0，为 0 时要单独验","checklist":["α 的象限定了吗","开方符号判了吗","除以 cosα 前确认它不为 0 了吗"],"steps":["先统一角：倍角、半角、和差角","再统一名：切化弦或弦化切","用 α 范围定符号，写最终结果"],"verify":"取一个满足条件的特殊角代入，化简前后数值是否相等"},"grade":"高三","id":"c87","mechanism":"知识缺口","question":"问自己：这道题先变角还是先变名，α 在哪个象限？","route":{"basis":"a sinx+b cosx=√(a²+b²) sin(x+φ)，其中 cosφ=a/√(a²+b²)、sinφ=b/√(a²+b²)","breakpoint":"角的范围没用上，符号就定错了","wrong":"开方取 sinα=±√(1−cos²α) 时不看象限，符号随手取正"},"see":{"explicit":"圈角的倍半关系、函数名、α 的范围","goal":"统一角和函数名，化成一个角的一个函数","implicit":"cos2α=2cos²α−1=1−2sin²α，选哪式看已知量"},"signal":"化简求值、a sinx+b cosx、已知 sinα 求 cos2α","title":"三角恒等变换先看角再看名"},
{"action":"做交点题先列三行：单调段、极值、端点值，再下结论","chapter":"函数","check":{"boundary":"开区间端点取不到，端点处的函数值只能用极限判断符号","checklist":["定义域端点代入了吗","相切情形单独讨论了吗","每段至多一个零点的理由写了吗"],"steps":["作差 h(x)=f(x)−g(x)，求导分单调段","算极值点与端点处 h 的值或极限","逐段数零点，相切和端点情形单独列"],"verify":"把临界参数值代回，方程是否真的出现重根或端点根"},"grade":"高三","id":"c88","mechanism":"条件识别","question":"问自己：极值点处函数值是正还是负，端点呢？","route":{"basis":"求导分单调段，看极值点和端点处 h 的符号变化","breakpoint":"没算极值点函数值，图像画得再像也定不了个数","wrong":"只画个大概图像就数交点，端点和相切情形全靠猜"},"see":{"explicit":"圈定义域、参数位置、问的是几个解","goal":"把交点问题转成 h(x) 在各单调段上的零点问题","implicit":"f(x)=g(x) 等价于 h(x)=f(x)−g(x) 的零点；严格单调区间至多一个零点"},"signal":"方程解的个数、两图像交点个数、含参零点","title":"交点个数看极值点函数值符号"},
{"action":"做绝对值题先在草稿纸画数轴标零点，再动笔分段","chapter":"不等式","check":{"boundary":"c<0 时 |ax+b|≤c 无解；平方去绝对值只在两边都非负时可用","checklist":["每段解与分段范围取交集了吗","端点取不取验了吗","右端常数为负的情形考虑了吗"],"steps":["找全部零点并在数轴上排序","逐段去绝对值解不等式，与该段范围取交集","合并各段解集，端点代回原式验"],"verify":"在解集内、外各取一个数代回原式，方向对不对"},"grade":"高三","id":"c89","mechanism":"表达","question":"问自己：零点有几个，分成几段，每段符号是什么？","route":{"basis":"c≥0 时 |ax+b|≤c 等价于 −c≤ax+b≤c；多绝对值按零点分段","breakpoint":"没先定零点分段，每段的符号都是猜的","wrong":"两边直接平方，或去绝对值时不变号"},"see":{"explicit":"圈每个绝对值的零点、不等号方向、右端常数符号","goal":"按零点分段去掉绝对值，或用几何意义直接读范围","implicit":"|x−a| 是数轴上 x 到 a 的距离，|x−a|+|x−b| 最小值是 |a−b|"},"signal":"|x−a|+|x−b|、|ax+b|≤c、含绝对值的恒成立","title":"绝对值不等式先找零点再分段"},
{"action":"练一道转化题，强制自己多写一行 x、y 的范围","chapter":"坐标系与参数方程","check":{"boundary":"只有方向向量是单位向量 (cosα,sinα) 时，|t| 才是距离","checklist":["x、y 范围写了吗","ρ 的符号约定影响曲线吗","直线参数 t 的几何意义用对了吗"],"steps":["用 x=ρcosθ、y=ρsinθ 或消参法转化","由参数范围推出 x、y 的范围","写普通方程并注明范围"],"verify":"在原方程取一个参数值算点坐标，代入新方程是否满足"},"grade":"高三","id":"c90","mechanism":"知识缺口","question":"问自己：参数取遍时，点能走完整条曲线吗，还是只有一段？","route":{"basis":"ρ=2cosθ 两边乘 ρ 得 ρ²=2ρcosθ，即 x²+y²=2x","breakpoint":"只顾消参数，没问参数能取到哪些值","wrong":"消参后只写方程，丢掉 x、y 的取值范围，曲线多出一截"},"see":{"explicit":"圈方程类型、参数 t 或 θ 的范围","goal":"化成普通方程，并把参数带来的范围限制带上","implicit":"x=ρcosθ、y=ρsinθ、ρ²=x²+y²，这是转化的全部依据"},"signal":"极坐标方程化直角坐标、参数方程化普通方程","title":"极坐标参数方程转化别丢范围"},
{"action":"下次模考给选填压轴设 4 分钟上限，超时先标记跳过","chapter":"选填策略","check":{"boundary":"题目要求严格成立时，等号或退化情形不能拿来排除选项","checklist":["特殊值满足全部条件吗","超时了吗，该标记跳过吗","剩下的选项还需要第二组值吗"],"steps":["列条件清单，选满足全部条件的特殊值","代入逐个排除选项","剩两个以上时换第二个特殊值再排"],"verify":"回头查特殊值是否违反任一条件，如分母不为 0、三角形不退化"},"grade":"高三","id":"c91","mechanism":"时间管理","question":"问自己：这个特殊值满足全部条件吗，我还剩多少时间？","route":{"basis":"取直角、等腰、x=0 或 1、a=b 等最简情形代入选项验证","breakpoint":"取值前没核对全部条件，尤其严格不等和不退化要求","wrong":"特殊值不满足某个隐藏条件，排除掉的反而是正确答案"},"see":{"explicit":"圈全部条件、选项差异、这题给自己留几分钟","goal":"用满足条件的特殊情形快速排除错误选项","implicit":"特殊值只能排除选项，不能代替证明；取的值必须满足全部条件"},"signal":"选填最后一题、条件抽象、选项是范围或大小关系","title":"选填压轴特殊值法先设时限"},
{"action":"下次模考记录每道大题的起止时间，考后复盘一次","chapter":"考试策略","check":{"boundary":"时间分配因人而异，用自己模考数据调，别照抄别人的分钟数","checklist":["每类题的时限提前定了吗","卡题真的跳过了吗","预留检查时间了吗"],"steps":["开考先扫全卷，标出有把握和压轴题","第一遍限时推进，卡题标记后立刻跳过","留出检查时间，再回攻标记题的第 1 小问"],"verify":"模考后统计：跳过的题里几道其实会做，死磕的题拿到多少分"},"grade":"高三","id":"c92","mechanism":"时间管理","question":"问自己：这道题再花 5 分钟，换得回后面那道会做的题吗？","route":{"basis":"两遍走：第一遍做有把握的，卡住标记跳过；第二遍按性价比回攻","breakpoint":"没有止损线，时间被最难的题先吃掉","wrong":"在一道压轴题上死磕，后面会做的题没时间写"},"see":{"explicit":"圈全卷题量、自己各题型的平时用时、卡题记录","goal":"先把会做的分稳稳拿到，再回头攻难题","implicit":"压轴题第一小问往往可做，分步写过程本身就有分"},"signal":"模考总差几道没做完、压轴题耗掉大段时间","title":"高考时间分配先易后难两遍走"}
);
module.exports = cards;
