# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.
用户可直接访问[crewai-zh](https://javaleb.github.io/crewai-zh/)

## Installation

```bash
npm install
```

**Note**: feel free to use the package manager of your choice.

## Local Development

```bash
npm run start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true npm run deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> npm run deploy
```

If you are using GitHub Pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.

# GitHub Pages发布
下面演示如何将文档发布到GitHub Pages。
## 安装node、npm和git
打开命令行cmd

```bash
node -v
npm -v
git --version
```

## 创建本地项目
进入需要创建项目的目录，例如：D:\Git-Project，执行如下命令，创建一个文档网站项目：
```bash
npx create-docusaurus@latest langchain-zh classic
```

命令含义：
| 命令 | 含义 |
| ---- | ---- |
| `npx` | 临时执行 npm 包，不需要全局安装 create-docusaurus |
| `create-docusaurus` | Docusaurus 的项目创建工具 |
| `@latest` | 使用最新版本的创建工具 |
| `langchain-zh` | 项目名称，也是生成的目录名 |
| `classic` | 使用经典模板 |

如图：
![Create Project](/img/readme/create-project.png)


进入项目所在目录，并启动项目：
```bash
cd langchain-zh
npm start
```

浏览器访问项目页面：http://localhost:3000/。

## 提交到GitHub
将本地项目提交到GitHub。如图：
![GitHub Push](/img/readme/github-push.png)

## 部署GitHub Pages
本节使用GitHub Actions工作流配置文件将文档项目自动化部署到GitHub Pages上。

### 设置GitHub Actions
依次点击Settings-->Pages，Build and deployment选自GitHub Actions，如图：
![GitHub Actions](/img/readme/github-actions.png)

### 修改GitHub配置
![Doc Modify Config](/img/readme/doc-modify-config.png)

### GitHub Actions配置
在项目根目录下创建.github\workflows目录，并在该目录下创建工作流部署文件deploy.yml：
```
.github\workflows\deploy.yml
```
内容如下：
```yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: build

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```
使用Git将项目新增的配置文件push到GitHub上，GitHub会自动部署，直到变成绿色，如图：
![GitHub Deployment](/img/readme/github-deployment.png)