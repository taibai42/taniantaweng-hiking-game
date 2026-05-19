"use strict";

const SAVE_KEY = "taniantaweng-sea-line-save-v1";

const difficulties = {
  light: {
    label: "轻装马帮",
    budget: 680,
    stats: { energy: 88, warmth: 82, morale: 80, acclimation: 68 },
    supplies: { food: 8, fuel: 5, water: 4, meds: 1, cash: 220, battery: 96 },
    risk: -0.06
  },
  self: {
    label: "半自助",
    budget: 560,
    stats: { energy: 84, warmth: 78, morale: 76, acclimation: 62 },
    supplies: { food: 7, fuel: 4, water: 3, meds: 1, cash: 160, battery: 90 },
    risk: 0
  },
  storm: {
    label: "雨季硬闯",
    budget: 460,
    stats: { energy: 78, warmth: 72, morale: 70, acclimation: 56 },
    supplies: { food: 6, fuel: 3, water: 3, meds: 0, cash: 120, battery: 84 },
    risk: 0.1
  }
};

const gearCatalog = [
  {
    id: "shell",
    name: "三层冲锋衣",
    price: 72,
    weight: 1.1,
    text: "风雨中保住体温，冰雹天额外稳定。",
    bonus: { rain: 7, cold: 4 }
  },
  {
    id: "down",
    name: "高蓬羽绒服",
    price: 86,
    weight: 0.9,
    text: "夜里和垭口低温更安全。",
    bonus: { cold: 9, camp: 6 }
  },
  {
    id: "tent",
    name: "高山帐",
    price: 78,
    weight: 2.4,
    text: "湿冷营地恢复更多体力。",
    bonus: { camp: 10 }
  },
  {
    id: "poles",
    name: "登山杖",
    price: 34,
    weight: 0.7,
    text: "碎石坡和下撤路少耗膝盖。",
    bonus: { energy: 5, scree: 6 }
  },
  {
    id: "drybag",
    name: "防水袋",
    price: 28,
    weight: 0.3,
    text: "暴雨中保住睡袋和干粮。",
    bonus: { rain: 4, supplies: 1 }
  },
  {
    id: "medkit",
    name: "高原药包",
    price: 44,
    weight: 0.4,
    text: "高反事件可少付出代价。",
    bonus: { altitude: 9 },
    supplies: { meds: 1 }
  },
  {
    id: "satphone",
    name: "卫星电话",
    price: 112,
    weight: 0.5,
    text: "绝境时可触发救援结局。",
    bonus: { rescue: 1 }
  },
  {
    id: "porter",
    name: "马帮驮包",
    price: 128,
    weight: -4,
    text: "减负明显，但也可能等马耽误。",
    bonus: { load: 11 }
  },
  {
    id: "guide",
    name: "向导协作",
    price: 150,
    weight: 0,
    text: "雾天和岔路更稳，适合第一次进山。",
    bonus: { route: 12, rescue: 1 }
  },
  {
    id: "gps",
    name: "双机轨迹",
    price: 66,
    weight: 0.2,
    text: "大雾和无路迹地形少走冤枉路。",
    bonus: { route: 9, fog: 8 },
    supplies: { battery: 8 }
  },
  {
    id: "powerbank",
    name: "大容量电源",
    price: 42,
    weight: 0.6,
    text: "保住轨迹、照片和夜里照明。",
    bonus: { battery: 1 },
    supplies: { battery: 28 }
  },
  {
    id: "filter",
    name: "滤水器",
    price: 38,
    weight: 0.3,
    text: "沿溪路段补水更从容。",
    bonus: { water: 8 },
    supplies: { water: 1 }
  },
  {
    id: "extraFood",
    name: "两日余粮",
    price: 58,
    weight: 1.6,
    text: "天气窗口变差时不至于立刻断粮。",
    bonus: { supplies: 4 },
    supplies: { food: 2 }
  },
  {
    id: "spikes",
    name: "防滑冰爪",
    price: 46,
    weight: 0.5,
    text: "雪坡、湿草坡和碎石下撤更安全。",
    bonus: { scree: 7, snow: 6 }
  },
  {
    id: "gaiters",
    name: "防水雪套",
    price: 24,
    weight: 0.3,
    text: "冷雨、雪线和湿草甸减少失温。",
    bonus: { rain: 3, cold: 3 }
  },
  {
    id: "repair",
    name: "修补包",
    price: 26,
    weight: 0.2,
    text: "帐篷、背包和鞋底出问题时能补一手。",
    bonus: { camp: 3, supplies: 2 }
  },
  {
    id: "camera",
    name: "轻量相机",
    price: 54,
    weight: 0.7,
    text: "不提升生存率，但能把揉错晴天变成更好的结局。",
    bonus: { morale: 5 },
    supplies: { battery: -6 }
  },
  {
    id: "oxygen",
    name: "便携氧气",
    price: 62,
    weight: 0.9,
    text: "高反临界时多一点缓冲。",
    bonus: { altitude: 12 }
  }
];

const routeMeta = {
  sea: {
    name: "看海线",
    title: "他念他翁：看海线",
    subtitle: "大米勇看海子线",
    distance: "56km",
    passes: "4 个 5000m 级垭口",
    window: "6 天窗口",
    hidden: "揉错晴天隐藏结局",
    start: "拉岗村",
    end: "地泵牧场",
    budgetBonus: 0,
    dayLimit: 10,
    supplyBoost: { food: 0, fuel: 0, water: 0, meds: 0, cash: 0, battery: 0 },
    successTitle: "抵达地泵",
    successText: "你穿过揉错，顺着河谷抵达地泵牧场。不是每一片云都会散开，但你把队伍完整带出了山。"
  },
  yandeng: {
    name: "盐登线",
    title: "他念他翁：盐登线",
    subtitle: "盐井到登巴村的长线穿越",
    distance: "117km",
    passes: "6 个 5000m 左右垭口",
    window: "9 天窗口",
    hidden: "揉错晴天隐藏结局",
    start: "盐井古盐田",
    end: "登巴村",
    budgetBonus: 150,
    dayLimit: 14,
    supplyBoost: { food: 3, fuel: 2, water: 1, meds: 0, cash: 70, battery: 8 },
    successTitle: "走通盐登",
    successText: "你从盐井一路走到登巴村，盐田、海子、垭口和长河谷被压缩进一段漫长的行记。长线没有侥幸，只有每天都没断掉的判断。"
  },
  tamei: {
    name: "他梅线",
    title: "他念他翁：他梅线",
    subtitle: "他念他翁到梅里雪山连穿",
    distance: "155km",
    passes: "8 个高海拔垭口",
    window: "12 天窗口",
    hidden: "梅里云开隐藏结局",
    start: "拉岗村",
    end: "梅里水",
    budgetBonus: 320,
    dayLimit: 18,
    supplyBoost: { food: 5, fuel: 3, water: 2, meds: 1, cash: 120, battery: 16 },
    successTitle: "抵达梅里水",
    successText: "你从他念他翁一路走进梅里雪山的阴影，石海、森林、河谷和远处的雪峰都被留在身后。梅里水的炊烟升起来时，这条长线终于闭合。"
  }
};

const routeSets = {
  sea: [
    {
      from: "拉岗村",
      to: "一字泵草甸",
      distance: 8,
      gain: 900,
      altitude: "3500m → 4400m",
      risk: 0.12,
      tags: ["gain", "meadow"],
      scene: "土路逐渐消失，牧道沿着河谷抬升，身后的村子变成一小片烟火。",
      landmark: "一字泵草甸"
    },
    {
      from: "一字泵草甸",
      to: "切坛营地",
      distance: 10,
      gain: 520,
      altitude: "4400m → 4350m",
      risk: 0.18,
      tags: ["pass", "lake", "scree"],
      scene: "加米错在风里变色，龚拉垭口压着云，碎石坡像刚冷却的铁。",
      landmark: "加米错"
    },
    {
      from: "切坛营地",
      to: "南加曲隆",
      distance: 10,
      gain: 260,
      altitude: "4350m → 4250m",
      risk: 0.16,
      tags: ["forest", "rain", "withdraw"],
      scene: "火烧林之后是花海，溪水把云雾切成一段一段，南加曲隆藏在谷底。",
      landmark: "南加曲隆"
    },
    {
      from: "南加曲隆",
      to: "双湖营地",
      distance: 12,
      gain: 720,
      altitude: "4250m → 4700m",
      risk: 0.24,
      tags: ["pass", "lake", "altitude"],
      scene: "无名海子接连出现，大米勇雪山时隐时现，风从湖面直吹到骨缝里。",
      landmark: "双湖"
    },
    {
      from: "双湖营地",
      to: "耍拉垭口",
      distance: 7,
      gain: 360,
      altitude: "4700m → 4970m",
      risk: 0.28,
      tags: ["pass", "scree", "fog"],
      scene: "耍拉垭口就在云后，最后几百米没有一句废话，每一步都算数。",
      landmark: "耍拉垭口"
    },
    {
      from: "耍拉垭口",
      to: "揉错",
      distance: 5,
      gain: -270,
      altitude: "4970m → 4700m",
      risk: 0.2,
      tags: ["lake", "scree", "final"],
      scene: "垭口下方忽然开阔，揉错像一枚蓝色火种，安静地嵌在石坡之后。",
      landmark: "揉错"
    },
    {
      from: "揉错",
      to: "地泵牧场",
      distance: 4,
      gain: -520,
      altitude: "4700m → 4180m",
      risk: 0.12,
      tags: ["exit", "river"],
      scene: "离开湖边后，河谷重新有了草色，远处的牧场烟气让人终于敢喘一口气。",
      landmark: "地泵牧场"
    }
  ],
  yandeng: [
    {
      from: "盐井古盐田",
      to: "拉岗村",
      distance: 12,
      gain: 850,
      altitude: "2650m → 3500m",
      risk: 0.14,
      tags: ["gain", "village"],
      scene: "盐田在澜沧江边闪着白光，之字形土路把热气一点点甩在身后。",
      landmark: "拉岗村"
    },
    {
      from: "拉岗村",
      to: "一字泵草甸",
      distance: 12,
      gain: 900,
      altitude: "3500m → 4400m",
      risk: 0.18,
      tags: ["gain", "meadow", "altitude"],
      scene: "长线第一天真正开始，背包比看海线更沉，河谷尽头的云像一道门。",
      landmark: "一字泵草甸"
    },
    {
      from: "一字泵草甸",
      to: "切坛营地",
      distance: 13,
      gain: 520,
      altitude: "4400m → 4350m",
      risk: 0.23,
      tags: ["pass", "lake", "scree"],
      scene: "加米错只是序章，碎石坡之后还有更长的山脊在等。",
      landmark: "加米错"
    },
    {
      from: "切坛营地",
      to: "南加曲隆",
      distance: 14,
      gain: 260,
      altitude: "4350m → 4250m",
      risk: 0.2,
      tags: ["forest", "rain", "withdraw"],
      scene: "花海和火烧林把路线放软了一点，但溪水声提醒你还远远没到中段。",
      landmark: "南加曲隆"
    },
    {
      from: "南加曲隆",
      to: "双湖营地",
      distance: 15,
      gain: 720,
      altitude: "4250m → 4700m",
      risk: 0.29,
      tags: ["pass", "lake", "altitude"],
      scene: "海子一个接一个抬高，风从湖面过来，像在给长线重新定价。",
      landmark: "双湖"
    },
    {
      from: "双湖营地",
      to: "耍拉垭口",
      distance: 11,
      gain: 360,
      altitude: "4700m → 4970m",
      risk: 0.33,
      tags: ["pass", "scree", "fog"],
      scene: "垭口之前没有多余的风景，只有乱石、雾、心跳和越来越短的句子。",
      landmark: "耍拉垭口"
    },
    {
      from: "耍拉垭口",
      to: "揉错",
      distance: 8,
      gain: -270,
      altitude: "4970m → 4700m",
      risk: 0.25,
      tags: ["lake", "scree", "final"],
      scene: "揉错在长线里不是终点，而是一枚蓝色的中途奖章。",
      landmark: "揉错"
    },
    {
      from: "揉错",
      to: "错浪波营地",
      distance: 12,
      gain: 430,
      altitude: "4700m → 4860m",
      risk: 0.31,
      tags: ["pass", "lake", "snow", "altitude"],
      scene: "离开揉错之后，海子群变得更冷清，路迹像被风吹散的线。",
      landmark: "错浪波"
    },
    {
      from: "错浪波营地",
      to: "扎玉河谷",
      distance: 12,
      gain: -760,
      altitude: "4860m → 4300m",
      risk: 0.27,
      tags: ["pass", "scree", "river", "withdraw"],
      scene: "碎石坡一路把人送进河谷，水声变大，膝盖也开始有自己的意见。",
      landmark: "扎玉河谷"
    },
    {
      from: "扎玉河谷",
      to: "登巴村",
      distance: 8,
      gain: -620,
      altitude: "4300m → 3700m",
      risk: 0.16,
      tags: ["exit", "river", "village"],
      scene: "河谷往 318 国道方向打开，登巴村的屋顶像从云底慢慢浮出来。",
      landmark: "登巴村"
    }
  ],
  tamei: [
    {
      from: "拉岗村",
      to: "一字泵草甸",
      distance: 12,
      gain: 900,
      altitude: "3500m → 4400m",
      risk: 0.18,
      tags: ["gain", "meadow", "altitude"],
      scene: "这次不是看海线的短程试探，队伍从拉岗出发，背包里装着通往梅里的十几天。",
      landmark: "一字泵草甸"
    },
    {
      from: "一字泵草甸",
      to: "切坛营地",
      distance: 13,
      gain: 520,
      altitude: "4400m → 4350m",
      risk: 0.24,
      tags: ["pass", "lake", "scree"],
      scene: "加米错在风里闪了一下，后面还有更多海子、垭口和没有名字的石坡。",
      landmark: "加米错"
    },
    {
      from: "切坛营地",
      to: "南加曲隆",
      distance: 14,
      gain: 260,
      altitude: "4350m → 4250m",
      risk: 0.21,
      tags: ["forest", "rain", "withdraw"],
      scene: "火烧林和花海从脚边铺开，溪水声变大，长线的第一个下撤念头也变清楚。",
      landmark: "南加曲隆"
    },
    {
      from: "南加曲隆",
      to: "双湖营地",
      distance: 15,
      gain: 720,
      altitude: "4250m → 4700m",
      risk: 0.3,
      tags: ["pass", "lake", "altitude"],
      scene: "大米勇雪山在云里断续出现，湖面越漂亮，脚下的代价越实在。",
      landmark: "双湖"
    },
    {
      from: "双湖营地",
      to: "耍拉垭口",
      distance: 11,
      gain: 360,
      altitude: "4700m → 4970m",
      risk: 0.34,
      tags: ["pass", "scree", "fog"],
      scene: "垭口风从侧面打过来，雾把队伍拉成一条细线，每个人都只看得见前一个背影。",
      landmark: "耍拉垭口"
    },
    {
      from: "耍拉垭口",
      to: "揉错",
      distance: 8,
      gain: -270,
      altitude: "4970m → 4700m",
      risk: 0.27,
      tags: ["lake", "scree", "final"],
      scene: "揉错像长线中途的一口深呼吸，但梅里还在更远处，不能把这里当终点。",
      landmark: "揉错"
    },
    {
      from: "揉错",
      to: "错浪波营地",
      distance: 12,
      gain: 430,
      altitude: "4700m → 4860m",
      risk: 0.34,
      tags: ["pass", "lake", "snow", "altitude"],
      scene: "离开揉错之后，海子群更冷，路迹更淡，队伍开始真正进入他梅线的后半场。",
      landmark: "错浪波"
    },
    {
      from: "错浪波营地",
      to: "木孔雪山远眺点",
      distance: 14,
      gain: 520,
      altitude: "4860m → 5050m",
      risk: 0.38,
      tags: ["pass", "fog", "snow", "altitude"],
      scene: "木孔雪山在很远处露出冷白的肩线，像在提醒你：两个山系之间没有轻松的连接。",
      landmark: "木孔雪山远眺点"
    },
    {
      from: "木孔雪山远眺点",
      to: "查格腊子山麓",
      distance: 13,
      gain: -680,
      altitude: "5050m → 4520m",
      risk: 0.35,
      tags: ["scree", "river", "withdraw"],
      scene: "下行路把高海拔一点点剥掉，查格腊子的山影在云底压过来。",
      landmark: "查格腊子山麓"
    },
    {
      from: "查格腊子山麓",
      to: "石海营地",
      distance: 11,
      gain: 310,
      altitude: "4520m → 4680m",
      risk: 0.42,
      tags: ["stoneSea", "scree", "fog"],
      scene: "巨石一块压着一块，轨迹线在石海里失去说服力，脚下每一步都要重新判断。",
      landmark: "石海营地"
    },
    {
      from: "石海营地",
      to: "原始森林营地",
      distance: 13,
      gain: -880,
      altitude: "4680m → 3850m",
      risk: 0.34,
      tags: ["forest", "rain", "river"],
      scene: "石海之后是潮湿的森林，树根、苔藓和溪沟把速度全部吞掉。",
      landmark: "原始森林营地"
    },
    {
      from: "原始森林营地",
      to: "梅里水",
      distance: 10,
      gain: -620,
      altitude: "3850m → 3200m",
      risk: 0.22,
      tags: ["exit", "river", "village", "meili"],
      scene: "云层后面露出梅里雪山的轮廓，河谷往梅里水方向打开，山外的声音终于回来了。",
      landmark: "梅里水"
    }
  ]
};

const weatherTable = [
  { id: "clear", name: "晴间多云", mood: "雪山露出棱线，湖面发亮。", warmth: -4, energy: -5, risk: -0.04, water: -1 },
  { id: "wind", name: "大风", mood: "风把经幡和人都扯得发紧。", warmth: -9, energy: -7, risk: 0.03 },
  { id: "rain", name: "冷雨", mood: "雨线斜着扫进山谷，衣服和心态都变重。", warmth: -12, energy: -8, risk: 0.07 },
  { id: "fog", name: "大雾", mood: "十米外只剩灰白，脚下的路像被擦掉。", warmth: -7, energy: -7, risk: 0.11, battery: -5 },
  { id: "hail", name: "冰雹", mood: "雪粒敲在帽檐上，像整座山在倒计时。", warmth: -15, energy: -10, risk: 0.13 },
  { id: "snow", name: "小雪", mood: "垭口的石头覆上一层白，脚印很快又被盖住。", warmth: -14, energy: -9, risk: 0.1 }
];

const statLabels = {
  energy: "体力",
  warmth: "体温",
  morale: "心态",
  acclimation: "适应"
};

const supplyLabels = {
  food: "食物",
  fuel: "燃气",
  water: "水",
  meds: "药",
  cash: "现金",
  battery: "电量"
};

const setupScreen = document.querySelector("#setupScreen");
const gameScreen = document.querySelector("#gameScreen");
const endingScreen = document.querySelector("#endingScreen");
const gearList = document.querySelector("#gearList");
const budgetValue = document.querySelector("#budgetValue");
const spentValue = document.querySelector("#spentValue");
const remainingValue = document.querySelector("#remainingValue");
const weightValue = document.querySelector("#weightValue");
const budgetFill = document.querySelector("#budgetFill");
const startButton = document.querySelector("#startButton");
const resumeButton = document.querySelector("#resumeButton");
const routeBadges = document.querySelector("#routeBadges");
const routeMap = document.querySelector("#routeMap");
const sceneCard = document.querySelector("#sceneCard");
const actionArea = document.querySelector("#actionArea");
const statBars = document.querySelector("#statBars");
const inventoryGrid = document.querySelector("#inventoryGrid");
const logList = document.querySelector("#logList");
const placeTitle = document.querySelector("#placeTitle");
const runMeta = document.querySelector("#runMeta");
const nextSegmentName = document.querySelector("#nextSegmentName");
const nextSegmentStats = document.querySelector("#nextSegmentStats");
const helpOverlay = document.querySelector("#helpOverlay");
const helpTitle = document.querySelector("#helpTitle");
const helpBody = document.querySelector("#helpBody");
const helpFacts = document.querySelector("#helpFacts");
const setupTitle = document.querySelector("#setupTitle");
const setupLede = document.querySelector("#setupLede");
const audioButtons = document.querySelectorAll("[data-audio-toggle]");

let selectedGear = new Set(["shell", "tent", "poles"]);
let state = null;
let soundscape = null;

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function hasGear(id) {
  return state && state.gear.includes(id);
}

function gearBonus(name) {
  if (!state) return 0;
  return state.gear.reduce((sum, id) => {
    const gear = gearCatalog.find((item) => item.id === id);
    return sum + (gear?.bonus?.[name] || 0);
  }, 0);
}

function totalSpent() {
  return [...selectedGear].reduce((sum, id) => sum + gearCatalog.find((item) => item.id === id).price, 0);
}

function totalWeight() {
  return [...selectedGear].reduce((sum, id) => sum + gearCatalog.find((item) => item.id === id).weight, 8);
}

function currentDifficulty() {
  return document.querySelector("input[name='difficulty']:checked").value;
}

function currentRouteId() {
  return document.querySelector("input[name='route']:checked")?.value || "sea";
}

function currentRouteMeta() {
  return routeMeta[currentRouteId()] || routeMeta.sea;
}

function getActiveRoute() {
  return routeSets[state?.routeId || currentRouteId()] || routeSets.sea;
}

function getBudget() {
  return difficulties[currentDifficulty()].budget + currentRouteMeta().budgetBonus;
}

function renderGearShop() {
  const difficulty = difficulties[currentDifficulty()];
  const meta = currentRouteMeta();
  const spent = totalSpent();
  const budget = getBudget();
  budgetValue.textContent = budget;
  spentValue.textContent = spent;
  remainingValue.textContent = budget - spent;
  weightValue.textContent = totalWeight().toFixed(1);
  budgetFill.style.width = `${clamp((spent / budget) * 100)}%`;
  startButton.disabled = spent > budget;
  startButton.textContent = spent > budget ? "预算超了" : "进山";
  setupTitle.textContent = meta.title;
  setupLede.textContent = currentRouteId() === "yandeng"
    ? "从盐井古盐田进山，穿过海子群和连续垭口，赶在长线补给崩掉前抵达登巴村。"
    : currentRouteId() === "tamei"
    ? "从拉岗连穿到梅里水，跨过他念他翁腹地、石海和森林，最终走向梅里雪山。"
    : "从拉岗进山，翻过风雪垭口，赶在物资和身体垮掉前抵达揉错。";
  routeBadges.innerHTML = [meta.distance, meta.passes, meta.window, meta.hidden].map((item) => `<span>${item}</span>`).join("");

  gearList.innerHTML = gearCatalog
    .map((gear) => {
      const checked = selectedGear.has(gear.id) ? "checked" : "";
      return `
        <label class="gear-item">
          <input type="checkbox" value="${gear.id}" ${checked} />
          <span>
            <h3>${gear.name}</h3>
            <p>${gear.text}</p>
          </span>
          <strong class="gear-price">${gear.price}</strong>
        </label>
      `;
    })
    .join("");
}

function createSoundscape() {
  let ctx;
  let master;
  let windSource;
  let bellTimer = null;
  let pulseTimer = null;
  let motifTimer = null;
  let started = false;
  let enabled = false;

  function makeNoiseBuffer(audioContext) {
    const length = audioContext.sampleRate * 3;
    const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      last = last * 0.985 + white * 0.015;
      data[i] = last * 1.8;
    }
    return buffer;
  }

  function scheduleBell() {
    if (!ctx || !enabled) return;
    const notes = [196, 220, 247, 294, 330, 392];
    const note = notes[Math.floor(Math.random() * notes.length)];
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(note, now);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2100, now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.095, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + 4.4);
    bellTimer = window.setTimeout(scheduleBell, 3600 + Math.random() * 5600);
  }

  function schedulePulse() {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = "sine";
    osc.frequency.setValueAtTime(55, now);
    osc.frequency.exponentialRampToValueAtTime(43, now + 1.4);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(180, now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + 2.5);
    pulseTimer = window.setTimeout(schedulePulse, 6200 + Math.random() * 4200);
  }

  function scheduleMotif() {
    if (!ctx || !enabled) return;
    const base = ctx.currentTime;
    [0, 0.48, 1.14].forEach((delay, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const notes = [293.66, 246.94, 220];
      const now = base + delay;
      osc.type = "sine";
      osc.frequency.setValueAtTime(notes[index], now);
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(980, now);
      filter.Q.value = 1.5;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.07, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + 3);
    });
    motifTimer = window.setTimeout(scheduleMotif, 12800 + Math.random() * 9800);
  }

  function boot() {
    if (started) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const windGain = ctx.createGain();
    const windFilter = ctx.createBiquadFilter();
    const gust = ctx.createOscillator();
    const gustDepth = ctx.createGain();
    windSource = ctx.createBufferSource();
    windSource.buffer = makeNoiseBuffer(ctx);
    windSource.loop = true;
    windFilter.type = "bandpass";
    windFilter.frequency.value = 520;
    windFilter.Q.value = 0.7;
    windGain.gain.value = 0.28;
    gust.frequency.value = 0.045;
    gustDepth.gain.value = 0.11;
    gust.connect(gustDepth);
    gustDepth.connect(windGain.gain);
    windSource.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(master);
    windSource.start();
    gust.start();

    const droneGain = ctx.createGain();
    const droneFilter = ctx.createBiquadFilter();
    droneGain.gain.value = 0.15;
    droneFilter.type = "lowpass";
    droneFilter.frequency.value = 420;
    [73.42, 110, 146.83].forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const tremolo = ctx.createOscillator();
      const tremoloDepth = ctx.createGain();
      const voiceGain = ctx.createGain();
      osc.type = index === 1 ? "sine" : "triangle";
      osc.frequency.value = freq;
      voiceGain.gain.value = 0.33;
      tremolo.frequency.value = 0.025 + index * 0.018;
      tremoloDepth.gain.value = 0.07;
      tremolo.connect(tremoloDepth);
      tremoloDepth.connect(voiceGain.gain);
      osc.connect(voiceGain);
      voiceGain.connect(droneFilter);
      osc.start();
      tremolo.start();
    });
    droneFilter.connect(droneGain);
    droneGain.connect(master);

    started = true;
  }

  async function toggle() {
    boot();
    await ctx.resume();
    enabled = !enabled;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(enabled ? 0.92 : 0.0001, now + 0.55);
    if (enabled) {
      scheduleBell();
      schedulePulse();
      scheduleMotif();
    } else {
      if (bellTimer) window.clearTimeout(bellTimer);
      if (pulseTimer) window.clearTimeout(pulseTimer);
      if (motifTimer) window.clearTimeout(motifTimer);
    }
    updateAudioButtons(enabled);
  }

  return { toggle, get enabled() { return enabled; } };
}

function updateAudioButtons(enabled) {
  audioButtons.forEach((button) => {
    button.textContent = enabled ? "关闭 BGM" : "开启 BGM";
    button.classList.toggle("audio-on", enabled);
  });
}

function openRouteHelp() {
  const id = state?.routeId || currentRouteId();
  const meta = routeMeta[id] || routeMeta.sea;
  const isYandeng = id === "yandeng";
  const isTamei = id === "tamei";
  helpTitle.textContent = meta.subtitle;
  helpBody.textContent = isTamei
    ? "他梅线从他念他翁腹地连到梅里雪山方向，游戏采用可玩化节点，强调长线、石海、原始森林和梅里出山，不可作为真实导航或出行建议。"
    : isYandeng
    ? "盐登线从盐井方向进山，沿他念他翁腹地穿越到登巴村。游戏采用可玩化节点，不可作为真实导航或出行建议。"
    : "拉岗进山，经一字泵、切坛、南加曲隆、双湖、耍拉垭口抵达揉错。游戏内容为原创模拟，不可作为真实出行建议。";
  helpFacts.innerHTML = isTamei
    ? `
      <div><dt>核心景观</dt><dd>加米错、揉错、错浪波、木孔雪山远眺、查格腊子、梅里雪山</dd></div>
      <div><dt>主要风险</dt><dd>长线补给、连续坏天气、石海找路、森林湿冷、下撤距离长</dd></div>
      <div><dt>胜利条件</dt><dd>在 ${meta.dayLimit} 天上限内抵达梅里水</dd></div>
    `
    : isYandeng
    ? `
      <div><dt>核心景观</dt><dd>盐井古盐田、加米错、双湖、揉错、错浪波、扎玉河谷</dd></div>
      <div><dt>主要风险</dt><dd>长线补给、连续垭口、高反累积、大雾找路、碎石下撤</dd></div>
      <div><dt>胜利条件</dt><dd>在 ${meta.dayLimit} 天窗口内抵达登巴村</dd></div>
    `
    : `
      <div><dt>核心景观</dt><dd>大米勇雪山、加米错、乌格曲隆错、双湖、揉错</dd></div>
      <div><dt>主要风险</dt><dd>高海拔、雨雪冰雹、大雾找路、湿冷营地、下撤困难</dd></div>
      <div><dt>胜利条件</dt><dd>在状态未崩溃前抵达揉错并完成出山</dd></div>
    `;
  helpOverlay.classList.remove("hidden");
}

function makeInitialState() {
  const mode = currentDifficulty();
  const routeId = currentRouteId();
  const difficulty = difficulties[mode];
  const meta = routeMeta[routeId] || routeMeta.sea;
  const supplies = { ...difficulty.supplies };

  Object.entries(meta.supplyBoost).forEach(([key, value]) => {
    supplies[key] += value;
  });

  [...selectedGear].forEach((id) => {
    const gear = gearCatalog.find((item) => item.id === id);
    if (gear?.supplies) {
      Object.entries(gear.supplies).forEach(([key, value]) => {
        supplies[key] += value;
      });
    }
  });

  return {
    version: 1,
    mode,
    routeId,
    day: 1,
    position: 0,
    stats: routeId === "yandeng"
      ? {
          energy: clamp(difficulty.stats.energy - 4),
          warmth: difficulty.stats.warmth,
          morale: clamp(difficulty.stats.morale - 3),
          acclimation: clamp(difficulty.stats.acclimation - 3)
        }
      : { ...difficulty.stats },
    supplies,
    gear: [...selectedGear],
    weight: totalWeight(),
    weather: weatherTable[0],
    pendingEvent: null,
    log: [`${meta.start}清晨，队伍把第一段路写进计划。`],
    visited: [meta.start],
    flags: { sawRuocuoBlue: false, sawMeiliCloudbreak: false, porterDelayed: false, usedRescue: false, withdrew: false },
    endingLog: []
  };
}

function saveGame() {
  if (!state) return;
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

function loadGame() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    return data?.version === 1 ? data : null;
  } catch {
    return null;
  }
}

function clearSave() {
  localStorage.removeItem(SAVE_KEY);
}

function startGame(fromSave = false) {
  state = fromSave ? loadGame() : makeInitialState();
  if (!state) return;
  setupScreen.classList.add("hidden");
  endingScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  renderGame();
}

function addLog(text) {
  state.log.unshift(`第 ${state.day} 天：${text}`);
  state.log = state.log.slice(0, 12);
}

function applyStats(effects = {}) {
  Object.entries(effects).forEach(([key, value]) => {
    if (key in state.stats) {
      state.stats[key] = clamp(state.stats[key] + value);
    }
    if (key in state.supplies) {
      state.supplies[key] = Math.max(0, state.supplies[key] + value);
    }
  });
}

function rollWeather(segment, actionId) {
  const pool = [...weatherTable];
  if (segment.tags.includes("pass")) pool.push(weatherTable[1], weatherTable[3], weatherTable[5]);
  if (segment.tags.includes("rain")) pool.push(weatherTable[2], weatherTable[4]);
  if (state.routeId === "yandeng") pool.push(weatherTable[1], weatherTable[2], weatherTable[3], weatherTable[5]);
  if (state.routeId === "tamei") pool.push(weatherTable[1], weatherTable[2], weatherTable[3], weatherTable[3], weatherTable[4], weatherTable[5]);
  if (actionId === "push") pool.push(weatherTable[3], weatherTable[4]);
  return pool[Math.floor(Math.random() * pool.length)];
}

function consumeForTravel(segment, action, weather) {
  const altitudeTax = segment.tags.includes("pass") || segment.tags.includes("altitude") ? 6 : 2;
  const loadTax = Math.max(0, state.weight - 7) * 0.7;
  const shellRain = weather.id === "rain" || weather.id === "hail" ? gearBonus("rain") : 0;
  const coldGuard = gearBonus("cold") + (weather.id === "snow" ? gearBonus("snow") : 0);
  const poleGuard = segment.tags.includes("scree") ? gearBonus("scree") : gearBonus("energy");
  const porterEase = gearBonus("load") ? 6 : 0;
  const waterEase = segment.tags.includes("river") || segment.tags.includes("forest") ? gearBonus("water") : 0;
  const moraleEase = action === "scenic" ? gearBonus("morale") : 0;

  const actionCost = {
    steady: { energy: -9, warmth: -3, morale: 1, risk: -0.04 },
    push: { energy: -17, warmth: -7, morale: -2, risk: 0.08 },
    scenic: { energy: -7, warmth: -5, morale: 5, risk: 0.02 }
  }[action];

  const effects = {
    energy: Math.round(actionCost.energy + weather.energy - altitudeTax - loadTax + poleGuard + porterEase),
    warmth: Math.round(actionCost.warmth + weather.warmth + shellRain + coldGuard),
    morale: actionCost.morale + moraleEase,
    acclimation: segment.tags.includes("pass") ? -4 : -1,
    food: -1,
    water: (weather.water || -1) + Math.floor(waterEase / 8),
    battery: (weather.battery || -3) + gearBonus("battery")
  };

  applyStats(effects);

  if (state.supplies.food <= 0) applyStats({ energy: -8, morale: -6 });
  if (state.supplies.water <= 0) applyStats({ energy: -9, acclimation: -6 });
  if (state.stats.acclimation < 35) applyStats({ energy: -6, morale: -4 });

  return actionCost.risk;
}

function riskRoll(segment, weather, actionRisk) {
  const modeRisk = difficulties[state.mode].risk;
  const raw = segment.risk + weather.risk + actionRisk + modeRisk;
  const fogGuard = weather.id === "fog" ? gearBonus("fog") / 180 : 0;
  const snowGuard = weather.id === "snow" ? gearBonus("snow") / 180 : 0;
  const routePressure = state.routeId === "tamei" ? 0.05 : 0;
  const guarded = raw + routePressure - gearBonus("altitude") / 250 - gearBonus("supplies") / 200 - gearBonus("route") / 220 - fogGuard - snowGuard;
  return Math.random() < clamp(guarded, 0.04, 0.58);
}

function buildEvent(segment, weather, actionRisk) {
  const risky = riskRoll(segment, weather, actionRisk);
  const choices = [];

  if (weather.id === "fog" || (risky && segment.tags.includes("fog"))) {
    return {
      title: "雾里断路",
      text: "前方石坡没有明显路迹，轨迹线和脚印分开了。继续走会更快，但错下一个沟口就要付出整天代价。",
      choices: [
        { title: "停下校准", text: "耗电和时间，保住方向。", effects: { battery: -10, energy: -4, morale: 2 }, log: "在雾里停下校准轨迹，慢，但没有偏离主沟。" },
        { title: "跟着脚感走", text: "省电，风险落在腿上。", effects: { energy: -14, warmth: -6, morale: -6 }, log: "沿着碎石坡硬走，找回路线时腿已经开始发抖。" }
      ]
    };
  }

  if (risky && segment.tags.includes("stoneSea")) {
    return {
      title: "石海吞掉路迹",
      text: "巨石堆里没有连续脚印，轨迹线在屏幕上很直，脚下却全是要绕开的裂缝和落差。",
      choices: [
        { title: "三点确认再走", text: "耗电、耗时，但不乱切。", effects: { battery: -12, energy: -7, morale: 1 }, log: "在石海里三点确认方向，走得慢，却没有把队伍带进死角。" },
        { title: "顺石沟横切", text: "省时间，摔伤风险更高。", effects: { energy: -18 + gearBonus("scree"), warmth: -4, morale: -7 }, log: "顺着石沟横切省了时间，脚踝和手掌都替这段路付了钱。" }
      ]
    };
  }

  if (weather.id === "rain" || weather.id === "hail") {
    choices.push({
      title: "先扎稳帐篷",
      text: "用燃气烧热水，今晚恢复更多。",
      effects: { fuel: -1, warmth: 8 + gearBonus("camp"), morale: 4 },
      log: "雨停前先把营地扎稳，一锅热水把人从湿冷里拽回来。"
    });
    choices.push({
      title: "冒雨赶到营地",
      text: "少耗燃气，但衣物更湿。",
      effects: { energy: -8, warmth: -10 + gearBonus("rain"), morale: -3 },
      log: "顶着雨赶到营地，速度赢了，体温输了。"
    });
    return {
      title: weather.id === "hail" ? "冰雹追上山脊" : "冷雨压住营地",
      text: weather.id === "hail" ? "雪粒从垭口滚下来，帽檐噼啪作响。" : "雨水钻进背包缝隙，干衣服变成今晚最贵的东西。",
      choices
    };
  }

  if (risky && segment.tags.includes("pass")) {
    return {
      title: "垭口风雪",
      text: "云团卡在垭口上，风向忽然乱了。你可以等一阵云缝，也可以咬牙翻过去。",
      choices: [
        { title: "等云缝", text: "更稳，消耗食物和体温。", effects: { food: -1, warmth: -4, morale: 2 }, log: "等到云缝再翻垭口，慢了一点，但每一步都更清楚。" },
        { title: "硬翻", text: "快，伤体力。", effects: { energy: -13, acclimation: -5, morale: -2 }, log: "顶风翻过垭口，大米勇只露了一秒就被云吞掉。" }
      ]
    };
  }

  if (risky && segment.tags.includes("withdraw")) {
    return {
      title: "下撤岔路",
      text: "溪边有一条通向村道的旧路。前方更美，也更难；现在下撤还体面。",
      choices: [
        { title: "继续进山", text: "心态上升，风险留给后面。", effects: { morale: 6, energy: -3 }, log: "路过下撤点，没有拐弯。" },
        { title: "选择下撤", text: "结束本次行程。", effects: {}, end: "withdraw", log: "在南加曲隆前选择下撤，热汤和低海拔也算一种胜利。" }
      ]
    };
  }

  if (risky && segment.tags.includes("scree")) {
    return {
      title: "碎石坡滑坠",
      text: "石头像松动的瓦片，脚下一滑，登山杖和冷静只能救一个半。",
      choices: [
        { title: "放慢横切", text: "安全，体力消耗更大。", effects: { energy: -9 + gearBonus("scree"), morale: 1 }, log: "横切碎石坡时放慢节奏，膝盖抗议但人稳住了。" },
        { title: "直下省路", text: "更快，更疼。", effects: { energy: -15, warmth: -3, morale: -5 }, log: "直下省了路，鞋底和腿都记住了这段坡。" }
      ]
    };
  }

  if (hasGear("porter") && !state.flags.porterDelayed && Math.random() < 0.22) {
    state.flags.porterDelayed = true;
    return {
      title: "马帮迟到",
      text: "驮包没有按时到营地，风开始变硬，帐篷和燃气都在马背上。",
      choices: [
        { title: "等马帮", text: "冷，但装备完整。", effects: { warmth: -8, morale: -3 }, log: "在营地等到天色发青，马铃终于从谷口响起。" },
        { title: "借牧屋避风", text: "花钱换体温。", effects: { cash: -40, warmth: 7, morale: 2 }, log: "用现金换到牧屋一角，风被挡在木门外。" }
      ]
    };
  }

  if (segment.tags.includes("final") && weather.id === "clear") {
    return {
      title: "揉错忽然放晴",
      text: "云影退开，湖面从灰蓝变成宝石色，所有狼狈都在这一刻变轻。",
      choices: [
        { title: "停下拍照", text: "获得隐藏标记，消耗电量。", effects: { battery: hasGear("camera") ? -16 : -12, morale: hasGear("camera") ? 18 : 12 }, flag: "sawRuocuoBlue", log: "揉错放晴，湖蓝得像一枚冷火。" },
        { title: "赶紧下行", text: "保住电量和时间。", effects: { energy: 3, morale: 4 }, log: "没有久留，蓝色湖面在身后慢慢合上。" }
      ]
    };
  }

  if (segment.tags.includes("meili") && weather.id === "clear") {
    return {
      title: "梅里云开",
      text: "云墙从卡瓦格博方向慢慢裂开，远处雪线亮了一下。你们都停住了，没有人催促继续走。",
      choices: [
        { title: "等完整云缝", text: "获得隐藏标记，消耗体力和电量。", effects: { energy: -5, battery: hasGear("camera") ? -16 : -10, morale: hasGear("camera") ? 20 : 14 }, flag: "sawMeiliCloudbreak", log: "梅里云开，雪峰像从另一个世界短暂出现。" },
        { title: "趁晴出山", text: "稳稳收线，不赌最后一眼。", effects: { energy: 4, morale: 6 }, log: "没有久等云缝，趁天气好顺着河谷出山。" }
      ]
    };
  }

  return {
    title: "风景偿还一切",
    text: `${segment.landmark} 出现在视野里。山很冷，但湖光、花海和雪线给了今天一个交代。`,
    choices: [
      { title: "记下这一段", text: "心态恢复。", effects: { morale: 5 }, log: `抵达 ${segment.landmark}，把这一段写进行记。` },
      { title: "尽快扎营", text: "体力恢复。", effects: { energy: 4, warmth: 2 }, log: `在 ${segment.landmark} 附近扎营，先把人照顾好。` }
    ]
  };
}

function travel(action) {
  if (state.pendingEvent) return;
  const route = getActiveRoute();
  const segment = route[state.position];
  if (!segment) return finish("success");

  state.weather = rollWeather(segment, action);
  const actionRisk = consumeForTravel(segment, action, state.weather);
  addLog(`${segment.from} 去往 ${segment.to}，${state.weather.name}。`);
  state.pendingEvent = buildEvent(segment, state.weather, actionRisk);
  checkCritical();
  renderGame();
}

function restAtCamp() {
  if (state.pendingEvent) return;
  state.day += 1;
  state.weather = weatherTable[Math.floor(Math.random() * weatherTable.length)];
  const campBonus = gearBonus("camp");
  applyStats({
    energy: 18 + campBonus,
    warmth: 9 + Math.floor(campBonus / 2),
    morale: state.weather.id === "clear" ? 5 : -2,
    acclimation: 7,
    food: -1,
    fuel: -1,
    water: -1,
    battery: -2
  });
  addLog(`原地整备，${state.weather.name}。`);
  checkCritical();
  renderGame();
}

function useSupplies() {
  if (state.supplies.fuel <= 0 && state.supplies.meds <= 0) {
    addLog("翻遍背包，已经没有能立刻改善状态的东西。");
    renderGame();
    return;
  }

  const effects = {};
  let message = [];
  if (state.supplies.fuel > 0) {
    effects.fuel = -1;
    effects.warmth = 10;
    effects.water = 1;
    message.push("烧了一锅热水");
  }
  if (state.supplies.meds > 0 && state.stats.acclimation < 62) {
    effects.meds = -1;
    effects.acclimation = 18 + gearBonus("altitude");
    effects.morale = 2;
    message.push("吃下高原药");
  }
  applyStats(effects);
  addLog(`${message.join("，")}。`);
  checkCritical();
  renderGame();
}

function resolveEvent(index) {
  const event = state.pendingEvent;
  const choice = event.choices[index];
  applyStats(choice.effects);
  if (choice.flag) state.flags[choice.flag] = true;
  addLog(choice.log);
  state.pendingEvent = null;

  if (choice.end) {
    finish(choice.end);
    return;
  }

  const route = getActiveRoute();
  const segment = route[state.position];
  state.position += 1;
  state.visited.push(segment.to);
  state.day += 1;

  if (state.position >= route.length) {
    finish("success");
    return;
  }

  checkCritical();
  renderGame();
}

function checkCritical() {
  const route = getActiveRoute();
  const meta = routeMeta[state?.routeId || "sea"] || routeMeta.sea;
  const lowStat = Object.entries(state.stats).find(([, value]) => value <= 0);
  if (lowStat) {
    const reason = statLabels[lowStat[0]] || "状态";
    finish("failed", `${reason}耗尽，被迫等待救援。`);
    return true;
  }

  if (state.day > meta.dayLimit) {
    finish("failed", "窗口期耗尽，补给和天气都不再允许继续推进。");
    return true;
  }

  if (state.supplies.food <= 0 && state.supplies.fuel <= 0 && state.position < route.length - 1) {
    finish("failed", "食物和燃气同时见底，队伍只能原地等待下撤。");
    return true;
  }

  return false;
}

function finish(type, reason = "") {
  if (!state) return;
  const meta = routeMeta[state.routeId || "sea"] || routeMeta.sea;
  const success = type === "success";
  const withdrew = type === "withdraw";
  const blue = state.flags.sawRuocuoBlue;
  const meili = state.flags.sawMeiliCloudbreak;
  const title = success ? (meili ? "雪峰回信" : blue ? "蓝色回声" : meta.successTitle) : withdrew ? "及时下撤" : "等待救援";
  const text = success
    ? meili
      ? "你等到了梅里云开。那一瞬间，所有乱石、冷雨和森林里的迟疑都像收到了一封来自雪峰的回信。"
      : blue
      ? "你看见了揉错放晴。那一抹蓝像给整条路盖了章，狼狈、寒冷和犹豫都变成了可以讲述的东西。"
      : meta.successText
    : withdrew
      ? "你没有把下撤当成失败。山还在，路线也还在，下一次可以带着更好的窗口期回来。"
      : reason || "山里没有侥幸，停止推进是最后的理性。";

  gameScreen.classList.add("hidden");
  setupScreen.classList.add("hidden");
  endingScreen.classList.remove("hidden");
  document.querySelector("#endingKicker").textContent = success ? "通关结局" : "结局";
  document.querySelector("#endingTitle").textContent = title;
  document.querySelector("#endingText").textContent = text;
  document.querySelector("#endingStats").innerHTML = [
    ["天数", `${state.day} 天`],
    ["抵达", state.visited[state.visited.length - 1]],
    ["体力", Math.round(state.stats.energy)],
    ["心态", Math.round(state.stats.morale)]
  ].map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join("");
  clearSave();
}

function renderGame() {
  if (!state) return;
  saveGame();
  const route = getActiveRoute();
  const meta = routeMeta[state.routeId || "sea"] || routeMeta.sea;
  const segment = route[state.position];
  const place = segment ? segment.from : meta.end;
  runMeta.textContent = `第 ${state.day} 天 · ${meta.name} · ${difficulties[state.mode].label} · ${place}`;
  placeTitle.textContent = segment ? `${segment.from} → ${segment.to}` : "已出山";
  nextSegmentName.textContent = segment ? `${segment.from} → ${segment.to}` : "路线完成";
  nextSegmentStats.textContent = segment ? `${segment.distance}km · ${segment.altitude}` : `${meta.end}已在身后`;
  renderRouteMap();
  renderScene(segment);
  renderStats();
  renderInventory();
  renderLog();
  renderActions(segment);
}

function renderRouteMap() {
  const mapProfiles = {
    sea: {
      points: [
        [58, 540, "拉岗"],
        [132, 430, "一字泵"],
        [230, 366, "切坛"],
        [332, 424, "南加"],
        [424, 292, "双湖"],
        [548, 214, "耍拉"],
        [658, 328, "揉错"],
        [742, 446, "地泵"]
      ],
      path: "M58 540 C96 486 104 456 132 430 S196 378 230 366 S306 450 332 424 S384 298 424 292 S506 234 548 214 S628 318 658 328 S708 412 742 446",
      dash: 990
    },
    yandeng: {
      points: [
        [46, 552, "盐井"],
        [102, 486, "拉岗"],
        [164, 420, "一字泵"],
        [232, 366, "切坛"],
        [302, 430, "南加"],
        [382, 300, "双湖"],
        [472, 216, "耍拉"],
        [564, 318, "揉错"],
        [640, 266, "错浪波"],
        [704, 410, "扎玉"],
        [766, 470, "登巴"]
      ],
      path: "M46 552 C70 522 82 502 102 486 S138 432 164 420 S208 374 232 366 S274 438 302 430 S344 310 382 300 S432 230 472 216 S526 310 564 318 S612 268 640 266 S676 390 704 410 S742 456 766 470",
      dash: 1220
    },
    tamei: {
      points: [
        [46, 540, "拉岗"],
        [104, 450, "一字泵"],
        [168, 386, "切坛"],
        [230, 440, "南加"],
        [300, 306, "双湖"],
        [378, 220, "耍拉"],
        [452, 330, "揉错"],
        [526, 270, "错浪波"],
        [598, 198, "木孔"],
        [660, 344, "查格"],
        [706, 270, "石海"],
        [748, 420, "森林"],
        [782, 484, "梅里水"]
      ],
      path: "M46 540 C76 486 82 462 104 450 S144 396 168 386 S212 446 230 440 S268 318 300 306 S342 232 378 220 S422 324 452 330 S492 274 526 270 S564 206 598 198 S636 338 660 344 S690 276 706 270 S730 402 748 420 S770 468 782 484",
      dash: 1380
    }
  };
  const profile = mapProfiles[state.routeId || "sea"] || mapProfiles.sea;
  const { points, path, dash } = profile;
  const completed = Math.max(0, state.position);
  const offset = dash - dash * (completed / (points.length - 1));
  const labels = points.map(([x, y, label], index) => {
    const cls = index < state.position ? "done" : index === state.position ? "active" : "";
    return `
      <circle class="map-point ${cls}" cx="${x}" cy="${y}" r="13"></circle>
      <text class="map-label" x="${x + 18}" y="${y + 7}">${label}</text>
    `;
  }).join("");

  routeMap.innerHTML = `
    <svg viewBox="0 0 820 620" role="img" aria-label="当前路线进度">
      <rect width="820" height="620" fill="#ecf7f5"></rect>
      <path d="M0 430 L86 330 L150 370 L248 240 L352 390 L438 270 L552 372 L648 230 L820 382 L820 620 L0 620 Z" fill="#d3c7b2"></path>
      <path d="M0 476 L98 386 L188 426 L278 320 L382 458 L480 336 L604 452 L700 332 L820 420 L820 620 L0 620 Z" fill="#263746"></path>
      <path d="M278 320 L314 388 L248 366 Z M700 332 L744 398 L664 376 Z" fill="#f8fbff"></path>
      <ellipse cx="650" cy="470" rx="82" ry="24" fill="#1787a8" opacity=".72"></ellipse>
      <ellipse cx="224" cy="496" rx="58" ry="17" fill="#2f9ea8" opacity=".48"></ellipse>
      <path class="map-trail" d="${path}"></path>
      <path class="map-trail-progress" d="${path}" stroke-dasharray="${dash}" stroke-dashoffset="${offset}"></path>
      ${labels}
    </svg>
  `;
}

function renderScene(segment) {
  const weather = state.weather || weatherTable[0];
  const title = segment ? segment.from : "地泵牧场";
  const caption = segment ? segment.scene : "河谷渐低，风里有牧草和炊烟。";
  const sky = {
    clear: ["#bfe6f1", "#f1c76f"],
    wind: ["#cbd7dd", "#aeb8bf"],
    rain: ["#7d929d", "#3c5261"],
    fog: ["#d6d9d2", "#aeb5ad"],
    hail: ["#a8bac4", "#40576a"],
    snow: ["#dbe7ec", "#8fa3b3"]
  }[weather.id];
  const drops = weather.id === "rain" || weather.id === "hail"
    ? Array.from({ length: 28 }, (_, i) => {
        const x = 40 + i * 54;
        const y = 28 + (i % 7) * 28;
        return `<path d="M${x} ${y} l-22 46" stroke="#ecf7ff" stroke-width="3" opacity=".55"/>`;
      }).join("")
    : "";
  const fog = weather.id === "fog"
    ? `<g opacity=".55"><rect x="0" y="190" width="1400" height="64" fill="#f7f6ee"/><rect x="0" y="304" width="1400" height="76" fill="#f7f6ee"/></g>`
    : "";

  sceneCard.innerHTML = `
    <svg viewBox="0 0 1400 520" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="sceneSky" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="${sky[0]}"/>
          <stop offset="100%" stop-color="${sky[1]}"/>
        </linearGradient>
      </defs>
      <rect width="1400" height="520" fill="url(#sceneSky)"/>
      <circle cx="1110" cy="96" r="58" fill="#f0a84b" opacity="${weather.id === "clear" ? ".85" : ".22"}"/>
      ${drops}
      <path d="M0 356 L118 240 L208 304 L326 132 L492 332 L610 206 L752 348 L900 142 L1066 344 L1228 214 L1400 330 L1400 520 L0 520 Z" fill="#384858" opacity=".82"/>
      <path d="M326 132 L382 248 L284 210 Z M900 142 L964 268 L854 230 Z M1228 214 L1286 306 L1186 282 Z" fill="#f9fbff" opacity=".9"/>
      <path d="M0 420 C190 380 270 430 420 392 C590 348 686 420 812 384 C980 338 1136 390 1400 348 L1400 520 L0 520 Z" fill="#1f313d" opacity=".94"/>
      <ellipse cx="890" cy="438" rx="182" ry="38" fill="#1787a8" opacity=".72"/>
      <ellipse cx="890" cy="435" rx="108" ry="18" fill="#8de0e1" opacity=".64"/>
      ${fog}
    </svg>
    <div class="scene-caption">
      <div>
        <h2>${title}</h2>
        <p>${caption}</p>
      </div>
      <div class="weather-pill">${weather.name}</div>
    </div>
  `;
}

function renderStats() {
  statBars.innerHTML = Object.entries(state.stats).map(([key, value]) => {
    const danger = value < 28 ? "danger" : value < 50 ? "warn" : "";
    return `
      <div class="stat-row">
        <div class="stat-label"><span>${statLabels[key]}</span><span>${Math.round(value)}</span></div>
        <div class="bar ${danger}"><span style="width:${clamp(value)}%"></span></div>
      </div>
    `;
  }).join("");
}

function renderInventory() {
  inventoryGrid.innerHTML = Object.entries(state.supplies).map(([key, value]) => `
    <div class="inventory-item">
      <span>${supplyLabels[key]}</span>
      <strong>${Math.round(value)}</strong>
    </div>
  `).join("");
}

function renderLog() {
  logList.innerHTML = state.log.map((item) => `<div class="log-entry">${item}</div>`).join("");
}

function renderActions(segment) {
  if (state.pendingEvent) {
    const event = state.pendingEvent;
    actionArea.innerHTML = `
      <div class="action-card">
        <p class="eyebrow">山里来事</p>
        <h2>${event.title}</h2>
        <p>${event.text}</p>
        <div class="choice-grid">
          ${event.choices.map((choice, index) => `
            <button class="choice-button" type="button" data-choice="${index}">
              <strong>${choice.title}</strong>
              <span>${choice.text}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
    return;
  }

  if (!segment) {
    actionArea.innerHTML = "";
    return;
  }

  actionArea.innerHTML = `
    <div class="action-card">
      <p class="eyebrow">今日路段 · ${segment.distance}km · ${segment.altitude}</p>
      <h2>${segment.from} 到 ${segment.to}</h2>
      <p>${state.weather.mood} 物资、天气和高海拔会同时结账，选一种节奏出发。</p>
      <div class="choice-grid">
        <button class="choice-button" type="button" data-action="steady">
          <strong>稳步行进</strong>
          <span>风险较低，体力消耗可控。</span>
        </button>
        <button class="choice-button" type="button" data-action="push">
          <strong>抢时间翻越</strong>
          <span>速度更快，但更容易触发险情。</span>
        </button>
        <button class="choice-button" type="button" data-action="scenic">
          <strong>观景慢走</strong>
          <span>心态恢复，暴露时间更长。</span>
        </button>
        <button class="choice-button" type="button" data-action="rest">
          <strong>原地整备</strong>
          <span>消耗一天和物资，恢复状态。</span>
        </button>
        <button class="choice-button" type="button" data-action="supply">
          <strong>烧水用药</strong>
          <span>消耗燃气或药品，处理低温和高反。</span>
        </button>
      </div>
    </div>
  `;
}

gearList.addEventListener("change", (event) => {
  const input = event.target.closest("input[type='checkbox']");
  if (!input) return;
  if (input.checked) selectedGear.add(input.value);
  else selectedGear.delete(input.value);
  renderGearShop();
});

document.querySelectorAll("input[name='difficulty']").forEach((input) => {
  input.addEventListener("change", renderGearShop);
});

document.querySelectorAll("input[name='route']").forEach((input) => {
  input.addEventListener("change", renderGearShop);
});

startButton.addEventListener("click", () => startGame(false));
resumeButton.addEventListener("click", () => startGame(true));

document.querySelector("#restartButton").addEventListener("click", () => {
  clearSave();
  state = null;
  gameScreen.classList.add("hidden");
  endingScreen.classList.add("hidden");
  setupScreen.classList.remove("hidden");
  resumeButton.classList.add("hidden");
});

document.querySelector("#againButton").addEventListener("click", () => {
  state = null;
  endingScreen.classList.add("hidden");
  setupScreen.classList.remove("hidden");
  renderGearShop();
});

document.querySelector("#reviewButton").addEventListener("click", () => {
  endingScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
});

document.querySelector("#helpButton").addEventListener("click", openRouteHelp);
document.querySelector("#closeHelpButton").addEventListener("click", () => helpOverlay.classList.add("hidden"));
helpOverlay.addEventListener("click", (event) => {
  if (event.target === helpOverlay) helpOverlay.classList.add("hidden");
});

soundscape = createSoundscape();
audioButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    try {
      await soundscape.toggle();
    } catch {
      button.textContent = "音频不可用";
      button.disabled = true;
    }
  });
});

actionArea.addEventListener("click", (event) => {
  const choice = event.target.closest("[data-choice]");
  if (choice) {
    resolveEvent(Number(choice.dataset.choice));
    return;
  }

  const action = event.target.closest("[data-action]");
  if (!action) return;
  if (action.dataset.action === "rest") restAtCamp();
  else if (action.dataset.action === "supply") useSupplies();
  else travel(action.dataset.action);
});

renderGearShop();
if (loadGame()) resumeButton.classList.remove("hidden");
