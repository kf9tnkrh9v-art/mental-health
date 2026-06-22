# 部署说明

## 推荐部署架构

```text
GitHub 仓库
   ↓
Vercel 自动部署
   ↓
自定义域名
   ↓
Cloudflare DNS / CDN / 安全规则
   ↓
PostgreSQL 数据库
```

## 生产环境变量

```text
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=https://your-domain.com
NEXT_PUBLIC_SITE_URL=https://your-domain.com
CONTACT_EMAIL=
OWNER_EMAIL=
OWNER_EMAILS=

GITHUB_ID=
GITHUB_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
OPENAI_API_KEY=
```

## Vercel 一键部署流程

1. GitHub 新建仓库。
2. 推送项目代码。
3. Vercel 导入仓库。
4. 添加环境变量。
5. 连接 PostgreSQL。
6. 部署。
7. 在 Vercel 域名设置中绑定正式域名。
8. 在 Cloudflare 中把域名解析到 Vercel。
9. 到 Google Search Console 和 Bing Webmaster Tools 提交 `https://your-domain.com/sitemap.xml`。

## 数据库建议

适合本项目的 PostgreSQL 服务：

- Vercel Postgres
- Neon
- Supabase
- Railway
- Render PostgreSQL

上线前执行：

```bash
npm run db:push
```

## GitHub Actions 自动部署

已生成：

```text
.github/workflows/vercel-deploy.yml
```

GitHub Secrets：

```text
DATABASE_URL
NEXTAUTH_SECRET
NEXTAUTH_URL
NEXT_PUBLIC_SITE_URL
VERCEL_TOKEN
VERCEL_ORG_ID
VERCEL_PROJECT_ID
```

## Cloudflare 设置建议

Cloudflare 可以用于：

- DNS
- HTTPS
- CDN 缓存
- WAF
- Bot 防护
- 自定义 Page Rules

建议缓存规则：

- 静态资源长期缓存。
- HTML 页面交给 Vercel 处理。
- API 路由不缓存。

## 上线检查清单

- 已配置正式域名。
- `NEXT_PUBLIC_SITE_URL` 是正式域名。
- `NEXTAUTH_URL` 是正式域名。
- PostgreSQL 可连接。
- `/sitemap.xml` 可访问。
- `/robots.txt` 可访问。
- `/rss.xml` 可访问。
- 文章页 OpenGraph 正常。
- `OWNER_EMAIL` 已填写站长邮箱。
- `/admin` 未登录返回 401。
- 非站长账号访问 `/admin` 返回 403。
- 访客不能访问任何管理 API。
- 收入模块保持关闭，直到内容成熟后再开启。
