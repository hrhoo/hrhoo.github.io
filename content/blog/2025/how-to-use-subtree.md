---
title: how to use subtree
date: '2025-01-22'
tags: [git, subtree]
keywords: [Git Subtree]
---

# still working on it

## How to use git subtree

~~~~bash
# Example

# Add a new repository as a subtree

git subtree add --prefix=<prefix> <remote-name> <branch> --squash



# it is updated from the main repository

# push to subtree repository



git subtree push --prefix=src/subtree <remote-name/url> main(remote branch)



# update from subtree repository

git subtree pull --prefix=src/subtree <remote-name> main(remote branch) --squash

~~~~




---





## Enjoy Reading This Article?

Here are some more articles you might like to read next:

- [half-life animation](/blog/2026/half-life-animation)
- [INTD 450 Game Development Learning Plan](/blog/2025/learning_plan_450)
- [first music producing](/blog/2024/first_music_producing)
- [clique-based abstraction](/blog/2024/clique-based-abstraction)
- [A* search proof](/blog/2024/A_star_proof)
