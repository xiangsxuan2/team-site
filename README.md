# 丞象组合 · 黑客松团队简历

一页展示两位成员、四款作品、赛前准备、26 小时比赛计划和联系方式。外贸通与 DeepTouch 的核心案例都可以在主页面直接阅读。所有视频由读者主动播放。

技术栈为 React 19、TypeScript、Vite、Tailwind CSS v4、Motion 与 Lenis。静态文件由 GitHub Pages 托管。

## 本地开发

使用 Node.js 22.12 或更高版本。项目在 Windows 上使用本机 Edge 运行 Playwright 脚本。

```powershell
npm ci
npm run dev
```

按终端提示的地址打开开发页。修改内容后运行 `npm run lint` 与 `npm run build`。

## 内容与维护

| 位置 | 用途 |
|---|---|
| `src/data/site.ts` | 首屏、成员履历、比赛分工、导航和联系地址。券商覆盖数字仅用于大象的个人经历 |
| `src/data/trade.ts` | 外贸通官网、安装包版本、在岗员工、交付物、演示时长、授权限制和协作设想 |
| `src/data/projects.ts` | DeepTouch、联合审查说明性示例、两款游戏和作品列表。问卷数量为 2026 年 12 月 20 日的配置数 |
| `src/data/hackathon.ts` | 赛前时间线、北京时间开赛时刻、比赛时长与五个累计节点。赛后改成经核实的参赛记录 |
| `src/sections/` | 首屏、团队、作品、黑客松与联系。作品内的两个重点案例由 CaseStudy 和 DeepTouch 组件负责 |
| `src/components/LinkedRings.tsx` | 首屏双环的静态 SVG 投影 |
| `src/index.css` | 暖白、近黑和朱红的配色，三种自托管字体、响应式布局和减少动效规则 |
| `index.html`、`scripts/og.mjs` | 页面标题、描述、公开预览图绝对地址与分享图生成逻辑 |

- 主导航按照 `#team`、`#works`、`#hackathon`、`#contact` 排列。旧分享链接 `#about`、`#case`、`#approach` 分别定位到首屏、外贸通、黑客松。
- 外贸通默认选中客服。每位员工的 `media` 对应 `public/case/` 下同名的 WebP 与 MP4。更换演示时同步更新时长、封面说明和交付物。客服演示使用示例数据。多岗位协作仍为开发中的设想。
- DeepTouch 用一组可公开的假设文案解释联合审查。不得将后台地址、内部配置、个人信息、真实答题数据或未公开的截图放进站点。
- `public/shots/` 存放可公开的产品界面。可用 `node scripts/shoot.mjs deeptouch` 单独重拍一个作品，另两项参数为 `card-preview` 和 `miao`。重拍后需检查内容。组件统一通过 `asset()` 引用本地资源。

## 验证与导出

在 PowerShell 中构建并预览 GitHub Pages 子路径。

```powershell
$env:VITE_BASE = '/team-site/'
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

另开终端执行以下检查。使用其他端口时修改 `$url`。

```powershell
$url = 'http://127.0.0.1:4173/team-site/'
node scripts/qa.mjs $url
node scripts/a11y.mjs $url
node scripts/interactions.mjs $url
node scripts/export-png.mjs $url 'exports/丞象组合-黑客松团队简历.png'
```

- `qa.mjs` 检查三种视口的章节、横向溢出与页面高度，并将截图保存到 `.shots-tmp/`。
- `a11y.mjs` 检查标题层级、替代文本和控件名称。`interactions.mjs` 检查键盘、移动菜单、锚点、五段视频及错误回退。
- 导出脚本输出宽 2880 像素的 PNG。双击 `export-team-site.cmd` 或省略 URL 时，默认截取**线上版本**。要导出未发布改动，须传入本地预览地址。长图和 QA 截图均不进部署包。

首屏改动后，在预览服务运行时重新生成 1200 × 630 分享图并重新构建。

```powershell
$env:OG_URL = $url
node scripts/og.mjs
$env:VITE_BASE = '/team-site/'
npm run build
```

## 部署

推送到 main 或 master 会触发 `.github/workflows/deploy.yml`，工作流按仓库名设置 `VITE_BASE` 并发布整个 `dist/`。在仓库 Pages 中选择 GitHub Actions。如更换仓库或域名，需同步修改构建路径、`index.html` 的预览图 URL 和 `scripts/export-png.mjs` 的默认地址。

## 版权与许可

- 代码：本站自用，未单独声明 License。
- 第三方依赖均为 MIT / OFL 等宽松许可（React、Vite、Tailwind、Motion、Lenis、Lucide、shadcn/ui、@fontsource 字体）。
- 页面里的产品截图属于团队自己的产品，截图日期见 `public/shots/` 文件时间。
- 若后续从 Magic UI / Motion Primitives 之外引入组件（如 ReactBits、Once UI 系模板，两者均为 `NOASSERTION` 许可），**必须逐字读 LICENSE 再复制**。
