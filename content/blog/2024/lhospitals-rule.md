---
title: l'hospital's rule
date: '2024-08-23'
tags: [math, cal]
keywords: [L’Hôpital’s Rule]
---



$$
\lim \limits_{x \to a} \frac{f(x)}{g(x)} = \frac{f(a)}{g(a)} \rightarrow \frac{0}{0} \text{ or } \pm \frac{\infty}{ \infty}
$$



L’Hospital’s Rule can be applied when the resulting limit is an indeterminate form.



$$
\lim \limits_{x \to a} \frac{f'(x)}{g'(x)}
$$



Sometimes, I have to apply L’Hospital’s Rule more than once.

<details>
<summary>Click here for examples</summary>

#### Prove \(\log n \in o(n^{0.01})\)



$$
\lim \limits_{x \to \infty} \frac{\log n}{n^{0.01}}
$$



$$
\lim \limits_{x \to \infty} \frac{\log n}{n^{0.01}} \approx \frac{\log \infty}{\infty^{0.01}} \rightarrow \frac{\infty}{ \infty}
$$



$$
\text{apply L'Hospital's Rule}
$$



$$
\begin{align*} \frac{d}{dx} \log n &= \frac{1}{n}\ \frac{d}{dx} n^{0.01} &= 0.01 \cdot n^{-0.99}\ \lim \limits_{x \to \infty} \frac{f'(x)}{g'(x)} &= \frac{\frac{1}{n}}{\frac{0.01}{n^{0.99}}}\ &= \frac{n^{0.99}}{0.01 \cdot n}\ &= \frac{n^{0.99 - 1}}{0.01}\ &= \frac{100}{n^{0.01}}\ &= \frac{100}{\infty}\ &= 0 \end{align*}
$$



This implies that \(n^{0.01}\) grows faster than \(\log n\), which means \(\log n \in o(n^{0.01})\)

</details>




---





## Enjoy Reading This Article?

Here are some more articles you might like to read next:

- [half-life animation](/blog/2026/half-life-animation)
- [how to use subtree](/blog/2025/how-to-use-subtree)
- [INTD 450 Game Development Learning Plan](/blog/2025/learning_plan_450)
- [first music producing](/blog/2024/first_music_producing)
- [clique-based abstraction](/blog/2024/clique-based-abstraction)
