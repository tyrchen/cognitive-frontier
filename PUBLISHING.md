# Publishing / 发布流程

- 公开网站：https://tyrchen.github.io/cognitive-frontier/
- GitHub 仓库：https://github.com/tyrchen/cognitive-frontier

## 新文章

文章保存在 `_posts/YYYY-MM-DD-topic-slug.md`，使用 Markdown 和 Jekyll front matter。每期使用唯一编号，提交前检查已有文章及日期，防止重复发布。

```yaml
---
layout: article
issue: "003"
title: "文章标题"
description: "简短摘要"
topic: "学科分类"
minutes: 12
difficulty: 3
concepts: ["核心概念"]
---
```

公开内容包含原创文章、经核实的参考链接及三道学习检验题；不包含私人答题、个人学习档案、家庭或公司内部信息。

## 部署

GitHub Pages 的目标配置是 `master` 分支、`/ (root)`。每次新增文章后，Jekyll 自动更新首页档案和阅读页，无需手工编辑 README 或首页。检查 [Pages 设置](https://github.com/tyrchen/cognitive-frontier/settings/pages) 和 [Actions 记录](https://github.com/tyrchen/cognitive-frontier/actions)；提交成功不等同于网站部署成功。

仓库 Code 页右侧 About 的 Website 字段应设置为 https://tyrchen.github.io/cognitive-frontier/ ，方便访客直接进入站点。

## 维护原则

- 参考链接优先使用原始论文、DOI 和权威机构。
- 公共版本不包含私人学习反馈。
- 遇到发布失败时先核实是否已经提交，避免重复写入或覆盖。
- README 仅保留长期有效的阅读入口和入门文章，完整列表以自动生成的网站档案为准。
