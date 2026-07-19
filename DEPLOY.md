# PathPilot AI 部署指南

## 部署到 Vercel

1. 在 [Vercel](https://vercel.com) 创建账号
2. 安装 Vercel CLI：
   ```bash
   npm i -g vercel
   ```
3. 登录 Vercel：
   ```bash
   vercel login
   ```
4. 在项目目录运行：
   ```bash
   vercel
   ```
5. 按照提示完成部署

## 部署到 Netlify

1. 在 [Netlify](https://netlify.com) 创建账号
2. 安装 Netlify CLI：
   ```bash
   npm i -g netlify-cli
   ```
3. 登录 Netlify：
   ```bash
   netlify login
   ```
4. 构建项目：
   ```bash
   npm run build
   ```
5. 部署：
   ```bash
   netlify deploy --prod --dir=dist
   ```

## 部署到 GitHub Pages

1. 在 GitHub 创建仓库
2. 推送代码到仓库
3. 在仓库设置中启用 GitHub Pages
4. 选择 `gh-pages` 分支或 `docs` 文件夹
5. 配置 GitHub Actions 自动部署

### GitHub Actions 配置示例

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 部署到自定义服务器

### 使用 Nginx

1. 构建项目：
   ```bash
   npm run build
   ```

2. 将 `dist` 文件夹复制到服务器

3. 配置 Nginx：
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /path/to/dist;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       location /assets {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }
   ```

4. 重启 Nginx：
   ```bash
   sudo systemctl restart nginx
   ```

### 使用 PM2

1. 安装 PM2：
   ```bash
   npm install -g pm2
   ```

2. 创建 `ecosystem.config.js`：
   ```javascript
   module.exports = {
     apps: [{
       name: 'pathpilot-ai',
       script: 'npm',
       args: 'run preview',
       env: {
         NODE_ENV: 'production',
       },
     }],
   };
   ```

3. 启动应用：
   ```bash
   pm2 start ecosystem.config.js
   ```

## 环境变量配置

创建 `.env` 文件：

```env
# API 配置
VITE_API_URL=https://api.example.com

# 其他配置
VITE_APP_TITLE=PathPilot AI
```

## 性能优化建议

1. **启用 Gzip 压缩**
2. **配置 CDN**
3. **启用缓存**
4. **使用图片优化**
5. **代码分割**

## 监控和日志

1. 使用 Google Analytics 跟踪用户行为
2. 使用 Sentry 监控错误
3. 配置日志记录

## 安全建议

1. 使用 HTTPS
2. 配置 CSP 头
3. 定期更新依赖
4. 使用环境变量存储敏感信息

## 备份策略

1. 定期备份数据库
2. 备份用户上传的文件
3. 备份配置文件
4. 测试备份恢复流程

---

如有问题，请参考各平台的官方文档或提交 Issue。