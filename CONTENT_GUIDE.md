# 内容维护指南

## 推荐方式：后台维护

当前版本是个人网站权限模型：

- `ROLE_OWNER`：站长，拥有全部管理权限。
- `ROLE_VISITOR`：访客，只能浏览、搜索、查看文章。

访客不能评论、注册、上传、提交数据或访问后台。

文章维护入口：

```text
/admin/articles
```

只有站长邮箱登录后可以访问。站长邮箱在环境变量中配置：

```text
OWNER_EMAIL="你的邮箱"
```

后台支持：

- 新建文章
- 编辑文章
- 删除文章
- 发布文章
- 保存草稿
- 设置分类
- 设置标签
- Markdown 正文

文章会写入 PostgreSQL 的 `Article` 表。所有写入操作都经过服务端 `ROLE_OWNER` 校验、输入校验和 Prisma 参数化查询。

## 可用分类

```text
general              普通心理学
developmental        发展心理学
social               社会心理学
personality          人格心理学
abnormal             异常心理学
mental-health        心理健康
experiments          经典实验
reading              阅读笔记
ppt                  课程PPT
teaching             教学资源
```

## 本地 Markdown 兼容

项目仍兼容 `content/articles` 中的 Markdown 文件，但线上长期维护推荐使用 `/admin/articles`。

Markdown 文件不再使用虚构阅读量、虚构发布时间、featured 或 popular 字段。文章时间来自文件真实创建时间，阅读量默认为 0。

## 内容边界

写心理健康、异常心理学和心理障碍相关内容时，建议保留清晰边界：

- 不给读者下诊断。
- 不暗示读者可以自我诊断。
- 不承诺治疗效果。
- 不替代医生、临床心理师或其他合格专业人士。
- 遇到危机场景，应建议联系当地紧急服务或专业机构。
