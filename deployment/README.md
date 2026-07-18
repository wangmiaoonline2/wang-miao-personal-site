# 王淼个人网站服务器部署

## 当前生产环境

- 服务器：腾讯云轻量应用服务器
- 公网 IP：`81.70.187.75`
- 系统：Ubuntu 20.04 LTS
- 用户：`ubuntu`
- Node.js：20
- 源代码：`/home/ubuntu/wang-miao-personal-site`
- 发布目录：`/var/www/html`
- Nginx 站点配置：`/etc/nginx/sites-available/wangmiaoonline`
- SSL 目录：`/etc/nginx/ssl/wangmiaoonline.top`

## 手动更新网站

登录服务器后执行：

```bash
cd /home/ubuntu/wang-miao-personal-site
bash deployment/deploy.sh
```

脚本会依次拉取 `main`、安装锁定依赖、构建、备份现有网页、发布 `dist`、检查并重载 Nginx。

## Nginx 配置

- `nginx/wangmiaoonline.conf`：正式 HTTPS 配置。
- `nginx/wangmiaoonline-pre-ssl.conf`：证书部署前的 HTTP 测试配置。

证书和私钥不得提交到 GitHub。正式服务器上的私钥权限应保持为 `600`。

## 网站回滚

部署脚本会在 `/home/ubuntu` 生成 `www-html-日期时间.tar.gz`。如需回滚，先备份当前网页，再解压目标备份到 `/var/www`，然后执行：

```bash
sudo nginx -t
sudo systemctl reload nginx
```
