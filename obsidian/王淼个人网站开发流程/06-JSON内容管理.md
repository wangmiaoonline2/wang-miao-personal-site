# 06｜JSON 内容管理

## 为什么使用 JSON

- 内容和页面样式分离
- 不懂 React 也能修改标题、链接和联系方式
- Git 可以记录每次内容变化
- 迁移部署平台时内容不会丢失

## 四个核心文件

### `data/about.json`

管理个人介绍、故事、关注方向、建站原因、实践步骤和引用语。

### `data/articles.json`

每篇文章建议包含：

```json
{
  "slug": "article-01",
  "title": "文章标题",
  "category": "内容观察",
  "date": "2026.07.16",
  "excerpt": "文章摘要",
  "cover": "/images/article-01.png",
  "externalUrl": "https://mp.weixin.qq.com/s/xxxx"
}
```

### `data/videos.json`

```json
{
  "title": "视频标题",
  "date": "2026.07.16",
  "description": "视频说明",
  "cover": "/images/video-01.png",
  "externalUrl": "https://v.douyin.com/xxxx/"
}
```

### `data/contact.json`

管理联系页介绍、联系方式和添加微信时的说明。缺少内容时写“待补充”，不要写空字符串。

## 新增文章 SOP

1. 把封面复制到 `public/images`。
2. 使用小写英文和数字命名图片。
3. 在 `articles.json` 新增对象。
4. 确保 JSON 逗号和引号正确。
5. 本地打开 `/articles`。
6. 点击卡片验证公众号链接。
7. 运行 `npm run build`。

## 新增视频 SOP

1. 保存视频封面到 `public/images`。
2. 只从抖音分享文本中提取真正的 `https://v.douyin.com/.../` 链接。
3. 在 `videos.json` 新增对象。
4. 本地检查图片裁切、标题长度和跳转。

## AI 提示词：把分享内容转成 JSON

```text
请把下面的公众号文章/抖音分享信息整理成可直接加入网站的 JSON 对象。

规则：
1. 不改写原始链接
2. 日期统一为 YYYY.MM.DD
3. slug 使用小写英文、数字和短横线
4. excerpt/description 保持客观，不添加数据和结果承诺
5. cover 使用 /images/[文件名]
6. 只输出合法 JSON，不添加解释和 Markdown 代码围栏

字段：
title, category, date, excerpt, cover, externalUrl

原始资料：
[粘贴分享文本]
```

## JSON 检查

```bash
npm run build
```

只要 JSON 有缺少逗号、错误引号或格式问题，构建通常会立即报错。不要跳过构建。
