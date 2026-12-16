// Zero-dependency offline tests for modules/dengta-hot-anime.js.
// Run from the repository root with: node --test tests/dengta-hot-anime.test.js
// Dengta and TMDB are mocked, so the tests never touch the network.

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const candidates = [
  process.env.MODULE_PATH,
  path.join(__dirname, "..", "modules", "dengta-hot-anime.js"),
  path.join(__dirname, "..", "dengta-hot-anime.snapshot.js"),
].filter(Boolean);
const modulePath = candidates.find((candidate) => fs.existsSync(candidate));
if (!modulePath) throw new Error("Cannot find dengta-hot-anime.js; set MODULE_PATH");
const source = fs.readFileSync(modulePath, "utf8");

// 2026-12-16 12:00 in Beijing. The module's "latest" day is therefore
// 2026-12-15, its latest week starts 2026-12-14, and its latest month is Dec.
const FIXED_NOW = Date.UTC(2026, 11, 16, 4, 0, 0);
class FixedDate extends Date {
  static now() { return FIXED_NOW; }
}

const COLUMNS = [
  "show_name", "show_id", "poster", "show_type", "platform", "open_day",
  "online_days", "play_cnt", "rank_c", "update_episode",
];

function row(name, id, playCount, rank, extra = {}) {
  const values = {
    show_name: name,
    show_id: id,
    poster: `https://example.test/${id}.jpg`,
    show_type: "玄幻,冒险",
    platform: "tencent,bilibili",
    open_day: "2026-12-01",
    online_days: "15天",
    play_cnt: playCount,
    rank_c: rank,
    update_episode: 12,
    ...extra,
  };
  return COLUMNS.map((column) => values[column]);
}

function loadModule({ boards, execute, tmdbSearch, tmdbRequest } = {}) {
  const boardDefs = boards || [
    { label: "新番榜", dashboardId: "dash-new", rows: [row("新番甲", "a1", 300000, 1)] },
    { label: "古风榜", dashboardId: "dash-ancient", rows: [row("古风乙", "b1", 200000, 1)] },
  ];
  const store = new Map();
  const calls = { execute: [], tmdbSearch: [], tmdbRequest: [] };

  const Widget = {
    storage: {
      get: (key) => store.get(key),
      set: (key, value) => store.set(key, value),
      remove: (key) => store.delete(key),
      keys: () => [...store.keys()],
    },
    http: {
      post: async (url, body) => {
        let data;
        if (url.includes("/shares/execute")) {
          calls.execute.push(body);
          const board = boardDefs.find((item) => item.dashboardId === body.vizId);
          const rows = execute ? execute(body, board) : board.rows;
          data = {
            columns: COLUMNS.map((name) => ({ name: [name] })),
            rows,
          };
        } else if (body.id) {
          data = {
            vizDetail: {
              config: JSON.stringify({
                siteConfig: {
                  menus: boardDefs.map((board, index) => ({
                    label: JSON.stringify({ "zh-CN": board.label }),
                    page: { id: `page-${index}`, relId: board.dashboardId },
                  })),
                },
              }),
            },
            subVizToken: Object.fromEntries(
              boardDefs.map((board, index) => [`page-${index}`, { authorizedToken: `token-${index}` }]),
            ),
          };
        } else if (body.authorizedToken) {
          const index = Number(body.authorizedToken.split("-")[1]);
          const board = boardDefs[index];
          const viewId = `view-${board.dashboardId}`;
          data = {
            vizDetail: {
              widgets: [{
                config: JSON.stringify({
                  type: "chart",
                  content: {
                    dataChart: {
                      id: `chart-${board.dashboardId}`,
                      viewId,
                      config: {
                        chartConfig: {
                          datas: [{ key: "mixed", rows: COLUMNS.map((colName) => ({ colName })) }],
                        },
                        computedFields: [],
                      },
                    },
                  },
                }),
              }],
            },
            executeToken: { [viewId]: { authorizedToken: `execute-${index}` } },
          };
        } else {
          throw new Error(`Unexpected Dengta request: ${url} ${JSON.stringify(body)}`);
        }
        return { data: { success: true, data }, statusCode: 200 };
      },
      request: async (options) => {
        calls.tmdbRequest.push(options);
        if (!tmdbRequest) throw new Error("Unexpected TMDB HTTP request");
        return { data: await tmdbRequest(options) };
      },
    },
    tmdb: {
      get: async (endpoint, options) => {
        calls.tmdbSearch.push({ endpoint, options });
        if (!tmdbSearch) throw new Error("Unexpected built-in TMDB search");
        return tmdbSearch(options.params.query);
      },
    },
  };

  const context = {
    Widget,
    console,
    Date: FixedDate,
    setTimeout,
    clearTimeout,
  };
  vm.createContext(context);
  vm.runInContext(source, context, { filename: modulePath });
  return { context, store, calls };
}

test("metadata stays aligned with the documented module", () => {
  const { context } = loadModule();
  assert.equal(context.WidgetMetadata.id, "rex.dengta.hot-anime");
  assert.equal(context.WidgetMetadata.version, "1.3.4");
  assert.equal(context.WidgetMetadata.modules[0].functionName, "loadList");
  assert.equal(context.WidgetMetadata.modules[0].cacheDuration, 0);
});

test("all charts merge, de-duplicate, sort by plays, and paginate", async () => {
  const newRows = Array.from({ length: 8 }, (_, i) =>
    row(i === 0 ? "共\u200b同作品" : `新番${i}`, i === 0 ? "shared" : `n${i}`, 100000 - i * 1000, i + 1));
  const ancientRows = [
    row("共同作品", "shared", 100000, 3),
    ...Array.from({ length: 7 }, (_, i) => row(`古风${i}`, `g${i}`, 50000 - i * 1000, i + 1)),
  ];
  const { context } = loadModule({
    boards: [
      { label: "新番榜", dashboardId: "dash-new", rows: newRows },
      { label: "古风榜", dashboardId: "dash-ancient", rows: ancientRows },
    ],
  });

  const page1 = await context.loadList({ board: "all", period: "day", date: "latest", cover: "dengta", page: 1 });
  const page2 = await context.loadList({ board: "all", period: "day", date: "latest", cover: "dengta", page: 2 });

  assert.equal(page1.length, 10);
  assert.equal(page2.length, 5);
  assert.equal(page1[0].title, "共同作品");
  assert.match(page1[0].subtitle, /新番榜第1、古风榜第3/);
  assert.match(page1[0].description, /平台：腾讯视频\/哔哩哔哩/);
  assert.equal(page1[0].link, "dengta:anime:day:20261215:shared");
});

test("weekly and monthly ranges use natural calendar periods", async () => {
  const { context, calls } = loadModule();

  const weekly = await context.loadList({ board: "古风榜", period: "week", week: "latest", cover: "dengta", page: 1 });
  const monthly = await context.loadList({ board: "古风榜", period: "month", month: "1", cover: "dengta", page: 1 });

  assert.deepEqual(JSON.parse(JSON.stringify(calls.execute[0].params)), {
    BEGIN_SHOW_DATE: ["2026-12-14 00:00:00"],
    END_SHOW_DATE: ["2026-12-21 00:00:00"],
  });
  assert.deepEqual(JSON.parse(JSON.stringify(calls.execute[1].params)), {
    BEGIN_SHOW_DATE: ["2026-11-01 00:00:00"],
    END_SHOW_DATE: ["2026-12-01 00:00:00"],
  });
  assert.match(weekly[0].subtitle, /周榜/);
  assert.match(monthly[0].description, /月榜 2026-11-01 ~ 2026-11-30/);
});

test("latest falls back one day before Dengta publishes yesterday", async () => {
  const { context, calls } = loadModule({
    boards: [{ label: "新番榜", dashboardId: "dash-new", rows: [] }],
    execute: (body) => body.params.BEGIN_SHOW_DATE[0].startsWith("2026-12-15")
      ? []
      : [row("前天作品", "fallback", 123456, 1)],
  });

  const items = await context.loadList({ board: "all", period: "day", date: "latest", cover: "dengta", page: 1 });
  assert.equal(items[0].title, "前天作品");
  assert.equal(items[0].link, "dengta:anime:day:20261214:fallback");
  assert.deepEqual(calls.execute.map((call) => call.params.BEGIN_SHOW_DATE[0]), [
    "2026-12-15 00:00:00",
    "2026-12-14 00:00:00",
  ]);
});

test("detail returns ranking text and same-period siblings, even after cache loss", async () => {
  const { context, store } = loadModule({
    boards: [{
      label: "新番榜",
      dashboardId: "dash-new",
      rows: [row("甲", "a", 300000, 1), row("乙", "b", 200000, 2), row("丙", "c", 100000, 3)],
    }],
  });
  const items = await context.loadList({ board: "all", period: "day", date: "latest", cover: "dengta", page: 1 });
  let detail = await context.loadDetail(items[0].link);
  assert.match(detail.description, /正片播放量 30\.00万（新番榜 第 1 名）/);
  assert.deepEqual(detail.relatedItems.map((item) => item.title), ["乙", "丙"]);

  store.clear();
  detail = await context.loadDetail(items[0].link);
  assert.equal(detail.title, "甲");
  assert.deepEqual(detail.relatedItems.map((item) => item.title), ["乙", "丙"]);
});

test("TMDB matching strips season suffixes and reuses its cache", async () => {
  const { context, calls } = loadModule({
    boards: [{
      label: "新番榜",
      dashboardId: "dash-new",
      rows: [row("一人之下 第六季", "yiren", 123456789, 1)],
    }],
    tmdbSearch: (query) => ({
      results: query === "一人之下" ? [{
        id: 12345,
        name: "一人之下",
        original_name: "一人之下",
        genre_ids: [16],
        poster_path: "/poster.jpg",
        backdrop_path: "/backdrop.jpg",
        first_air_date: "2026-12-01",
      }] : [],
    }),
  });

  const params = { board: "all", period: "day", date: "latest", cover: "tmdb", detail: "merge", page: 1 };
  const first = await context.loadList(params);
  const second = await context.loadList(params);

  assert.equal(first[0].type, "tmdb");
  assert.equal(first[0].id, 12345);
  assert.equal(first[0].posterPath, "/poster.jpg");
  assert.equal(first[0].link, "dengta:anime:day:20261215:yiren");
  assert.equal(second[0].id, 12345);
  assert.equal(calls.tmdbSearch.length, 1);
  assert.equal(calls.tmdbSearch[0].options.params.query, "一人之下");
});

test("TMDB outage falls back to Dengta posters and pauses retries", async () => {
  const rows = Array.from({ length: 20 }, (_, i) => row(`作品${i}`, `s${i}`, 100000 - i, i + 1));
  const { context, calls } = loadModule({
    boards: [{ label: "新番榜", dashboardId: "dash-new", rows }],
    tmdbSearch: () => { throw new Error("HTTP 500"); },
  });
  const params = { board: "all", period: "day", date: "latest", cover: "tmdb", page: 1 };

  const first = await context.loadList(params);
  const searchesAfterFirst = calls.tmdbSearch.length;
  const second = await context.loadList(params);

  assert.ok(first.every((item) => item.type === "url"));
  assert.ok(second.every((item) => item.type === "url"));
  // Eight lookups are already in flight when the outage is detected; the
  // remaining twelve must not be started, and the pause blocks the next load.
  assert.equal(searchesAfterFirst, 8);
  assert.equal(calls.tmdbSearch.length, searchesAfterFirst);
});

test("an invalid user-supplied TMDB key is reported instead of hidden", async () => {
  const { context } = loadModule({
    boards: [{ label: "新番榜", dashboardId: "dash-new", rows: [row("甲", "a", 100000, 1)] }],
    tmdbRequest: () => { throw new Error("HTTP 401 Unauthorized"); },
  });

  await assert.rejects(
    context.loadList({
      board: "all", period: "day", date: "latest", cover: "tmdb", tmdbKey: "bad-key", page: 1,
    }),
    /TMDB Key 无效或没有权限/,
  );
});

test("unknown chart names list the available charts", async () => {
  const { context } = loadModule();
  await assert.rejects(
    context.loadList({ board: "不存在的榜", period: "day", date: "latest", cover: "dengta", page: 1 }),
    /没有名为「不存在的榜」的榜单，可选：新番榜、古风榜/,
  );
});
