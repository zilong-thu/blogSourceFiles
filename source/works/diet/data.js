/**
 * 饮食计算器的食物数据。
 *
 * 字段：
 *   g      分组（需出现在 DIET_GROUPS 里）
 *   per    营养数据和单价的计量基准：'100g' / '100ml' 按每 100 计；'个' 按每 1 个计
 *   unit   分量输入的单位；step 为 +/- 按钮的步长；def 为添加时的默认分量
 *   kcal / p / c / f / fb   每 per 的热量(kcal)、蛋白质、碳水（总碳水，含纤维）、脂肪、膳食纤维(g)
 *   price  每 per 的参考单价（新加坡超市粗略价，可在页面上直接改）
 *
 * 数据为常见参考值（参考 USDA FoodData Central 等）。
 */
window.DIET_GROUPS = ['蛋奶', '肉类水产', '主食', '蔬果'];

window.DIET_FOODS = [
  { id: 'egg',         price: 0.3,  g: '蛋奶',     name: '鸡蛋',     note: '整个，大号',          en: 'Egg, whole (large)',        per: '个',    unit: '个', step: 1,  def: 1,   kcal: 72,  p: 6.3,  c: 0.4,  f: 4.8, fb: 0 },
  { id: 'milk',        price: 0.35, g: '蛋奶',     name: '牛奶',     note: '全脂',                en: 'Whole milk',                per: '100ml', unit: 'ml', step: 50, def: 100, kcal: 63,  p: 3.2,  c: 4.8,  f: 3.4, fb: 0 },
  { id: 'skim',        price: 0.33, g: '蛋奶',     name: '牛奶',     note: '脱脂',                en: 'Skim milk',                 per: '100ml', unit: 'ml', step: 50, def: 100, kcal: 35,  p: 3.4,  c: 5.0,  f: 0.1, fb: 0 },
  { id: 'beef',        price: 3.5,  g: '肉类水产', name: '牛肉',     note: '瘦肉（里脊 / 牛腿）', en: 'Beef, lean',                per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 125, p: 21.5, c: 0,    f: 4.2, fb: 0 },
  { id: 'beef80',      price: 1.8,  g: '肉类水产', name: '牛肉',     note: '肥瘦牛肉末',          en: 'Ground beef, 80% lean',     per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 254, p: 17.2, c: 0,    f: 20.0, fb: 0 },
  { id: 'pork',        price: 1.5,  g: '肉类水产', name: '猪肉',     note: '瘦肉（里脊）',        en: 'Pork loin, lean',           per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 143, p: 21.0, c: 0,    f: 5.9, fb: 0 },
  { id: 'porkbelly',   price: 1.8,  g: '肉类水产', name: '猪肉',     note: '五花肉',              en: 'Pork belly',                per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 518, p: 9.3,  c: 0,    f: 53.0, fb: 0 },
  { id: 'cbreast',     price: 1.0,  g: '肉类水产', name: '鸡胸肉',   note: '去皮，生重',          en: 'Chicken breast, skinless',  per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 120, p: 22.5, c: 0,    f: 2.6, fb: 0 },
  { id: 'cbreastcooked', price: 1.3, g: '肉类水产', name: '鸡胸肉',  note: '去皮，熟重（不加油）', en: 'Chicken breast, roasted',   per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 165, p: 31.0, c: 0,    f: 3.6, fb: 0 },
  { id: 'cbreastskin', price: 0.9,  g: '肉类水产', name: '鸡胸肉',   note: '带皮',                en: 'Chicken breast, with skin', per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 172, p: 20.9, c: 0,    f: 9.3, fb: 0 },
  { id: 'cthigh',      price: 1.0,  g: '肉类水产', name: '鸡腿肉',   note: '去皮',                en: 'Chicken thigh, skinless',   per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 121, p: 19.7, c: 0,    f: 4.1, fb: 0 },
  { id: 'cthighskin',  price: 0.8,  g: '肉类水产', name: '鸡腿肉',   note: '带皮',                en: 'Chicken thigh, with skin',  per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 221, p: 16.5, c: 0,    f: 16.6, fb: 0 },
  { id: 'salmon',      price: 4.0,  g: '肉类水产', name: '三文鱼',   note: '养殖',                en: 'Atlantic salmon, farmed',   per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 208, p: 20.4, c: 0,    f: 13.4, fb: 0 },
  { id: 'toast',       price: 0.42, g: '主食',     name: '吐司面包', note: '白吐司，1 片约 30g',  en: 'White bread',               per: '100g',  unit: 'g',  step: 30, def: 30,  kcal: 265, p: 9.0,  c: 49.0, f: 3.2, fb: 2.7 },
  { id: 'wwtoast',     price: 0.55, g: '主食',     name: '吐司面包', note: '全麦',                en: 'Whole wheat bread',         per: '100g',  unit: 'g',  step: 30, def: 30,  kcal: 252, p: 12.4, c: 42.7, f: 3.5, fb: 6.0 },
  { id: 'rice',        price: 0.15, g: '主食',     name: '米饭',     note: '熟重',                en: 'White rice, cooked',        per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 130, p: 2.7,  c: 28.2, f: 0.3, fb: 0.4 },
  { id: 'potato',      price: 0.35, g: '主食',     name: '土豆',     note: '生重',                en: 'Potato',                    per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 77,  p: 2.0,  c: 17.5, f: 0.1, fb: 2.1 },
  { id: 'sweetpotato', price: 0.4,  g: '主食',     name: '红薯',     note: '生重',                en: 'Sweet potato',              per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 86,  p: 1.6,  c: 20.1, f: 0.1, fb: 3.0 },
  { id: 'oats',        price: 0.9,  g: '主食',     name: '燕麦片',   note: '干重',                en: 'Rolled oats',               per: '100g',  unit: 'g',  step: 10, def: 40,  kcal: 379, p: 13.2, c: 67.7, f: 6.5, fb: 10.1 },
  { id: 'broccoli',    price: 0.8,  g: '蔬果',     name: '西兰花',   note: '生重',                en: 'Broccoli',                  per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 34,  p: 2.8,  c: 6.6,  f: 0.4, fb: 2.6 },
  { id: 'banana',      price: 0.35, g: '蔬果',     name: '香蕉',     note: '去皮，1 根约 120g',   en: 'Banana',                    per: '100g',  unit: 'g',  step: 50, def: 100, kcal: 89,  p: 1.1,  c: 22.8, f: 0.3, fb: 2.6 }
];

// 首次打开时的列表
window.DIET_START = [{ id: 'egg', amount: '2' }, { id: 'milk', amount: '250' }, { id: 'toast', amount: '60' }];

// 默认每日目标；meals 为每天吃几餐，每餐目标 = 每日目标 ÷ meals（页面上可改）
window.DIET_TARGET = { kcal: 2000, p: 140, c: 214, f: 65, fb: 30, meals: 2 };
