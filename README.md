# 飞越长安 · 西安 3D 无人机模拟飞行（Web 部署版）

纯静态 WebGL 2 网站，包含两个可交互试玩版本，共用西安城区底层模型以大幅缩减体积：

- **首页入口**（`index.html`）：版本选择与操控速查
- **穿越长安 · 2027 汉风长安篇**（`hanfeng/`）：20 个西安地标 FPV 穿越机模式（含昆明池、汉城湖、长安塔、西安北站六列高铁、元朔大桥、奥体跨年演唱会、足球中心、锦业路、钟楼跨年等）
- **飞越长安 · 大地图自由航拍**（`freeflight/`）：479 km² 西安城区自由航拍模式（14 机位、地图导航、拍照录像、手柄支持）

> 全站总大小约 **149.14 MB**（共用底图约 41.9 MB + 汉风篇专属资源约 103.3 MB），最大单文件为 `assets/hanfeng/expo.zip`（18.34 MB < 25 MB），可直接推送 GitHub，兼容 Cloudflare Pages、EdgeOne Pages、Vercel、GitHub Pages，无需 Git LFS。

---

## 一、本地预览测试

请使用任意静态 HTTP 服务器预览（不要直接双击 `index.html`，因为浏览器 `file://` 协议禁止 `fetch` 加载本地资源）：

```bash
npx serve .
# 或 Python
python -m http.server 8080
```

然后用 Chrome / Edge 访问 `http://localhost:8080`。

---

## 二、推送到 GitHub

在当前目录（`xian-flight-web/`）下执行：

```bash
git init
git branch -M main
git add .
git commit -m "feat: initial release of Xian 3D flight web simulator"
git remote add origin https://github.com/<你的用户名>/<你的仓库名>.git
git push -u origin main
```

---

## 三、关联托管平台自动部署（任选其一）

本目录已是最终静态产物，所有平台均按**纯静态网站**配置：**构建命令留空，输出目录填 `.`（根目录）**。

### 1. 腾讯云 EdgeOne Pages（国内访问最快，推荐）
1. 登录腾讯云 EdgeOne Pages 控制台，点击「新建项目」→ 关联你的 GitHub 仓库。
2. 构建配置：框架选 `None / Other`，**构建命令留空**，**输出目录填 `.`**。
3. 点击部署，完成后即可获得公网链接（已内置 `_headers` 配置 `/assets/*` 强缓存）。

### 2. Cloudflare Pages（免费、不限流量）
1. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择你的 GitHub 仓库，**Build command 留空**，**Build output directory 填 `.`**。
3. 点击 Save and Deploy（单文件均小于 25 MiB 限制，可直接上线，自动读取 `_headers`）。

### 3. Vercel
1. 登录 Vercel → **Add New Project** → 导入你的 GitHub 仓库。
2. Framework Preset 选 `Other`，Build Command 留空，Output Directory 留空（已内置 `vercel.json` 缓存配置）。
3. 点击 Deploy。

### 4. GitHub Pages（零额外账号）
1. 打开 GitHub 仓库 → **Settings** → **Pages**。
2. Source 选 **Deploy from a branch**，Branch 选 `main` 和 `/(root)`，点 Save。
3. 约 1–3 分钟后即可通过 `https://<你的用户名>.github.io/<你的仓库名>/` 访问（全站均采用相对路径，完美兼容子路径）。
