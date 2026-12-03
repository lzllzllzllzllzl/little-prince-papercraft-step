# 小王子 · 纸艺星图旅行

> 这是在测试 **Step5 的前端能力**。

一个用 `papercraft` Agent Skill + three.js 制作的交互式纸艺星图网页：小王子乘着纸艺飞行器，沿着清晰的金色路线从 **B612 星球** 出发，途经 7 个原著标志性地点，最终抵达 **地球沙漠**。

![预览](./preview.png)

## 这个页面做了什么

- 一张可交互的深蓝纸艺星图，带星座、罗盘、坐标网格和一条从左上到右下的金色虚线路线。
- 8 个按故事顺序排列的站点，每个站点都有独立纸艺场景和清晰站名：
  1. B612 星球（玫瑰、火山、猴面包树幼苗）
  2. 玫瑰园（成排玫瑰）
  3. 国王星球（王座、国王）
  4. 爱慕虚荣者星球（礼帽、镜子）
  5. 商人星球（书桌、星星罐）
  6. 点灯人星球（点灯柱与暖光）
  7. 狐狸的草原（麦田、狐狸、太阳）
  8. 地球沙漠（沙丘、玫瑰）
- 纸艺飞行器沿路线自动飞行，到站停留并显示该站的原著气质文案。
- 鼠标环视、滚轮推进、点击旗帜或底部圆点直达任意站点；支持播放/暂停、上一站/下一站与键盘方向键。
- 竖屏下自动拉远相机，保证 8 个站点和整条路线都在画面内。

## 大概是用什么方式做的

核心思路是：**不把它做成普通 HTML 卡片，而是做成一个可从固定视角俯看的 3D 纸艺世界**。

1. **风格框架**：使用 `papercraft` skill 提供的方法与 three.js 工具包。固定 harness（`harness.js`）负责渲染器、灯光、纸材质、阴影、移轴景深、时钟和输入；`scene.js` 只负责写这个主题自己的世界。
2. **纸材质**：`paperkit-3d.js` 的 Lambert 纸材质带 wrap 光照、彩色阴影泄漏和 PCSS 软阴影；`PaperPost` 做景深、接触遮蔽、ACES 调色、暗角与极轻的颗粒。
3. **程序化印刷**：`paperkit-2d.js` 在 Canvas 2D 上生成每张纸片的印刷纹理（渐变、斑点、层片唇边与阴影、切边线），不需要外部图片素材。
4. **结构类型**：星球用 4 片分层穹顶；树和仙人掌用开槽交叉卡；玫瑰、麦穗、王冠、礼帽等用 `drawnPiece` 生成带真实厚度的裁切卡；人物是正面卡 + 侧面卡的纸偶结构。
5. **路线与运动**：路线控制点经 `CatmullRomCurve3` 平滑；飞行器按固定时钟沿曲线移动，带轻微起伏、朝向切线和转弯侧倾。状态机在 `auto / seek / paused` 之间切换，到站自动停留。
6. **旗帜文字**：3D 场景里保留实体纸旗；站名使用跟随 3D 旗帜投影的 HTML 纸签呈现，这样在任何镜头距离都绝对清晰可读。
7. **本地化**：three.js r187 的 `three.module.js` 与 `three.core.js` 都放在 `vendor/`，不依赖 CDN。

## 构建过程

这个项目是静态站点，没有 npm 构建步骤。构建过程就是：

```text
papercraft skill 方法
  → 读参考与模板 API
  → 写纸艺规格（配色 / 光照 / 镜头 / 元素清单）
  → 用 Canvas 2D 程序化画地面、星座、路线和每张纸片
  → 用 paperkit-3d 把纸片变成有厚度、有切边、有阴影的 3D 卡片
  → 用 harness 的固定时钟驱动世界升起、飞行器旅行、到站停留
  → 叠加 HTML 纸签与交互控件
  → 用 headless Edge 渲染检查不同尺寸与交互
  → push 到 GitHub
  → GitHub Actions 把目录打包成 Pages artifact
  → actions/deploy-pages 发布到 GitHub Pages
```

具体来说，代码层面分这几步：

1. `H.printGround(...)` 在一张连续画布上印出星图底色、网格、星座、罗盘和金色路线。
2. `H.dome(...)` 为每个站点生成分层纸星球；`P2.drawnPiece(...)` + `makeCard(...)` / `H.popup(...)` 生成场景道具并把它们放到星球顶部。
3. `flagGroup(...)` 生成实体纸旗；`updateFlagLabels()` 每帧把 3D 旗面位置投影到屏幕，更新 HTML 纸签位置。
4. `makeAirship()` 生成飞行器纸偶；`updateJourney()` 按固定时钟更新 `progress`，驱动位置、朝向与到站逻辑。
5. `H.onStep(...)` 把飞行器和纸屑粒子挂到 harness 时钟；`H.start()` 启动世界。
6. GitHub Actions 在 `.github/workflows/deploy.yml` 中把仓库根目录作为 Pages artifact 上传并部署。

## 本地运行

由于使用了 ES modules，需要通过 HTTP 打开，不要直接双击 `index.html`：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

## 部署

仓库名后缀带 `Step`，表示这是用 Step 构建和测试的前端能力。推送到 `main` 后，GitHub Actions 会自动部署到 GitHub Pages。

## 目录结构

```text
.
├── index.html                  页面、UI 与 import map
├── scene.js                    《小王子》星图世界、角色、路线、交互
├── harness.js                  papercraft 固定 3D harness
├── lib/                        papercraft 工具包（本地副本）
├── vendor/                     three.js r187（本地副本）
├── .github/workflows/
│   └── deploy.yml              GitHub Pages 部署工作流
├── preview.png                 预览图
└── README.md                   本文件
```
