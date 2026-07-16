# 11｜Nginx 备用部署与 SPA 路由

## 什么时候使用 CVM + Nginx

只有在你明确需要自己管理服务器、后台程序或特殊网络配置时，才选择云服务器。当前纯静态网站优先使用 EdgeOne Makers。

## 基本部署结构

```text
GitHub Actions 或人工构建
→ 生成 dist
→ 上传到 Ubuntu 服务器
→ Nginx 托管 dist
→ 域名解析到服务器 IP
→ 配置 HTTPS
```

## React 路由为什么出现 404

访问 `/about` 时，Nginx 默认会寻找服务器上的 `/about` 文件或目录。但 React 页面只存在于浏览器路由中，服务器上没有这个真实目录，所以返回：

```text
404 Not Found
nginx/1.18.0 (Ubuntu)
```

这不是 React 代码丢失，而是缺少 SPA 回退规则。

## Nginx 配置

站点配置中的核心内容：

```nginx
server {
    listen 80;
    server_name example.com www.example.com;

    root /var/www/wang-miao-site;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /assets/ {
        try_files $uri =404;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

检查和重载：

```bash
sudo nginx -t
sudo systemctl reload nginx
```

必须先执行 `nginx -t`。配置检查失败时不要重载。

## 上传构建文件

要上传的是 `dist` 里面的内容，不是把整个 `dist` 再套一层错误目录。

服务器目录最终应看到：

```text
/var/www/wang-miao-site/index.html
/var/www/wang-miao-site/assets/
/var/www/wang-miao-site/images/
```

## IP 地址栏“不安全”

使用 `http://服务器IP` 时浏览器显示“不安全”是正常的。正式上线要绑定域名并配置 HTTPS。SSL 证书通常签发给域名，而不是普通公网 IP。

## AI 提示词：Nginx 404 排查

```text
你是一名 Ubuntu + Nginx 运维工程师。

现象：React + Vite 首页可以打开，但直接访问或刷新 /about、/contact 返回 Nginx 404。
构建目录：dist
部署目录：[填写]
Nginx 配置：[粘贴完整 server 块]

请：
1. 判断是否缺少 SPA fallback
2. 检查 root 和 index 是否指向正确位置
3. 给出最小修改后的完整 server 块
4. 提供 nginx -t、reload 和 curl 验证命令
5. 不修改其他站点配置
6. 不使用危险删除命令
```
