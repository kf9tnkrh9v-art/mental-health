# Psychology Journey（从零学心理学）

Psychology Journey 是一个可上线运行的个人心理学学习与科普网站，定位为“科学心理学学习平台”。

本站记录从零开始系统学习心理学的过程，内容覆盖普通心理学、发展心理学、社会心理学、人格心理学、异常心理学、心理健康、经典实验、阅读笔记、课程 PPT 与教师备课资源。

重要边界：本站不提供心理诊断，不提供医疗建议，不提供心理治疗，也不宣称心理咨询资质。

## 技术栈

- Next.js App Router
- TypeScript
- Tailwind CSS
- Shadcn UI 风格组件
- PostgreSQL
- Prisma
- NextAuth
- Markdown 内容系统
- RSS、Sitemap、robots、OpenGraph、Schema.org

## 项目目录结构

```text
.
├─ content/
│  └─ articles/                 Markdown 文章
├─ prisma/
│  └─ schema.prisma             PostgreSQL 数据库模型
├─ public/
│  ├─ logo.svg
│  ├─ og/default.svg
│  ├─ _headers                  Cloudflare headers
│  └─ _redirects                Cloudflare redirects
├─ src/
│  ├─ app/                      Next.js 页面与接口
│  │  ├─ api/                   认证接口与站长管理 API
│  │  ├─ articles/[slug]/       文章详情页
│  │  ├─ archive/               文章归档
│  │  ├─ search/                全站搜索
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  └─ rss.xml/route.ts
│  ├─ components/               UI 组件
│  ├─ lib/                      内容、SEO、认证、数据库配置
│  └─ types/                    NextAuth 类型扩展
├─ .env.example
├─ next.config.mjs
├─ tailwind.config.ts
├─ vercel.json
└─ package.json
```

## 本地运行方法

1. 安装依赖：

```bash
npm install
```

2. 复制环境变量：

```bash
cp .env.example .env
```

3. 配置 PostgreSQL 连接：

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/psychology_journey?schema=public"
NEXTAUTH_SECRET="replace-with-a-random-secret"
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

4. 初始化数据库：

```bash
npm run db:push
```

5. 启动开发环境：

```bash
npm run dev
```

如果 Windows 上出现 `Access is denied.` 或打不开本地站点，可以直接双击项目根目录的：

```text
start-dev.bat
```

浏览器打开：

```text
http://localhost:3000
```

## 更新文章

推荐在站长后台维护：

```text
/admin/articles
```

只有 `ROLE_OWNER` 可以访问后台。请先在 `.env` 中填写站长邮箱：

```text
OWNER_EMAIL="你的邮箱"
```

可用分类：

- `general`
- `developmental`
- `social`
- `personality`
- `abnormal`
- `mental-health`
- `experiments`
- `reading`
- `ppt`
- `teaching`

## 已实现功能

- 首页
- 关于我
- 从零学心理学
- 普通心理学
- 发展心理学
- 社会心理学
- 人格心理学
- 异常心理学
- 经典实验
- 心理健康
- 课程 PPT
- 教学资源
- 阅读笔记
- 文章归档
- 资源导航
- 联系我们
- 后台文章管理系统
- Markdown 内容渲染
- 分类、标签、搜索
- 相关文章推荐
- ROLE_OWNER / ROLE_VISITOR 权限模型
- 访客只读，不允许评论、注册、上传或提交数据
- NextAuth 登录系统
- Prisma PostgreSQL 数据库
- 深色模式
- 小结考试与本地解锁
- 响应式设计
- SEO、RSS、Sitemap、robots、OpenGraph、Schema.org
- 会员、付费专栏、课程、PPT 下载、教学资源下载、打赏、广告位预留开关
- AI 心理学学习助手预留

## GitHub 推送方法

```bash
git init
git add .
git commit -m "Initial Psychology Journey website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/psychology-journey.git
git push -u origin main
```

## Vercel 部署方法

1. 把项目推送到 GitHub。
2. 在 Vercel 新建项目，选择该 GitHub 仓库。
3. Framework Preset 选择 Next.js。
4. 添加环境变量：

```text
DATABASE_URL
NEXTAUTH_SECRET
NEXTAUTH_URL
NEXT_PUBLIC_SITE_URL
CONTACT_EMAIL
GITHUB_ID
GITHUB_SECRET
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
OWNER_EMAIL
OWNER_EMAILS
```

5. 配置 PostgreSQL。推荐使用 Vercel Postgres、Neon、Supabase 或 Railway。
6. 首次部署后运行数据库同步：

```bash
npx prisma db push
```

7. 部署到 Vercel 后，把 `NEXT_PUBLIC_SITE_URL` 和 `NEXTAUTH_URL` 设为 Vercel 的正式访问地址；绑定自定义域名后，再改为自定义域名并重新部署。

## Cloudflare 支持

推荐方式：用 Vercel 承载 Next.js SSR，用 Cloudflare 管理域名、DNS、缓存和安全规则。

项目已包含：

- `public/_headers`
- `public/_redirects`

如果使用 Cloudflare Pages，需要额外接入适配器并确认 Prisma 与 PostgreSQL 连接方式符合 Cloudflare 运行环境。对本项目第一版，Vercel 是更稳妥的上线方式。

## 自动部署

项目包含 GitHub Actions 工作流：

```text
.github/workflows/vercel-deploy.yml
```

需要在 GitHub Secrets 中配置：

```text
DATABASE_URL
NEXTAUTH_SECRET
NEXTAUTH_URL
NEXT_PUBLIC_SITE_URL
VERCEL_TOKEN
VERCEL_ORG_ID
VERCEL_PROJECT_ID
```

推送到 `main` 后即可自动构建并部署到 Vercel。

## 权限模型

`ROLE_OWNER` 拥有后台、文章、资源、配置和统计权限。

`ROLE_VISITOR` 只能浏览、搜索和查看文章，不能评论、注册、上传、提交数据或访问后台。

后台路径：

```text
/admin
```

未登录访问后台返回 401，非站长访问后台返回 403。所有管理 API 都在服务端校验 `ROLE_OWNER`。

## 收入模块

收入模块默认关闭，配置位于：

```text
src/lib/monetization.ts
```

可逐步开启：

- 会员专区
- 付费专栏
- 课程销售
- PPT 模板下载
- 教学资源下载
- 打赏功能
- 广告位预留

## SEO 地址

上线后会自动生成：

```text
/sitemap.xml
/robots.txt
/rss.xml
/manifest.webmanifest
```

建议上线后提交到：

- Google Search Console
- Bing Webmaster Tools
