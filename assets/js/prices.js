/* ==========================================================================
   行情数据（唯一数据源）
   --------------------------------------------------------------------------
   改价只需改这一个文件：改完刷新页面，首页「今日行情」和 products.html 的
   行情表会同步更新。products.html 里保留了一份静态表格作为无 JS 时的兜底，
   两者内容保持一致即可。

   字段说明
   - name    品名
   - cat     分类（花菜类 / 叶菜类 / 根茎类 / 瓜果类 / 豆类 / 水生类）
   - spec    规格
   - origin  产地
   - season  上市期
   - price   参考价（数字，元/斤）
   - trend   up 涨 / down 跌 / flat 平
   - delta   较昨日变动（元）
   - pack    包装方式
   - moq     起步量
   ========================================================================== */
window.HUACAI_MARKET = {
  /* 每次改价请同步更新日期 */
  updated: "2026-12-05",
  unit: "元/斤",
  note: "参考价为产地装车价区间中值，随当日田间收购价浮动，实际以电话/微信报价为准。",
  items: [
    {
      name: "有机花菜（松花菜）",
      cat: "花菜类",
      spec: "单球 1.2–1.8 斤",
      origin: "张港镇及周边",
      season: "9 月 – 次年 4 月",
      price: 1.45,
      trend: "up",
      delta: 0.1,
      pack: "网袋 / 纸箱",
      moq: "6.8 米车起"
    },
    {
      name: "白花菜（紧花）",
      cat: "花菜类",
      spec: "单球 1.5–2.2 斤",
      origin: "张港镇及周边",
      season: "9 月 – 次年 4 月",
      price: 1.05,
      trend: "flat",
      delta: 0,
      pack: "网袋 / 纸箱",
      moq: "6.8 米车起"
    },
    {
      name: "西兰花",
      cat: "花菜类",
      spec: "单颗 0.8–1.2 斤",
      origin: "张港镇及周边",
      season: "9 月 – 次年 4 月",
      price: 2.2,
      trend: "up",
      delta: 0.15,
      pack: "泡沫箱 / 纸箱",
      moq: "6.8 米车起"
    },
    {
      name: "红菜薹",
      cat: "叶菜类",
      spec: "鲜薹 25–35 cm",
      origin: "张港镇及周边",
      season: "11 月 – 次年 3 月",
      price: 2.6,
      trend: "down",
      delta: -0.2,
      pack: "捆扎 / 塑料筐",
      moq: "3 吨起"
    },
    {
      name: "大白菜",
      cat: "叶菜类",
      spec: "单棵 4–6 斤",
      origin: "张港镇及周边",
      season: "10 月 – 次年 2 月",
      price: 0.35,
      trend: "flat",
      delta: 0,
      pack: "网袋",
      moq: "13 米车起"
    },
    {
      name: "甘蓝（圆包菜）",
      cat: "叶菜类",
      spec: "单颗 2–3 斤",
      origin: "张港镇及周边",
      season: "5 月 – 12 月",
      price: 0.48,
      trend: "down",
      delta: -0.05,
      pack: "网袋",
      moq: "13 米车起"
    },
    {
      name: "芹菜",
      cat: "叶菜类",
      spec: "株高 50–60 cm",
      origin: "张港镇及周边",
      season: "10 月 – 次年 4 月",
      price: 1.15,
      trend: "up",
      delta: 0.05,
      pack: "捆扎 / 网袋",
      moq: "3 吨起"
    },
    {
      name: "蒜苗",
      cat: "叶菜类",
      spec: "鲜苗 40–50 cm",
      origin: "张港镇及周边",
      season: "11 月 – 次年 4 月",
      price: 2.15,
      trend: "flat",
      delta: 0,
      pack: "捆扎 / 塑料筐",
      moq: "3 吨起"
    },
    {
      name: "白萝卜",
      cat: "根茎类",
      spec: "单根 1.5–2.5 斤",
      origin: "张港镇及周边",
      season: "9 月 – 次年 3 月",
      price: 0.4,
      trend: "flat",
      delta: 0,
      pack: "网袋 / 散装",
      moq: "13 米车起"
    },
    {
      name: "胡萝卜",
      cat: "根茎类",
      spec: "单根 0.4–0.7 斤",
      origin: "张港镇及周边",
      season: "10 月 – 次年 2 月",
      price: 0.85,
      trend: "up",
      delta: 0.05,
      pack: "网袋 / 纸箱",
      moq: "6.8 米车起"
    },
    {
      name: "土豆",
      cat: "根茎类",
      spec: "单个 0.4–0.8 斤",
      origin: "张港镇及周边",
      season: "5 月 – 7 月",
      price: 0.95,
      trend: "flat",
      delta: 0,
      pack: "网袋",
      moq: "13 米车起"
    },
    {
      name: "莴笋",
      cat: "根茎类",
      spec: "单根 1–1.5 斤",
      origin: "张港镇及周边",
      season: "10 月 – 次年 4 月",
      price: 1.0,
      trend: "down",
      delta: -0.08,
      pack: "捆扎 / 塑料筐",
      moq: "3 吨起"
    },
    {
      name: "莲藕",
      cat: "水生类",
      spec: "整节 1–2 斤",
      origin: "天门及周边产区",
      season: "9 月 – 次年 2 月",
      price: 2.0,
      trend: "up",
      delta: 0.1,
      pack: "塑料筐 / 纸箱",
      moq: "3 吨起"
    },
    {
      name: "黄瓜",
      cat: "瓜果类",
      spec: "条长 25–30 cm",
      origin: "张港镇及周边",
      season: "5 月 – 9 月",
      price: 1.3,
      trend: "flat",
      delta: 0,
      pack: "纸箱 / 塑料筐",
      moq: "3 吨起"
    },
    {
      name: "冬瓜",
      cat: "瓜果类",
      spec: "单个 15–25 斤",
      origin: "张港镇及周边",
      season: "6 月 – 10 月",
      price: 0.45,
      trend: "flat",
      delta: 0,
      pack: "散装 / 网袋",
      moq: "13 米车起"
    },
    {
      name: "毛豆",
      cat: "豆类",
      spec: "鲜荚 3 粒为主",
      origin: "张港镇及周边",
      season: "6 月 – 9 月",
      price: 2.4,
      trend: "flat",
      delta: 0,
      pack: "网袋 / 塑料筐",
      moq: "3 吨起"
    }
  ]
};
