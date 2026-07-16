# 12｜日常更新 SOP

## 更新文章

1. 准备标题、摘要、日期、公众号链接和封面。
2. 封面放入 `public/images`。
3. 修改 `data/articles.json`。
4. 本地检查 `/` 和 `/articles`。
5. 点击文章卡片验证外链。
6. 运行构建。
7. 提交并推送。
8. 检查腾讯云新部署。

## 更新视频

1. 从抖音分享文本中保存短链接。
2. 截取或准备清晰封面。
3. 图片放入 `public/images`。
4. 修改 `data/videos.json`。
5. 检查首页视频区和 `/videos`。

## 更新个人介绍

优先修改：

```text
data/about.json
data/contact.json
```

只有结构和设计需要变化时才修改 `src/App.jsx` 或 `src/styles.css`。

## 每次发布前

```bash
npm run build
git status -sb
git diff
```

确认后：

```bash
git add 指定文件
git commit -m "描述本次修改"
git push origin main
```

## 发布后五分钟检查

- Makers 构建成功
- 首页显示新内容
- About 和联系页刷新正常
- 新文章/视频外链正常
- 手机端没有布局异常
- 浏览器控制台没有资源 404

## 每月维护

- 检查公众号与抖音短链接是否失效
- 压缩过大的图片
- 更新 About 中已经变化的经历
- 检查待补充联系方式
- 查看依赖安全更新，但不要盲目升级所有依赖
- 下载或克隆 GitHub 仓库作为额外备份

## AI 提示词：一次内容更新任务

```text
请帮我更新现有 React + Vite 个人网站内容。

更新类型：[文章 / 视频 / About / 联系方式]
新资料：[粘贴资料]

执行要求：
1. 先找出对应 JSON 文件
2. 保持现有数据字段和排序方式
3. 图片路径必须使用 /images/...
4. 外部链接保持原样
5. 不改变整站设计
6. 不删除旧内容
7. 完成后检查 JSON 合法性并运行 npm run build
8. 汇报修改文件和验证结果
```
