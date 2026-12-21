# BG8LRR Portfolio

中英文静态作品集，直接发布到 GitHub Pages。在仓库根目录运行 `python3 -m http.server 4173 --bind 127.0.0.1`，打开 <http://127.0.0.1:4173> 预览。推送到 main 分支会触发已有部署工作流。

## 外观与语言

右上角可选择跟随系统、浅色或深色。语言默认按浏览器偏好顺序匹配中文或英文，未匹配时使用英文。手动选择保存在当前浏览器，选回自动模式即可恢复跟随。`js/preferences.js` 在加载样式前应用外观偏好。

## 更新作品

- `js/projects.js` 保存中英文作品。每项的 `name` 是项目名称，可用 `zhName` 指定中文名。`zh` 和 `en` 数组依次填写摘要、详情、每张图的图注。
- `tags` 保存类别与项目来源。类别可多选，包括 `app`、`embedded`、`desktop`、`game` 和 `design`。来源可选 `calvin` 或 `upwork`。
- `stack` 中的每一项自动成为技术标签。页面默认不筛选，可同时选一个类别和一个技术标签。常用标签按当前类别的出现次数排序，展开“更多”可搜索。再次点选标签取消技术筛选。
- `images` 使用 `assets/images` 目录中的文件名，WebP 可以省略扩展名。第一张图用于封面，部分项目并排展示多张。图片为空的项目显示在列表下方，仍可筛选和打开详情。
- `index.html` 管理个人资料与联系方式，`js/main.js` 处理语言、筛选和详情，`css/styles.css` 管理布局、玻璃材质与低速渐变动画。开启系统减少动态效果后，渐变静止。

## 素材与项目归属

- Calvin 系列按设备归类。Tree Tilt 首图是根据工程资料绘制的系统示意图，第二张为 Android 辅助工具的测试画面。A500 使用热图与主板渲染。B200 的 NEX Sensor Tool 在设备详情介绍。
- 主板图来自对应 KiCad 工程。结构图来自 FreeCAD 工程预览与打印切片预览。渲染和试装图不代表已量产。
- 应用和游戏采用工程内已有预览、商店截图、测试视图、本地运行截图或原始应用图标。涉及示例数据的截图在详情中标注。Pollution Map、AgriTech ERP、Surveillance System 使用原有 Upwork 公开素材。
- Feedback Tablet 使用 Flutter 应用的评分和问题上报页。FrameSmith 展示抽帧工作台，Verilog Playground 展示由应用解析并仿真的半加器。

## 组件库

Shoelace 2.20.1 按需打包并随站点托管。正常开发和部署无需安装 npm 依赖。更新组件时，将 `assets/vendor/entry.js` 复制到临时目录，执行以下命令，并将产出的 shoelace.js 和 light.css 复制回 assets/vendor，核对 LICENSE.md。

```sh
npm install @shoelace-style/shoelace@2.20.1 esbuild@0.28.2
npx esbuild entry.js --bundle --minify --legal-comments=inline --outfile=shoelace.js
cp node_modules/@shoelace-style/shoelace/dist/themes/light.css .
```
