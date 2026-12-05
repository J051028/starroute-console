# 星途导航 · StarRouteX 通勤台

用真实天文距离规划一条银河航线：选站点、比价四种船型、逐段语音导航。纯前端单页，原生 JS + Canvas 2D，零依赖、零构建，打开 `index.html` 就能跑。

> 信息架构参考 starroutex.com 的公开界面（图层 / 路况 / 可达、20,000 光年尺度、家与公司、四种出行、探索 / 路线 / 我的），代码为本项目独立实现。

![行程台](docs/preview-plan.jpg)

## 功能

**规划**
- 11 个站点 + 12 个景点，景点依附宿主站点，同样参与距离与计价
- 最多 3 个停靠站，已选序列支持上下调序与删除
- 家 / 公司快捷卡，一键填充起讫点
- 四种出行方式并列报价：自驾 1.20c、叫船 0.60c、拼船 0.50c、班船 0.35c
- 附加服务多选：虫洞优先放行 +18%、恒温休眠舱 +12%、星域保险 +6%、行李 20 吨 +4%
- 勾选虫洞后显示下一班放行时刻（每 3 小时一批）

![出行比价](docs/preview-ships.jpg)

**航行**
- 全宽星图 + 底部驾驶条：当前指令、剩余距离、预计到达、进度
- 逐段语音播报（Web Speech API），可关闭
- 手动推进 / 自动航行切换，空格键在航行态等同「继续」
- 穿越虫洞时星图切线、装饰网络压暗
- 到达卡展示总里程 / 总用时 / 实付，支持五星评分

![航行](docs/preview-nav.jpg)

**其他**
- 探索页按奇观 / 遗迹 / 自然 / 黑洞 / 工业筛选，卡片显示距出发地距离
- 路线页：收藏路线、历史行程再走、信用分 / 累计里程 / 累计支出
- 我的页：钱包充值、家与公司、默认出行方式、语音与音效开关、手动推进开关
- 地图工具：极坐标图层、路况染色、以出发地为圆心的等时圈

## 目录结构

```
starroute-console/
├── index.html              # 唯一入口，结构与语义
├── assets/
│   ├── style.css           # 全部样式（含响应式断点）
│   ├── app.js              # 数据 + 星图渲染 + 状态与交互
│   └── favicon.svg
├── docs/                   # README 用截图
├── .github/workflows/pages.yml   # Pages 部署
├── .nojekyll
└── LICENSE
```

代码组织（`assets/app.js` 内按注释分节）：

| 分节 | 作用 |
| --- | --- |
| 数据 | `PLACES` / `SPOTS` / `SHIPS` / `EXTRAS`，统一进 `POINTS` 字典 |
| 行程计算 | `legList` / `totalDist` / `totalFare` / `nextWarpSlot` |
| 星图渲染 | `resize` / `buildSamples` / `drawFrame`（rAF 驱动） |
| 侧栏渲染 | `renderPlan` / `renderExplore` / `renderRoutes` / `renderMe` |
| 航行流程 | `startTrip` / `runLegs` / `waitAdvance` / `arrive` |
| 交互与音效 | 事件委托、`ping`（WebAudio）、`speak`（TTS） |

## 本地运行

直接双击 `index.html` 即可。若想用本地服务器（语音、剪贴板等 API 在 `file://` 下可能受限）：

```bash
python -m http.server 8080
# 或
npx serve .
```

然后访问 `http://localhost:8080`。

## 部署到 GitHub Pages

仓库已内置 `.github/workflows/pages.yml`，推上去之后：

1. 打开仓库 **Settings → Pages**
2. **Source** 选择 **GitHub Actions**
3. 推一次 `main`（或在 Actions 里手动 Run workflow）

构建完成后站点地址为 `https://<用户名>.github.io/<仓库名>/`。全部资源使用相对路径，放在子路径下也能正常加载。

不想用 Actions 的话，也可以把 Source 选成 **Deploy from a branch**，分支 `main`、目录 `/ (root)`，效果相同。

## 换算与定价

真实天文距离按光速折算，全部在 `数据` 与 `行程计算` 两节里，改常量即可换世界观。

```
1 光年 = 3.155815e7 光秒
单段票价 = 1200 + 距离(光秒) / 3.155815e7 × 4.322e7 × 船型系数
总价 = Σ 单段票价 × (1 + 附加服务加价)
航行时间 = 总距离 / 船速（c 为单位）
```

以地球 → 仙女座（2.04 万光年、0.60c 叫船）为例：约 3.40 万年、1.04 万亿星币。

船型系数：自驾 0.35、叫船 1.00、拼船 0.55、班船 0.15。

## 已知局限

- 站点距离、票价为演示数据，按上述公式换算，不对应真实航线
- 无后端、无账号体系，收藏、钱包、历史记录只存在当前页面内存里，刷新即重置
- 语音播报依赖浏览器 Web Speech API，部分浏览器 / 系统缺少中文语音包时会静默失败
- 星图为概念示意图，非等比例天文投影；「可达圈」按当前航速做等时估算

## License

[MIT](LICENSE)