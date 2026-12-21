---
pubDate: 2026-12-09T14:15:00+08:00
title: 并行处理分支的小技巧
mood: 折腾
tags:
  - 开发
  - 效率
---

手头同时改一个需求、又要临时切出去查线上问题时，`git worktree` 比来回 `stash` 省心得多：

```bash
git worktree add ../repo-hotfix main
# 处理完后直接清理
git worktree remove ../repo-hotfix
```

两边各自保留独立的构建缓存和编辑器状态，互不打扰。
