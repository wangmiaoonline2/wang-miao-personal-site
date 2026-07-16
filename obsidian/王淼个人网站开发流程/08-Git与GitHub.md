# 08｜Git 与 GitHub

## 当前仓库

<https://github.com/wangmiaoonline2/wang-miao-personal-site>

主分支：`main`。

## 基本流程

```bash
git status -sb
git diff
git add 指定文件
git commit -m "简洁描述本次修改"
git push origin main
```

## 提交前原则

- 先运行 `npm run build`
- 阅读 `git diff`，确认没有无关修改
- 只添加本次需要的文件
- 不提交 `.env`、SecretKey、SSH 私钥和临时截图
- 一次提交只表达一个清楚的修改主题

## 推荐提交信息

```text
Update About story and practice sections
Add new article and cover image
Refine mobile navigation
Configure deployment documentation
Fix SPA route fallback
```

## 切换 GitHub 账号

电脑可能仍缓存旧账号，即使浏览器已经登录新账号。出现下面错误：

```text
Permission to owner/repository.git denied to old-account
```

说明 Git Credential Manager 仍使用旧凭据。

Windows 可检查：

```bash
git credential-manager github list
```

移除旧账号并登录新账号：

```bash
git credential-manager github logout 旧账号
git credential-manager github login --username 新账号 --browser --force
```

## 网络连接被重置

如果浏览器能打开 GitHub，但 Git 总是 `Connection was reset`，检查系统代理，并只在本仓库设置：

```bash
git config --local http.version HTTP/1.1
git config --local http.proxy http://127.0.0.1:你的代理端口
git config --local https.proxy http://127.0.0.1:你的代理端口
```

不要盲目复制代理端口，必须以自己电脑实际设置为准。

## AI 提示词：生成提交说明

```text
请根据下面的 git diff，生成一个简洁的英文 Git 提交信息。

要求：
- 使用祈使语气
- 50—72 个字符以内
- 描述真正的用户可见变化
- 不写 update files、misc changes 等模糊词
- 只输出一行

git diff：
[粘贴差异摘要]
```
