# qiaoyunshi.com 个人主页

简洁、温柔、耐看的暖白杂志极简风静态个人网站，零外部构建依赖。

## 目录结构

- `index.html`：主页（个人简介、关注方向、代表项目、最新动态）
- `projects.html`：项目与研究成果页
- `notes.html`：随笔与笔记页
- `links.html`：联系方式与外部主页链接
- `assets/site.css`：暖米白（`#FAF8F4`）+ 深炭灰（`#1F2421`）+ 鼠尾草绿（`#4F6F5B`）样式表
- `assets/site.js`：一键复制邮箱等轻量交互
- `assets/portrait.svg`：头像占位图（可直接替换为你的真实照片，如 `assets/avatar.jpg`）
- `assets/favicon.svg`：网页图标

## 如何修改为你的真实内容

1. **更换头像**：把照片放到 `assets/avatar.jpg`，然后在 `index.html` 中把 `assets/portrait.svg` 改成 `assets/avatar.jpg`。
2. **修改个人信息与邮箱**：全局把 `hello@qiaoyunshi.com` 换成你的真实邮箱，更新 `index.html` 中的身份、简介与标签。
3. **更新项目与链接**：编辑 `projects.html`、`notes.html` 与 `links.html` 中的条目。

## 本地预览

在当前目录下运行任意静态服务器即可预览：

```bash
python3 -m http.server 8080
```

然后浏览器访问 `http://localhost:8080/`。

## 绑定域名 `qiaoyunshi.com` 上线

1. 注册域名 `qiaoyunshi.com`（如 Cloudflare Registrar、Namecheap、阿里云或腾讯云）。
2. 将本项目推送到 GitHub 仓库，免费托管到 **Cloudflare Pages**、**Vercel** 或 **GitHub Pages**（无需 build 命令，根目录直接部署）。
3. 在托管平台绑定自定义域名 `qiaoyunshi.com`，按提示配置 DNS 记录即可自动开启 HTTPS。
