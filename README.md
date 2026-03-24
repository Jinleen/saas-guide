# 🚀 Best SaaS Tools - 联盟营销内容站

一个全自动的软件推荐联盟营销网站，通过 SEO 流量赚取被动收入。

## 📁 项目结构

```
saas-guide/
├── content/articles/     # Markdown 文章
├── src/
│   ├── app/             # Next.js 页面
│   ├── lib/             # 工具函数
│   └── components/      # React 组件
├── scripts/             # 自动化脚本
└── public/              # 静态资源
```

## 🎯 变现模式

### 1. 联盟营销（主要收入）

加入这些联盟计划：
- **SaaS 公司直接联盟**: Notion, Asana, Monday.com 等都有联盟计划
- **PartnerStack**: 众多 SaaS 的联盟平台
- **Impact**: 大型软件联盟平台
- **ShareASale**: 综合联盟网络

### 收入预估

| 流量/月 | 点击率 | 转化率 | 客单价 | 佣金 | 月收入 |
|---------|--------|--------|--------|------|--------|
| 5,000 | 3% | 5% | $50 | 30% | $112 |
| 20,000 | 3% | 5% | $50 | 30% | $450 |
| 60,000 | 3% | 5% | $50 | 30% | $1,350 |

### 2. Google AdSense（流量上来后）

月流量 > 50,000 时可以申请

## 🚀 部署到 Vercel（免费）

### 方法一：通过 GitHub（推荐）

```bash
# 1. 创建 GitHub 仓库并推送
git init
git add .
git commit -m "Initial commit"
gh repo create saas-guide --public --source=. --push

# 2. 在 Vercel 导入项目
# 访问 vercel.com → Import Project → 选择仓库
```

### 方法二：直接部署

```bash
npm i -g vercel
vercel
```

## ✍️ 添加新文章

### 手动添加

在 `content/articles/` 目录创建 `.md` 文件：

```markdown
---
title: "文章标题"
description: "文章描述（用于 SEO）"
date: "2025-01-20"
category: "Project Management"
tags: ["tag1", "tag2"]
affiliate: "https://your-affiliate-link.com"
---

文章内容...

## 标题

内容...

[AFFILIATE_LINK]  <!-- 会替换为按钮 -->
```

### 使用脚本

```bash
chmod +x scripts/generate-article.sh
./scripts/generate-article.sh "Best CRM Tools 2025"
```

## 📊 SEO 优化清单

- [x] 语义化 HTML 结构
- [x] Meta 标题和描述
- [x] Open Graph 标签
- [x] 结构化数据（待添加）
- [x] Sitemap 自动生成
- [x] robots.txt
- [ ] 内链优化
- [ ] 外链建设

## 🔗 联盟链接替换

找到文章中的 `[AFFILIATE_LINK]` 占位符，替换为实际联盟链接。

**常用联盟计划：**

| 公司 | 联盟链接 | 佣金 |
|------|----------|------|
| Notion | notion.so/affiliates | 50% |
| Asana | asana.com/affiliates | $25/付费用户 |
| Monday.com | monday.com/affiliates | 25% |
| ClickUp | clickup.com/affiliates | 20% |
| Jasper | jasper.ai/affiliates | 30% |

## 📈 流量增长策略

### 内容策略
- 每周发布 2-3 篇文章
- 覆盖高搜索量关键词
- 长尾关键词优先

### 推广渠道
- Reddit (r/SaaS, r/productivity)
- Twitter/X
- LinkedIn
- Medium 转载

## 🤖 自动化（后续）

可以设置定时任务：
- 每日自动生成文章
- 自动发布到社交媒体
- 自动更新价格信息

## 📝 待开发功能

- [ ] 邮件订阅系统
- [ ] 评论功能
- [ ] 产品对比工具
- [ ] 价格历史图表
- [ ] AI 自动写作集成

---

**开始赚钱！** 🦝
