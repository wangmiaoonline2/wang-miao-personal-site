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

## GitHub Actions 自动部署

工作流：`.github/workflows/deploy.yml`

安全设计：

- GitHub 只保存独立的 `DEPLOY_SSH_KEY` Secret。
- 对应服务器公钥被限制为只能执行 `deployment/deploy.sh`。
- SSH 主机公钥固定在 `deployment/known_hosts`，不在运行时盲目信任。
- `AUTO_DEPLOY_ENABLED` 未设置为 `true` 时，普通 push 不会部署。
- 可先通过 `workflow_dispatch` 手动测试，然后再开启自动部署。

启用步骤：

1. 在 GitHub 仓库的 Actions secrets 中添加 `DEPLOY_SSH_KEY`。
2. 在 Actions 页面手动运行一次 `Deploy to Tencent Cloud`。
3. 测试成功后，在 Actions variables 中添加 `AUTO_DEPLOY_ENABLED=true`。
