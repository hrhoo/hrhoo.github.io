---
layout: post
title: how to use subtree
date: 2025-01-22 10:25:00
description:
tags: git subtree
categories: git
---

# still working on it

## How to use git subtree

### 1. Add a new repository as a subtree

```bash
# Example
# Add a new repository as a subtree
git subtree add --prefix=<prefix> <remote-name> <branch> --squash

# it is updated from the main repository
# push to subtree repository

git subtree push --prefix=src/subtree <remote-name/url> main(remote branch)

# update from subtree repository
git subtree pull --prefix=src/subtree <remote-name> main(remote branch) --squash
```
