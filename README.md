# Hina Portfolio

一个不依赖构建工具的静态作品集网站，适合直接部署到 GitHub Pages，也可以作为 Upwork、LinkedIn 等平台的公开作品集链接。

## 项目结构

```text
.
├── index.html                         # 网站入口
├── css/styles.css                     # 全部页面样式
├── js/main.js                         # 导航、筛选、图片灯箱与滚动动画
├── assets/images/                     # 本地作品图（SVG，可替换为真实截图）
├── downloads/hina-portfolio-profile.html # 浏览器下载/打印用简介
├── downloads/hina-portfolio-site.zip    # 浏览器下载用项目压缩包
├── .github/workflows/pages.yml        # GitHub Pages 自动部署
└── .nojekyll
```

## 本地预览

在仓库根目录执行：

```bash
python3 -m http.server 4173
```

然后在浏览器打开 <http://localhost:4173>。项目没有 npm 依赖，也不需要构建步骤。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个仓库，并将本目录内容推送到 `main` 分支。
2. 打开仓库的 **Settings → Pages**，将构建来源设置为 **GitHub Actions**。
3. 推送后，`.github/workflows/pages.yml` 会自动发布静态文件；部署完成后，GitHub 会显示站点地址。

也可以不使用 Actions，直接在 Pages 中选择 `main` 分支和 `/ (root)` 作为来源。

## 图片与下载

- 当前图片是本地原创 SVG 示意图，保证 GitHub Pages 无外部图片依赖；将真实截图替换到 `assets/images/` 并保持文件名即可。
- 首页的“下载简介”按钮使用浏览器原生 `download` 能力下载 `downloads/hina-portfolio-profile.html`。下载后可在浏览器打开并打印为 PDF，再上传到需要 PDF 的平台。
- 首页的“下载 ZIP”按钮直接下载 `downloads/hina-portfolio-site.zip`，适合在 Dia 浏览器中保存完整网站项目。
- 仓库发布到 GitHub 后，也可以通过 GitHub 的 **Code → Download ZIP** 下载整个网站项目。
- 不要把客户私密截图、Upwork 私信、LinkedIn 私人内容或带登录态的页面直接放进公开仓库；公开素材请先确认授权并脱敏。

## 更新联系方式

联系方式目前来自原始 HTML。上线前请检查 `index.html` 和 `downloads/hina-portfolio-profile.html` 中的邮箱、电话、GitHub 与个人介绍是否希望公开。
