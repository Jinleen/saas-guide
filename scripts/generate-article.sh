#!/bin/bash
# 自动生成新文章的脚本
# 用法: ./scripts/generate-article.sh "文章标题"

TITLE="$1"
SLUG=$(echo "$TITLE" | tr '[:upper:]' '[:lower:]' | sed 's/ /-/g' | sed 's/[^a-z0-9-]//g')
DATE=$(date +%Y-%m-%d)

cat > "content/articles/${SLUG}.md" << EOF
---
title: "${TITLE}"
description: "Article description here..."
date: "${DATE}"
category: "Software"
tags: ["tag1", "tag2"]
affiliate: "https://your-affiliate-link.com"
---

Content goes here...

## Introduction

Write your introduction here.

## Main Content

### Section 1

Content...

### Section 2

Content...

## Conclusion

Summary...

[AFFILIATE_LINK]
EOF

echo "✅ Created: content/articles/${SLUG}.md"
