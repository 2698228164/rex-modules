// 灯塔专业版「热播动漫」正片播放量排行。
// 数据来自灯塔 App「网播」页里公开的 Datart 报表分享页（无需登录），每天 8 点更新前一天的数据。
// 榜单分日榜、周榜、月榜，口径和灯塔页面一致：日榜是一天，周榜是自然周（周一到周日），月榜是自然月，
// 「最新」指昨天所在的那一期。报表会按日期范围累计播放量，每个榜每期只返回 Top 10，
// 所以翻页在这里完成：先取回所选榜单的全部条目，合并去重，再按 PAGE_SIZE 切片；超出范围的页返回 []。
// 封面默认按片名去 TMDB 找同一部作品：走 Rex 内置的 TMDB 访问，或者用户自己填的 Key。
// 找到的一律输出成 TMDB 条目，Rex 打开内置详情页，资源库靠它的 TMDB 编号匹配；
// 找不到、TMDB 不可用时输出成模块自己的条目，用灯塔海报，详情由 loadDetail 提供。

var WidgetMetadata = {
  id: "rex.dengta.hot-anime",
  title: "灯塔热播动漫",
  version: "1.3.4",
  requiredVersion: "0.0.1",
  description: "灯塔专业版热播动漫正片播放量排行：新番榜、年番榜、古风榜、都市榜、科幻榜，日榜 / 周榜 / 月榜，支持翻页，匹配到 TMDB 的作品可直接匹配资源库",
  author: "Justin",
  site: "https://github.com/2698228164/rex-modules",
  // 图标取自 App Store 上「灯塔专业版」的应用图标（512×512）
  iconurl: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/af/55/37/af553732-4882-4f24-8075-9759f4c7d2f5/AppIcon-0-0-1x_U007epad-0-11-0-sRGB-85-220.png/512x512bb.jpg",
  i18n: {
    en: {
      "灯塔热播动漫": "Dengta Hot Anime",
      "热播动漫": "Hot Anime",
      "榜单": "Chart",
      "全部榜单": "All charts",
      "新番榜": "New releases",
      "年番榜": "Year-round series",
      "古风榜": "Ancient style",
      "都市榜": "Urban",
      "科幻榜": "Sci-fi",
      "日期分类": "Period",
      "日榜": "Daily",
      "周榜": "Weekly",
      "月榜": "Monthly",
      "日期": "Date",
      "周": "Week",
      "月": "Month",
      "最新": "Latest",
      "前天": "Two days ago",
      "3 天前": "3 days ago",
      "一周前": "A week ago",
      "半月前": "Half a month ago",
      "一个月前": "A month ago",
      "本周（最新）": "This week (latest)",
      "上一周": "Last week",
      "两周前": "2 weeks ago",
      "三周前": "3 weeks ago",
      "四周前": "4 weeks ago",
      "六周前": "6 weeks ago",
      "八周前": "8 weeks ago",
      "十二周前": "12 weeks ago",
      "本月（最新）": "This month (latest)",
      "上个月": "Last month",
      "两个月前": "2 months ago",
      "三个月前": "3 months ago",
      "四个月前": "4 months ago",
      "六个月前": "6 months ago",
      "封面": "Cover",
      "TMDB 优先": "TMDB first",
      "灯塔海报": "Dengta poster",
      "详情页": "Detail page",
      "Rex 内置": "Rex built-in",
      "附带灯塔排行信息": "With Dengta ranking",
      "页码": "Page"
    }
  },
  globalParams: [
    { name: "tmdbKey", title: "TMDB Key", type: "input",
      description: "可选。填你自己的 TMDB API Key 或 Read Access Token 来查海报；留空时使用 Rex 内置的 TMDB 访问" }
  ],
  modules: [{
    id: "hotAnime",
    title: "热播动漫",
    functionName: "loadList",
    type: "video",
    cacheDuration: 0, // 不缓存榜单结果，每次打开都重新取数；TMDB 匹配仍走模块自己的缓存
    params: [
      { name: "board", title: "榜单", type: "enumeration", enumOptions: [
        { title: "全部榜单", value: "all" },
        { title: "新番榜", value: "新番榜" },
        { title: "年番榜", value: "年番榜" },
        { title: "古风榜", value: "古风榜" },
        { title: "都市榜", value: "都市榜" },
        { title: "科幻榜", value: "科幻榜" }
      ] },
      { name: "period", title: "日期分类", type: "enumeration", enumOptions: [
        { title: "日榜", value: "day" },
        { title: "周榜", value: "week" },
        { title: "月榜", value: "month" }
      ] },
      // 三份往期列表只显示当前分类的那一份；每份的第一项「最新」是默认值
      { name: "date", title: "日期", type: "enumeration", enumOptions: [
        { title: "最新", value: "latest" },
        { title: "前天", value: "2" },
        { title: "3 天前", value: "3" },
        { title: "一周前", value: "7" },
        { title: "半月前", value: "15" },
        { title: "一个月前", value: "30" }
      ], belongTo: { paramName: "period", value: ["day"] } },
      { name: "week", title: "周", type: "enumeration", enumOptions: [
        { title: "本周（最新）", value: "latest" },
        { title: "上一周", value: "1" },
        { title: "两周前", value: "2" },
        { title: "三周前", value: "3" },
        { title: "四周前", value: "4" },
        { title: "六周前", value: "6" },
        { title: "八周前", value: "8" },
        { title: "十二周前", value: "12" }
      ], belongTo: { paramName: "period", value: ["week"] } },
      { name: "month", title: "月", type: "enumeration", enumOptions: [
        { title: "本月（最新）", value: "latest" },
        { title: "上个月", value: "1" },
        { title: "两个月前", value: "2" },
        { title: "三个月前", value: "3" },
        { title: "四个月前", value: "4" },
        { title: "六个月前", value: "6" }
      ], belongTo: { paramName: "period", value: ["month"] } },
      { name: "cover", title: "封面", type: "enumeration",
        description: "匹配到 TMDB 的作品会显示成 TMDB 条目，点击打开 Rex 内置详情页，可以匹配资源库",
        enumOptions: [
          { title: "TMDB 优先", value: "tmdb" },
          { title: "灯塔海报", value: "dengta" }
        ] },
      // 只在用 TMDB 条目时才有意义
      { name: "detail", title: "详情页", type: "enumeration",
        description: "TMDB 条目默认只打开 Rex 内置详情页；选「附带灯塔排行信息」时，Rex 会把本模块的排行内容合并进去",
        enumOptions: [
          { title: "Rex 内置", value: "native" },
          { title: "附带灯塔排行信息", value: "merge" }
        ], belongTo: { paramName: "cover", value: ["tmdb"] } },
      { name: "page", title: "页码", type: "page" }
    ]
  }]
};

const DENGTA_API = "https://datart.taopiaopiao.com/api/v1";
const SHARE_ID = "35de2f3e29e64ce586de61eb751d33ab";
const PAGE_SIZE = 10;
const STORAGE_PREFIX = "anime:";
const RECORD_TTL = 3 * 86400000;           // 一条详情缓存保留的时间
const PLATFORMS = { tencent: "腾讯视频", iqiyi: "爱奇艺", youku: "优酷", bilibili: "哔哩哔哩", mango: "芒果 TV" };
const PERIODS = { day: "日榜", week: "周榜", month: "月榜" };

const TMDB_API = "https://api.themoviedb.org/3";
const TMDB_ANIMATION = 16;                 // TMDB 的 TV 类型编号：动画
const TMDB_CONCURRENCY = 8;                // 同时进行的 TMDB 搜索数
const TMDB_BUDGET = 8000;                  // 查封面最多花的时间（毫秒），免得拖到整次加载超时；没查完的下次加载接着查
const TMDB_HIT_TTL = 30 * 86400000;        // 匹配到的结果缓存 30 天
const TMDB_MISS_TTL = 86400000;            // 没匹配到只缓存一天：新番可能过几天才录入 TMDB
const TMDB_PAUSE = 10 * 60 * 1000;         // TMDB 整体不可用后，暂停重试的时间
const TMDB_TIMEOUT = 5;                     // 自填 Key 时单个请求的超时（秒）。Rex 的 HTTP 默认要等 20 秒，比整次加载的时限还长
const TMDB_DEADLINE = "TMDB 查询超时";
// 运行环境不一定提供定时器；有的话用它给内置 TMDB 访问加时限（它不能像 HTTP 那样设超时）
const HAS_TIMER = typeof setTimeout === "function" && typeof clearTimeout === "function";

async function loadList(params) {
  const board = params.board || "all";
  const page = Number(params.page) || 1;
  const tmdbKey = String(params.tmdbKey || "").trim();
  const useTmdb = params.cover !== "dengta";
  const period = PERIODS[params.period] ? params.period : "day";
  const back = backOf(period, params[period === "day" ? "date" : period]);
  // merge: 让 TMDB 条目带上 link，Rex 会调用 loadDetail 把排行内容合并进内置详情页
  const lookups = { key: tmdbKey, enabled: useTmdb, merge: useTmdb && params.detail === "merge" };
  let chart = chartRange(period, back);
  let pool = await fetchPool(board, chart, lookups);
  // 「最新」在灯塔每天 8 点更新前还没有昨天的数据，退一天再取
  if (!pool.length && !back) {
    chart = chartRange(period, back, 1);
    pool = await fetchPool(board, chart, lookups);
  }
  if (!pool.length) {
    if (page > 1) return [];
    throw new Error(`${period === "day" ? "" : PERIODS[period] + " "}${spanOf(chart)} 暂无榜单数据（灯塔每天 8 点更新前一天的数据）`);
  }
  return pool.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(toItem);
}

async function loadDetail(link) {
  // dengta:anime:<期>:<起始日>:<编号>；早期的链接没有「期」这一节，都是日榜
  const match = /^dengta:anime:(?:(day|week|month):)?(\d{8}):([a-z0-9]+)$/.exec(link);
  if (!match) throw new Error("无法识别的详情 link");
  const period = match[1] || "day";
  const chart = chartOf(period, match[2]);
  const key = recordKey(period, chart.compact, match[3]);
  let record = Widget.storage.get(key);
  if (!record && period === "day") record = Widget.storage.get(`${STORAGE_PREFIX}${chart.compact}:${match[3]}`) || null;
  if (!record) {
    // 缓存不在了（换设备或清理过）就按 link 里的那一期重新取一次。
    // 详情页拿不到 TMDB Key，所以只补缺失的条目，不覆盖列表留下的封面信息
    await fetchPool("all", chart, { key: "", enabled: false, keepCached: true });
    record = Widget.storage.get(key);
  }
  if (!record) return [];
  const item = toItem(record);
  item.description = `灯塔专业版 · 热播动漫正片播放量排行\n${PERIODS[period]} ${spanOf(chart)}\n${describe(record)}`;
  item.relatedItems = siblingsOf(period, chart.compact, match[3]).slice(0, 12).map(toItem);
  // TMDB 条目的图片由内置详情页提供；模块自己的条目拿海报当剧照
  if (item.type === "url") item.backdropPaths = item.posterPath ? [item.posterPath] : [];
  return item;
}

// 取回某一期所选榜单的全部条目：合并去重，「全部榜单」按正片播放量从高到低排序。
// tmdb.enabled 时顺带查 TMDB；tmdb.merge 时 TMDB 条目带 link；tmdb.keepCached 时不覆盖已有的详情缓存
async function fetchPool(board, chart, tmdb) {
  const menus = await fetchSite();
  if (!menus.length) throw new Error("热播动漫报表里没有可用榜单");
  const selected = board === "all" ? menus : menus.filter(m => m.label === board);
  if (!selected.length) {
    throw new Error(`没有名为「${board}」的榜单，可选：${menus.map(m => m.label).join("、")}`);
  }
  const pool = [];
  const byId = {};
  (await Promise.all(selected.map(menu => fetchBoard(menu, chart)))).forEach(({ label, records }) => {
    records.forEach(record => {
      const entry = { label, rank: record.rank };
      if (byId[record.showId]) byId[record.showId].boards.push(entry);
      else {
        record.boards = [entry];
        byId[record.showId] = record;
        pool.push(record);
      }
    });
  });
  if (board === "all") pool.sort((a, b) => b.playCount - a.playCount);
  if (tmdb.enabled) {
    await attachTmdb(pool, tmdb.key);
  } else if (tmdb.keepCached) {
    // 详情页补缓存时拿不到 TMDB Key，也不该联网：只用以前查过的结果，
    // 同一部作品才不会在列表里是 TMDB 条目、到详情里又变成模块条目
    pool.forEach(record => {
      const cached = cachedTmdb(record.name);
      if (cached !== undefined) record.tmdb = cached;
    });
  }
  pool.forEach(record => {
    record.merge = !!tmdb.merge;
    const storageKey = recordKey(chart.period, chart.compact, record.showId);
    if (!tmdb.keepCached || !Widget.storage.get(storageKey)) {
      record.savedAt = Date.now();
      Widget.storage.set(storageKey, record);
    }
  });
  pruneStorage();
  return pool;
}

// 同一期的记录放在 anime:<期>:<起始日>:<编号>
function recordKey(period, compact, id) {
  return `${STORAGE_PREFIX}${period}:${compact}:${id}`;
}

// 分享站点：有哪些榜单（菜单），以及进入各榜单报表的 token
async function fetchSite() {
  let data;
  try {
    data = await post(`/shares/${SHARE_ID}/viz`, { id: SHARE_ID });
  } catch (e) {
    throw new Error(`读取热播动漫榜单目录失败：${reasonOf(e)}`);
  }
  const config = parseJSON(data.vizDetail?.config, {});
  return ((config.siteConfig || {}).menus || []).map(menu => {
    const token = (data.subVizToken || {})[menu.page?.id];
    return { label: labelOf(menu.label), dashboardId: menu.page?.relId, token: token?.authorizedToken };
  }).filter(menu => menu.label && menu.dashboardId && menu.token);
}

// 单个榜单：先读报表结构（表格列、取数 token），再按这一期的日期范围取数
async function fetchBoard(menu, chart) {
  let records;
  try {
    records = await requestBoard(menu, chart);
  } catch (e) {
    throw new Error(`加载「${menu.label}」失败：${reasonOf(e)}`);
  }
  return { label: menu.label, records };
}

async function requestBoard(menu, chart) {
  const data = await post(`/shares/${SHARE_ID}/viz`, { authorizedToken: menu.token });
  const widget = (data.vizDetail?.widgets || [])
    .map(item => parseJSON(item.config, {}))
    .find(config => config.type === "chart" && config.content?.dataChart);
  if (!widget) throw new Error("报表结构已变化，找不到榜单表格");
  const dataChart = widget.content.dataChart;
  const token = (data.executeToken || {})[dataChart.viewId]?.authorizedToken;
  if (!token) throw new Error("报表没有返回取数凭证");
  const rows = (dataChart.config?.chartConfig?.datas || []).find(d => d.key === "mixed")?.rows || [];
  const computed = dataChart.config?.computedFields || [];
  const result = await post("/shares/execute", {
    viewId: dataChart.viewId,
    aggregators: [], groups: [], filters: [], orders: [],
    pageInfo: { countTotal: true, pageNo: 1, pageSize: 100 },
    functionColumns: rows.filter(row => row.category === "computedField").map(row => ({
      alias: row.colName,
      snippet: computed.find(field => field.name === row.colName)?.expression || ""
    })),
    columns: rows.map(row => ({ alias: row.colName, column: [row.colName] })),
    script: true,
    // 起止日期都按零点传，结束日不含在内：一天是 [当天, 次日)
    params: { BEGIN_SHOW_DATE: [chart.begin + " 00:00:00"], END_SHOW_DATE: [chart.end + " 00:00:00"] },
    dateConditionStr: [],
    datachartId: dataChart.id,
    vizId: menu.dashboardId
  }, token);
  const names = (result.columns || []).map(column => Array.isArray(column.name) ? column.name[0] : column.name);
  if (names.indexOf("show_name") < 0 || names.indexOf("show_id") < 0) {
    throw new Error("报表结构已变化，找不到动漫名称和编号");
  }
  return (result.rows || []).map((row, index) => toRecord(row, name => row[names.indexOf(name)], index, chart));
}

function toRecord(row, pick, index, chart) {
  // 片名里偶尔夹着零宽字符（看不见，但带着它去 TMDB 搜就对不上），去掉
  const name = String(pick("show_name") || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
  const id = String(pick("show_id") || "");
  return {
    showId: id || "h" + hash(name).toString(36),
    name: name || "未知动漫",
    poster: String(pick("poster") || ""),
    genre: String(pick("show_type") || "").replace(/,/g, "/"),
    platform: String(pick("platform") || "").split(",").filter(Boolean).map(key => PLATFORMS[key] || key).join("/"),
    openDay: String(pick("open_day") || ""),
    onlineDays: String(pick("online_days") || pick("new_online_days") || ""),
    playCount: Number(pick("play_cnt")) || 0,
    rank: Number(pick("rank_c")) || index + 1,
    updateEpisode: Number(pick("update_episode")) || 0,
    period: chart.period,
    date: chart.compact,
    end: chart.last
  };
}

// 匹配到 TMDB 的作品输出成 TMDB 条目：Rex 打开内置详情页，资源库和资源模块都按它的 TMDB 编号匹配，
// 图片要用 TMDB 的原始路径。其余的输出成模块自己的条目，用灯塔海报，详情由 loadDetail 提供。
function toItem(record) {
  // 早期缓存里的记录没有 period，那时只有日榜
  const period = record.period || "day";
  const item = {
    title: record.name,
    // 周榜、月榜的播放量是一期累计，标出来免得和日榜的数字混看
    subtitle: formatCount(record.playCount) + (period === "day" ? "" : " · " + PERIODS[period])
      + " · " + record.boards.map(b => `${b.label}第${b.rank}`).join("、"),
    description: briefOf(record),
    releaseDate: record.openDay,
    genreTitle: record.genre
  };
  const tmdb = record.tmdb;
  if (tmdb && tmdb.id) {
    item.id = tmdb.id;
    item.type = "tmdb";
    item.mediaType = "tv";
    // 早期版本的缓存里图片是完整网址，rawPath 顺便把它统一成原始路径
    if (tmdb.poster) item.posterPath = rawPath(tmdb.poster);
    if (tmdb.backdrop) item.backdropPath = rawPath(tmdb.backdrop);
    if (record.merge) item.link = linkOf(period, record);
    return item;
  }
  item.id = record.showId;
  item.type = "url";
  item.mediaType = "tv";
  item.link = linkOf(period, record);
  item.posterPath = record.poster;
  item.backdropPath = record.poster;
  return item;
}

function linkOf(period, record) {
  return `dengta:anime:${period}:${record.date}:${record.showId}`;
}

// 列表条目（首页轮播的海报）的简介：只放正片播放量、平台和更新集数。
// 周榜、月榜的播放量是一期累计，把期间标在播放量后面免得误读；排名、类型、上线时间等完整信息由详情提供。
function briefOf(record) {
  const period = record.period || "day";
  const lines = [`正片播放量 ${formatCount(record.playCount)}`
    + (period === "day" ? "" : `（${PERIODS[period]} ${spanOf(chartOf(period, record.date))}）`)];
  if (record.platform) lines.push("平台：" + record.platform);
  if (record.updateEpisode) lines.push(`更新至 ${record.updateEpisode} 集`);
  return lines.join("\n");
}

function describe(record) {
  const lines = [`正片播放量 ${formatCount(record.playCount)}（${record.boards.map(b => `${b.label} 第 ${b.rank} 名`).join("，")}）`];
  if (record.genre) lines.push("类型：" + record.genre);
  if (record.platform) lines.push("平台：" + record.platform);
  if (record.openDay) lines.push("上线：" + record.openDay + (record.onlineDays ? `（已上线 ${record.onlineDays}）` : ""));
  if (record.updateEpisode) lines.push(`更新至 ${record.updateEpisode} 集`);
  return lines.join("\n");
}

function formatCount(count) {
  if (count >= 100000000) return (count / 100000000).toFixed(2) + "亿";
  return (count / 10000).toFixed(2) + "万";
}

// ---- TMDB 封面 ----

// 给每部动漫找 TMDB 条目，结果写进 record.tmdb（null 表示确认没有）。
// 只开少量并发控制请求节奏；一开始就连着失败说明 TMDB 整体不可用（没配置、网络不通等），
// 这时放弃本轮让列表照常返回，并暂停 10 分钟不再重试。限流导致的失败不暂停。
// 时间用完还没查到的留到下次加载继续，所以封面是逐步补齐的；卡住不回的请求也等到时间用完就放弃，
// 不让封面拖垮整个列表。
async function attachTmdb(pool, key) {
  const pauseKey = "tmdb:paused:" + (key ? "key:" + hash(key) : "builtin");
  const pausedUntil = Widget.storage.get(pauseKey);
  const queue = pool.filter(record => record.tmdb === undefined);
  if (typeof pausedUntil === "number" && Date.now() < pausedUntil) {
    // 暂停期间不发请求，只用以前查到的结果
    queue.forEach(record => {
      const cached = cachedTmdb(record.name);
      record.tmdb = cached === undefined ? null : cached;
    });
    return;
  }
  const started = Date.now();
  // matched 只数联网成功的：命中缓存说明不了网络通不通
  let matched = 0, failed = 0, limited = 0, invalidKey = false, stopped = false;
  let pending = 0, drain = null, release = null;
  const worker = async () => {
    while (queue.length && !stopped && Date.now() - started < TMDB_BUDGET) {
      if (failed && !matched && pending) {
        // 还没有一次成功就出现了失败：先等在途请求的结果，再决定要不要继续发新的
        if (!drain) drain = new Promise(resolve => { release = resolve; });
        await drain;
        if (stopped) break;
      }
      const record = queue.shift();
      const cached = cachedTmdb(record.name);
      if (cached !== undefined) {
        record.tmdb = cached;
        continue;
      }
      pending++;
      try {
        record.tmdb = await withDeadline(lookupTmdb(record, key), TMDB_BUDGET - (Date.now() - started));
        matched++;
      } catch (e) {
        const reason = reasonOf(e);
        failed++;
        if (reason === TMDB_DEADLINE) stopped = true;
        if (/^HTTP 429\b|请求过于频繁/.test(reason)) limited++;
        if (key && /^HTTP 40[13]\b/.test(reason)) {
          // 用户明确填了 Key，填错了要说出来，不能悄悄换成灯塔封面
          stopped = true;
          invalidKey = true;
          throw new Error("TMDB Key 无效或没有权限，请检查填写的 TMDB Key");
        }
        if (!matched && failed >= 3) stopped = true;
      } finally {
        // 在途请求全部结束后，唤醒在等结果的线程
        if (!--pending && release) {
          const wake = release;
          drain = release = null;
          wake();
        }
      }
    }
  };
  try {
    await Promise.all(Array.from({ length: Math.min(TMDB_CONCURRENCY, queue.length) }, worker));
  } finally {
    if (stopped && !matched && failed > limited && !invalidKey) Widget.storage.set(pauseKey, Date.now() + TMDB_PAUSE);
  }
}

// 联网查一部动漫的 TMDB 条目：先搜去掉季数的主标题，没有再搜完整片名。
// 结果按片名缓存，所以翻页和以后的榜单不用重复搜索
async function lookupTmdb(record, key) {
  const base = baseTitle(record.name);
  const queries = base && base !== record.name ? [base, record.name] : [record.name];
  let item = null;
  for (let i = 0; i < queries.length && !item; i++) {
    item = pickTmdb(record, await searchTmdb(queries[i], key));
  }
  const value = item && {
    id: item.id,
    name: item.name,
    // TMDB 条目要用原始图片路径，需要完整网址时再拼
    poster: item.poster_path || "",
    backdrop: item.backdrop_path || ""
  };
  Widget.storage.set("tmdb:" + normalizeTitle(record.name), { value: value || null, expires: Date.now() + (value ? TMDB_HIT_TTL : TMDB_MISS_TTL) });
  return value || null;
}

// 还有效的缓存结果；undefined 表示没有（null 是「确认没有」）
function cachedTmdb(name) {
  const cached = Widget.storage.get("tmdb:" + normalizeTitle(name));
  return cached && typeof cached.expires === "number" && Date.now() < cached.expires ? cached.value : undefined;
}

// https://image.tmdb.org/t/p/w500/abc.jpg → /abc.jpg（原始路径自带开头的斜杠）
function rawPath(url) {
  return String(url || "").replace(/^https?:\/\/image\.tmdb\.org\/t\/p\/[^/]+/, "");
}

async function searchTmdb(query, key) {
  const params = { query, language: "zh-CN", page: 1 };
  let body;
  if (key) {
    // v3 的 API Key 放在网址参数里；v4 的 Read Access Token（以 eyJ 开头）放在请求头里。
    // 只有 Widget.http.request 能设 timeout，所以不用 get
    const bearer = /^eyJ/.test(key);
    const options = {
      url: TMDB_API + "/search/tv", method: "GET", timeout: TMDB_TIMEOUT,
      params: bearer ? params : Object.assign({ api_key: key }, params)
    };
    if (bearer) options.headers = { Authorization: "Bearer " + key };
    body = (await Widget.http.request(options)).data;
  } else {
    body = await Widget.tmdb.get("search/tv", { params });
  }
  if (!body || !Array.isArray(body.results)) throw new Error("TMDB 返回格式异常");
  return body.results;
}

// 给一次查找加上剩余的时间预算。超时就不再等它：请求本身可能还在进行，
// 完成后结果会进缓存，下次加载就能直接用上。
function withDeadline(promise, ms) {
  if (!HAS_TIMER) return promise;
  let timer;
  const lapse = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(TMDB_DEADLINE)), ms);
  });
  const clear = () => clearTimeout(timer);
  promise.then(clear, clear);
  return Promise.race([promise, lapse]);
}

// 从搜索结果里挑出同一部作品。标题完全一致 > 去掉季数后一致（本片是某一季，TMDB 只有整部）
// > TMDB 条目是主标题、片名带副标题。同分时优先动画（排除同名真人剧）、有海报、上线年份吻合的条目。
function pickTmdb(record, results) {
  const query = normalizeTitle(record.name);
  const base = normalizeTitle(baseTitle(record.name));
  const year = record.openDay.slice(0, 4);
  let best = null, bestScore = 0;
  (results || []).forEach(item => {
    const names = [item.name, item.original_name].filter(name => typeof name === "string" && name.trim());
    const norms = names.map(normalizeTitle);
    let score = 0;
    if (norms.indexOf(query) >= 0) score = 4;
    else if (base && (norms.indexOf(base) >= 0 || norms.map(stripSeason).indexOf(base) >= 0)) score = 3;
    else if (names.some(name => isSubtitleOf(record.name, name))) score = 2;
    if (!score) return;
    if ((item.genre_ids || []).indexOf(TMDB_ANIMATION) >= 0) score += 0.5;
    if (item.poster_path) score += 0.25;
    if (year && year === String(item.first_air_date || "").slice(0, 4)) score += 0.1;
    if (score > bestScore) {
      best = item;
      bestScore = score;
    }
  });
  return best;
}

// 片名以 TMDB 条目名开头，后面紧跟分隔符：JOJO的奇妙冒险 黄金之风 → 条目「JOJO的奇妙冒险」
function isSubtitleOf(title, name) {
  if (name.trim().length < 2) return false;
  const head = title.toLowerCase().indexOf(name.trim().toLowerCase()) === 0 ? name.trim().length : -1;
  return head > 0 && head < title.length && /[\s:：·・•\-—–]/.test(title.charAt(head));
}

// 去掉季数、年番、全集这类后缀的主标题：一人之下 第六季 → 一人之下，大王饶命3 → 大王饶命
function baseTitle(title) {
  return String(title || "").trim()
    .replace(/\s*(第\s*[0-9一二三四五六七八九十]+\s*季|[0-9一二三四五六七八九十]+季|年番|完结季|全集|[Ss]eason\s*[0-9]+|[0-9]+)\s*$/, "")
    .trim();
}

// 比较片名用：忽略大小写、空白和标点，罗马数字换成阿拉伯数字（斗罗大陆Ⅱ绝世唐门 = 斗罗大陆2绝世唐门）
function normalizeTitle(text) {
  return String(text || "").toLowerCase()
    .replace(/[ⅰⅱⅲⅳⅴⅵⅶⅷⅸⅹⅺⅻ]/g, digit => "ⅰⅱⅲⅳⅴⅵⅶⅷⅸⅹⅺⅻ".indexOf(digit) + 1)
    .replace(/[\s·•・:：,，.。!！?？'"“”‘’\-_~～()（）\[\]【】《》<>「」『』、;；\\\/×]/g, "");
}

function stripSeason(text) {
  return text.replace(/(第?[0-9一二三四五六七八九十]+季|年番|完结季|全集|season[0-9]+)$/, "");
}

// ---- 缓存与工具 ----

// 同一期榜单里的其他动漫，作为详情页的关联推荐
function siblingsOf(period, compact, id) {
  const prefix = `${STORAGE_PREFIX}${period}:${compact}:`;
  return (Widget.storage.keys() || [])
    .filter(key => key.indexOf(prefix) === 0)
    .map(key => Widget.storage.get(key))
    .filter(record => record && record.showId !== id)
    .sort((a, b) => b.playCount - a.playCount);
}

// 详情缓存按写入时间保留 RECORD_TTL，避免存储无限增长；过期后打开详情会重新取。
// 旧版本写下的记录没有写入时间，按 45 天内结束的日榜算。
// 过期的 TMDB 匹配结果也在这里清掉。
function pruneStorage() {
  const now = Date.now();
  (Widget.storage.keys() || []).forEach(key => {
    const anime = /^anime:(?:(day|week|month):)?(\d{8}):/.exec(key);
    if (anime) {
      const record = Widget.storage.get(key);
      const fresh = record && typeof record.savedAt === "number" ? now - record.savedAt < RECORD_TTL
        : chartOf(anime[1] || "day", anime[2]).end > isoOf(shiftDate(today(), -45));
      if (!fresh) Widget.storage.remove(key);
      return;
    }
    if (key.indexOf("tmdb:") !== 0) return;
    const entry = Widget.storage.get(key);
    if (entry && typeof entry.expires === "number" && entry.expires < now) Widget.storage.remove(key);
  });
}

async function post(path, body, executeToken) {
  let url = DENGTA_API + path;
  if (executeToken) url += "?executeToken=" + encodeURIComponent(executeToken);
  let response;
  try {
    response = await Widget.http.post(url, body, { headers: { Accept: "application/json" } });
  } catch (e) {
    throw new Error("请求失败：" + reasonOf(e));
  }
  const envelope = parseJSON(response?.data, null);
  if (!envelope || envelope.success !== true || envelope.data == null) {
    throw new Error("接口返回异常：" + (envelope?.message || `HTTP ${response?.statusCode}`));
  }
  return envelope.data;
}

function parseJSON(value, fallback) {
  if (typeof value !== "string") return value == null ? fallback : value;
  try { return JSON.parse(value); } catch (e) { return fallback; }
}

function reasonOf(error) {
  return (error && error.message) || String(error);
}

// 报表里的文案是 {"zh-CN":"新番榜"} 这样的 JSON 字符串
function labelOf(value) {
  const parsed = parseJSON(value, null);
  if (parsed && typeof parsed === "object") return parsed["zh-CN"] || parsed.en || parsed["en-US"] || "";
  return typeof parsed === "string" ? parsed : "";
}

function hash(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return Math.abs(h);
}

// ---- 日期 ----
// 都按北京时间算；Date 对象是当天零点，只当作日历上的一天来用
function today() {
  return toDate(compactOf(new Date(Date.now() + 8 * 60 * 60 * 1000)));
}

// 往前第几期。日榜的选项是从今天数起第几天（latest 是昨天），周榜、月榜的选项是往前第几周、第几个月
function backOf(period, value) {
  if (value == null || value === "" || value === "latest") return 0;
  return Math.max(0, (Number(value) || 0) - (period === "day" ? 1 : 0));
}

// 一期榜单的范围。「最新」是昨天所在的那一天 / 自然周（周一起）/ 自然月，back 是再往前的天数、周数、月数；
// shift 留给「昨天还没出数据」的情况，整体再往前退几天
function chartRange(period, back, shift) {
  const anchor = shiftDate(today(), -1 - (shift || 0));
  const start = period === "week" ? startOfWeek(shiftDate(anchor, -7 * back))
    : period === "month" ? startOfMonth(anchor, -back)
    : shiftDate(anchor, -back);
  return chartOf(period, compactOf(start));
}

// 从起始日还原一期的范围：详情链接和缓存键里只带起始日。
// begin、end 是发给报表的起止日期（end 不含在内），last 是实际上的最后一天
function chartOf(period, compact) {
  const start = toDate(compact);
  const end = period === "week" ? shiftDate(start, 7) : period === "month" ? startOfMonth(start, 1) : shiftDate(start, 1);
  return { period, begin: isoOf(start), end: isoOf(end), last: isoOf(shiftDate(end, -1)), compact };
}

// 「2026-12-05」「2026-11-30 ~ 2026-12-06」
function spanOf(chart) {
  return chart.last === chart.begin ? chart.begin : `${chart.begin} ~ ${chart.last}`;
}

// 一周从周一开始
function startOfWeek(date) {
  return shiftDate(date, -((date.getUTCDay() + 6) % 7));
}

// date 所在月份往前 offset 个月的那个月的第一天
function startOfMonth(date, offset) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + offset, 1));
}
function toDate(compact) {
  return new Date(Date.UTC(Number(compact.slice(0, 4)), Number(compact.slice(4, 6)) - 1, Number(compact.slice(6, 8))));
}
function compactOf(date) {
  return "" + date.getUTCFullYear() + pad2(date.getUTCMonth() + 1) + pad2(date.getUTCDate());
}
function isoOf(date) {
  return `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`;
}
function shiftDate(date, days) {
  const shifted = new Date(date.getTime());
  shifted.setUTCDate(shifted.getUTCDate() + days);
  return shifted;
}
function pad2(n) {
  return (n < 10 ? "0" : "") + n;
}
