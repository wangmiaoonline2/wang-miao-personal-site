# 王淼个人网站开发流程｜Obsidian 知识包

这套知识包用于记录“王淼个人网站”从想法、设计、开发、GitHub 管理到腾讯云部署的完整过程。

## 导入 Obsidian

1. 找到你的 Obsidian 仓库目录（Vault）。
2. 将整个 `王淼个人网站开发流程` 文件夹复制到仓库根目录。
3. 在 Obsidian 中打开 `王淼个人网站开发流程.canvas`。
4. 如果 Canvas 中的笔记节点无法打开，请确认文件夹名称仍为 `王淼个人网站开发流程`。

## 使用顺序

从 Canvas 中央的“王淼个人网站开发全流程”开始，按箭头依次查看：

1. 定位与内容
2. 视觉与素材
3. 技术开发
4. 测试与版本管理
5. 自动部署与域名
6. 日常运营与故障排查

## 当前项目基线

- 定位：个人 IP 官网 + AI 实践博客
- 技术：React + Vite + React Router
- 内容：JSON 配置文件 + `public/images`
- 代码仓库：<https://github.com/wangmiaoonline2/wang-miao-personal-site>
- 主分支：`main`
- 本地预览：`http://localhost:3000`
- 构建命令：`npm run build`
- 构建目录：`dist`
- 推荐部署：腾讯云 EdgeOne Makers 连接 GitHub 自动部署

> 原则：代码、内容、图片和部署配置都要可迁移，不把重要内容只留在某个云平台后台。
