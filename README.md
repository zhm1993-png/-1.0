# 郑慧敏个人作品集网站

React + Vite 搭建的个人作品集网站，已配置 GitHub Pages 自动部署。

## 本地预览

```bash
npm install
npm run dev
```

## 发布到 GitHub Pages

1. 在 GitHub 新建一个仓库，例如 `portfolio-site`。
2. 将本地项目推送到该仓库的 `main` 分支。
3. 进入仓库 `Settings` -> `Pages`，将 `Build and deployment` 的 `Source` 设为 `GitHub Actions`。
4. 等待 `Actions` 中的 `Deploy to GitHub Pages` 工作流运行完成。

发布完成后，网站地址通常是：

```text
https://你的GitHub用户名.github.io/仓库名/
```
