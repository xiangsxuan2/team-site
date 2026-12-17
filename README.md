# 丞象组合 — 团队数字名片

一个用于黑客松现场展示、并作为团队长期线上名片的单页作品集站点。
纯静态：`React + TypeScript + Vite + Tailwind CSS v4 + shadcn/ui + Motion + Lenis`，构建产物直接丢到 GitHub Pages。

```
BUILD IDEAS. MAKE THINGS REAL.
```

---

## 快速开始

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build → dist/
npm run preview    # 本地预览生产构建
npm run lint       # oxlint
```

需要 Node ≥ 20.19（本项目开发时用的是 Node 26 / npm 11）。

## 目录结构

```
src/
├─ data/            # 所有文案与项目资料都在这里，改内容不用碰组件
│  ├─ site.ts       # 团队名、首屏文案、成员、联系方式、导航
│  ├─ projects.ts   # 代表作品 / 工作流程
│  └─ trade.ts      # 外贸通：作品卡 + 案例区（岗位墙 / 演示 / 红线 / 数字）
├─ types.ts         # Project、Member 等类型定义
├─ sections/        # 7 个页面区块，顺序即页面顺序
├─ components/
│  ├─ ui/           # shadcn/ui 生成的原子组件（直接改，不是黑盒）
│  ├─ motion/       # Reveal / RevealGroup / RevealItem / Marquee
│  ├─ layout/       # 导航、页脚、Section 外壳与标题
│  └─ ...           # Monogram、ProjectCover、TradeWallCover、GithubMark
├─ hooks/useLenis.ts   # 平滑滚动 + 锚点跳转（尊重减少动效设置）
├─ lib/motion.ts       # 全站动效参数（时长、曲线、stagger）
├─ lib/asset.ts        # public/ 资源路径（自动带 BASE_URL）
└─ index.css           # 设计 token：色板、字体、字号阶梯、缓动
scripts/
├─ export-png.mjs   # 整页导出高清 PNG 长图（一键脚本）
├─ shoot.mjs        # 抓线上产品截图 → public/shots/*.webp
├─ qa.mjs           # 桌面/平板/移动三视口自查 + 横向溢出检查
└─ og.mjs           # 生成 public/og.png 社交预览图
```

## 设计系统（改这里就能改全站观感）

集中定义在 `src/index.css`：

| 类别 | 约定 |
|---|---|
| 配色 | 暖白底 `#faf9f7` + 近黑正文 + **一个**朱红强调色（`--signal`，`oklch(0.585 0.196 32)`）。不用蓝色科技光效 |
| 字体 | 正文 Geist Variable / 标题衬线强调 Instrument Serif Italic / 小标签 JetBrains Mono，全部自托管（`@fontsource`），不走 Google Fonts |
| 字号 | `text-display` / `text-h2` / `text-h3` / `text-eyebrow` / `text-lead`，大标题用 `clamp()` 做流体缩放 |
| 留白 | 区块上下 `clamp(4.5rem, 9vw, 7.5rem)`，不要在组件里零散写 `py-20` |
| 圆角 | `--radius: 0.75rem`，卡片统一 `rounded-xl` |
| 动效 | 入场 0.5s + `cubic-bezier(.16,1,.3,1)` + stagger 0.07s；滚动触发一次（`once: true`） |

**Tailwind v4 注意**：这一版没有 `tailwind.config.js`，全部 token 走 CSS 里的 `@theme`。网上大量 v3 教程（`tailwind.config.js` + `content` 数组）在这里不适用。

## 内容怎么改

- **换团队名**：`src/data/site.ts` → `site.name`（只存中文，不配英文副标）。
- **调整中英层级**：中文承担信息，英文只做首屏标语的视觉锚点与小号副标。要加新英文前先看 `src/data/site.ts` 顶部注释里的四条限制。
- **加一个作品**：`src/data/projects.ts` → `featuredProjects` 追加一条；把截图放到 `public/shots/`，`cover` 填相对路径。
- **改外贸通案例**：`src/data/trade.ts` 一处改完 —— 岗位数、在岗数、89 条条款、17 种语言、版本号与安装包链接都在里面。案例区五位员工的演示视频与 poster 在 `public/case/`（从产品站下载的 mp4 与 1600px webp 封面）。
  - 外贸通在作品区**没有用产品截图**，而是用 `TradeWallCover` 现场画了一张岗位墙封面：产品界面是高密度深色 UI，缩到卡片尺寸后文字全糊，岗位墙反而更好懂。
- **换首屏大标题**：`heroLineOne` / `heroLineTwo` / `heroLineTwoEmphasis`。
- **加联系方式**：`contacts` 数组追加一条（Contact 区块自动渲染）。

截图缺失或加载失败时，`ProjectCover` 会自动退回文字 monogram，不会出现裂图。

## 一键导出整页高清长图

双击项目根目录的 `export-team-site.cmd`（桌面快捷方式「导出团队名片高清图」）即可。
脚本会自动打开线上页面、等字体和图片加载、滚完整页触发入场动画，然后导出 **2880 px 宽**的整页 PNG（1440 CSS px @ 2x），保存到 `exports/` 并在资源管理器中定位到文件。

```bash
node scripts/export-png.mjs                              # 默认导出线上站点
node scripts/export-png.mjs --open                       # 导出后打开所在文件夹
node scripts/export-png.mjs <url> <out.png>              # 指定页面或输出路径
```

高清长图是本地产物，`exports/` 已加入 `.gitignore`，不会进部署包。

## 截图与自查

```bash
npm run dev                 # 另开一个终端
node scripts/shoot.mjs      # 抓 DeepTouch / 五张牌 / 动物排排站的线上界面 → public/shots
node scripts/qa.mjs         # 三视口截图 + 横向溢出检查 → .shots-tmp/
node scripts/og.mjs         # 生成 public/og.png
```

截图脚本用 Playwright 驱动**本机 Edge**（`channel: 'msedge'`），不需要额外下载 Chromium。
只截团队自己的站点与团队自己的产品（外贸通演示片与封面），不截第三方内容。

## 部署到 GitHub Pages

1. 把 `team-site/` 推成一个独立仓库（默认名 `team-site`，`main` 分支）。
2. 仓库 **Settings → Pages → Source** 选 **GitHub Actions**（不要选 gh-pages 分支）。
3. push 到 `main`，`.github/workflows/deploy.yml` 会自动构建并发布。

关键点：

- 项目页地址是 `https://<user>.github.io/<repo>/`，所以构建时必须带子路径。工作流里已经注入 `VITE_BASE=/${{ github.event.repository.name }}/`。
- **所有 `public/` 资源路径都必须经过 `lib/asset.ts` 的 `asset()`**，否则子路径下图片会 404 —— 这是 GH Pages 最常见的翻车点。
- 如果是用户页（`<user>.github.io`）或绑定了自定义域名：把 `VITE_BASE` 改成 `/`，并在 `public/CNAME` 写入域名。
- 本站是单页锚点导航，没有前端路由，所以不需要 `404.html`。
- 免费账户的 Pages 要求仓库公开。

## 内容取舍说明（重要）

初版需求文档里列了两个项目，核对后有事实问题，因此**没有**放进页面：

| 项目 | 情况 | 处理 |
|---|---|---|
| `IntelliSenseLocalizer` | 仓库是 `stratosblue/IntelliSenseLocalizer` 的 fork（GitHub API `fork: true`），不是团队原创 | 不展示。如要展示"参与维护/汉化生态"，需要事实依据 |
| `BaiNiLanCheck` | `github.com/xiangsxuan2/BaiNiLanCheck` 返回 404，用户 47 个公开仓库里也没有同名项目 | 不展示。仓库公开后补一条即可 |

小工具区已按要求下线，原先放在这里的 `ListMyStarts`、`WinLauncher` 不再展示。

所有项目描述均来自 README / 站点 metadata / 实际截图，没有根据项目名猜测功能。

## 外贸通（第三件作品 / 案例区）

2026-12 补入。原文档里「外贸方向探索项目」留的是占位卡，现在产品已上线（v1.3.0，官网 + Windows 安装包），
因此从「探索中」升级为**正式作品 + 独立案例区**，占位文案与 `Exploring` 区块一并删除。

事实来源：产品站 <https://xiangsxuan2.github.io/ForeignTradeWebsite/>（2026-12-15 逐条核对）。
写进页面的数字只有产品站上写明的那些：13 个岗位 / 5 位在岗 / 89 条条款 / 17 种语言 / 44 秒宣传片 / 34.17 MB。
产品版本变了，只改 `src/data/trade.ts`（版本号、包大小、安装包链接都在那一个文件里）。

## 版权与许可

- 代码：本站自用，未单独声明 License。
- 第三方依赖均为 MIT / OFL 等宽松许可（React、Vite、Tailwind、Motion、Lenis、Lucide、shadcn/ui、@fontsource 字体）。
- 页面里的产品截图属于团队自己的产品，截图日期见 `public/shots/` 文件时间。
- 若后续从 Magic UI / Motion Primitives 之外引入组件（如 ReactBits、Once UI 系模板，两者均为 `NOASSERTION` 许可），**必须逐字读 LICENSE 再复制**。
