# 王淼个人网站

使用 Next.js 与 Tailwind CSS 构建的个人品牌静态网站。项目不依赖数据库、登录、支付或特定云平台。

## 本地运行

```bash
npm install
npm run dev
```

## 内容管理

网站内容使用独立 JSON 文件管理：

- `data/articles.json`：微信公众号文章
- `data/videos.json`：抖音视频
- `data/cases.json`：实战案例，当前为空
- `data/contact.json`：联系方式
- `data/about.json`：关于我

所有图片统一放在 `public/images/`，JSON 中使用 `/images/文件名` 引用。

## 部署原则

代码可以托管在 GitHub，并部署到 Vercel、Cloudflare、Netlify、自有服务器或其他支持 Next.js 的平台。重要内容保存在仓库中，不依赖某个平台的后台数据。
