# rex-modules

Rex（rexnow.tv）单文件模块集合。每个模块为独立的 JavaScript 文件，可通过地址或文件导入 Rex。

## 模块列表

| 模块 | 版本 | 文件 |
| --- | --- | --- |
| 灯塔热播动漫 | 1.3.4 | `modules/dengta-hot-anime.js` |
| 通用榜单（二次开发） | 0.2.4 | `modules/charts-universal.js` |

## 灯塔热播动漫

灯塔专业版「热播动漫」正片播放量排行。数据源为灯塔 App「网播」页公开的 Datart 报表分享页，无需登录。灯塔每日 08:00 更新前一日数据；数据发布前，「最新」自动回退至上一期。

### 导入

地址导入：

```
https://raw.githubusercontent.com/2698228164/rex-modules/main/modules/dengta-hot-anime.js
```

也可下载文件后在 Rex 内导入。模块路径不随版本变更，更新后沿用同一地址。

### 功能

- 榜单：新番榜、年番榜、古风榜、都市榜、科幻榜，以及合并去重后的全部榜单
- 周期：日榜、周榜（自然周）、月榜（自然月），支持往期查询
- 分页：每榜每期 Top 10，模块内按每页 10 条分页
- 封面：按片名匹配 TMDB，匹配成功输出 TMDB 条目（Rex 内置详情页，可匹配资源库）；未匹配或 TMDB 不可用时回退灯塔海报
- 详情：播放量、各榜排名、类型、平台、上线时间、更新集数及同期作品
- 刷新策略：榜单结果不缓存（`cacheDuration: 0`），每次打开重新取数，适用于首页海报场景；TMDB 匹配结果保留本地缓存

### 参数

| 参数 | 说明 |
| --- | --- |
| TMDB Key | 全局参数，可选。支持 v3 API Key 与 v4 Read Access Token；留空使用 Rex 内置 TMDB 访问 |
| 榜单 | 全部榜单 / 新番榜 / 年番榜 / 古风榜 / 都市榜 / 科幻榜 |
| 日期分类 | 日榜 / 周榜 / 月榜 |
| 日期 / 周 / 月 | 当前分类下的期次，默认最新 |
| 封面 | TMDB 优先（默认）/ 灯塔海报 |
| 详情页 | 封面为 TMDB 优先时可选：Rex 内置（默认）/ 附带灯塔排行信息 |
| 页码 | 每页 10 条 |

### 说明

- 卡片副标题显示播放量与各榜排名；简介显示播放量、平台与更新集数。周榜、月榜播放量为整期累计，界面中会注明。
- 自填 TMDB Key 无效时直接报错，不回退内置访问。TMDB 整体不可用时列表正常返回，10 分钟内暂停重试。
- TMDB 查询设有时间预算。首次加载未完成匹配的作品先显示灯塔海报，下次加载自动替换。
- 「附带灯塔排行信息」依赖 Rex 将 `loadDetail` 结果合并至内置详情页，实际效果以 App 实现为准。
- 灯塔每日仅更新一次。08:00 前刷新，返回的仍为上一期数据。

### 版本记录

- **1.3.4**（2026-12-16）：榜单不缓存，每次打开重新取数；新增离线测试；1.3.3 原文件备份于 `backups/dengta-hot-anime-v1.3.3.js`
- **1.3.3**（2026-12-06）：`site` 改为仓库地址

### 测试

离线测试位于 `tests/`，以模拟的灯塔报表与 TMDB 返回运行模块，不访问网络：

```bash
node --test tests/dengta-hot-anime.test.js
```

## 通用榜单（二次开发）

基于 [baranwang/rex-widget](https://github.com/baranwang/rex-widget/tree/main/apps/charts-universal) 的 `charts-universal` 二次开发（原作者 Baran，MIT 许可），署名 Baran / 清水。汇总腾讯视频、爱奇艺、优酷视频、芒果 TV、哔哩哔哩各频道热门榜单，封面经 MediaRef / TMDB 匹配。

地址导入：

```
https://raw.githubusercontent.com/2698228164/rex-modules/main/modules/charts-universal.js
```

二次开发改动：

- 修复榜单分类失效：原实现通过 `dynamicOptions` 按频道动态加载榜单选项，部分 Rex 版本不刷新动态选项，切换频道后分类失效。改为静态 `belongTo` 参数，每频道一个 `chart_<频道>`，选项写死在元数据中。
- 新增动漫总榜：聚合哔哩哔哩国创三日榜（25%）、腾讯视频动漫热搜榜（25%）、爱奇艺动漫热播榜（20%）、优酷国创榜（20%）、芒果 TV 动漫热播榜（10%），按归一化片名合并，综合分 = Σ 权重 × 排名分，未上榜记 0。非官方统一排名，单源失败自动降级；未匹配到 TMDB 的作品以平台卡片保留展示，避免排名缺位。
- 本仓库构建未注入 MediaRef 内置 key，TMDB 匹配走标题搜索；可在全局配置填写自己的 MediaRef API Key，启用按平台作品 ID 精确反查。

## 声明

数据来自灯塔专业版公开分享页面，仅供个人学习参考，版权归灯塔专业版所有。TMDB 数据来自 The Movie Database 公开接口。通用榜单模块基于 baranwang/rex-widget 的 charts-universal 二次开发，遵循 MIT 许可，版权归原作者 Baran 所有。
