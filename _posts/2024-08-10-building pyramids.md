---
layout: distill
title: building pyramids - kattis
description: Attemp to mathematically approach to the question
tags: math coding interview c++ cal ML
giscus_comments: false
related_posts: false
date: 2024-08-10
featured: false
thumbnail: assets/img/pyramids.png

toc:
  # sidebar: left
  - name: Question
  - name: Mathematical Approach
    subsections:
      - name: Gradient descent
      - name: Newton's method
  - name: Code
---

## Question

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/pyramids.png" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Figure 1: An example pyramid of height 3 with 35 blocks from kattis.
</div>

<!-- [Pyramids](https://open.kattis.com/problems/pyramids?editresubmit=14000117) -->

When initiating a larger project, like building a pyramid, it’s best to think twice. Your task today is to write a program that computes how high a pyramid can be built given a certain number of blocks of stone.

We assume that the pyramid to be built is compact, i.e. there are no cavities inside. Furthermore, we assume it is built according to the principle in Figure 1. Each layer is square, with a side length that is two less than the one below it. The top layer always consist of a single block.

It is fine if you have leftover blocks, as long as you build a complete pyramid.

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0" style="border: 0px solid #f9f9f9; padding: 10px; border-radius: 5px;">
        <p><b>Input</b></p>
        <p>$$ 1 \leq N \leq 10,000,000 $$</p>
    </div>
    <div class="col-sm mt-3 mt-md-0" style="border: 0px solid #f9f9f9; padding: 10px; border-radius: 5px;">
        <p><b>Output</b></p>
        <p>$$ \text{Number of layers} $$</p>
    </div>
</div>

||

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0" style="border: 0px solid #f9f9f9; padding: 10px; border-radius: 5px;">
        <p><b>Sample Input</b></p>
        <p>$$ 83 $$</p>
    </div>
    <div class="col-sm mt-3 mt-md-0" style="border: 0px solid #f9f9f9; padding: 10px; border-radius: 5px;">
        <p><b>Sample Output</b></p>
        <p>$$ 3 $$</p>
    </div>
</div>

<!-- $$
\sum_{k=1}^n k = 1 + 2 + 3 + \dots + n
$$

This theme supports rendering beautiful math in inline and display modes using [MathJax 3](https://www.mathjax.org/) engine.
You just need to surround your math expression with `$$`, like `$$ E = mc^2 $$`.
If you leave it inside a paragraph, it will produce an inline expression, just like $$ E = mc^2 $$.

To use display mode, again surround your expression with `$$` and place it as a separate paragraph.
Here is an example:

$$
\left( \sum_{k=1}^n a_k b_k \right)^2 \leq \left( \sum_{k=1}^n a_k^2 \right) \left( \sum_{k=1}^n b_k^2 \right)
$$

Note that MathJax 3 is [a major re-write of MathJax](https://docs.mathjax.org/en/latest/upgrading/whats-new-3.0.html) that brought a significant improvement to the loading and rendering speed, which is now [on par with KaTeX](http://www.intmath.com/cg5/katex-mathjax-comparison.php). -->

## Mathematical Approach

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        1st layer has 1 block<br>
        2nd layer has 9 blocks<br>
        3rd layer has 25 blocks<br>
        <br>
        It seems like there is a pattern.<br>
        The number of blocks for <strong>(k + 1)-th layer</strong> follows formula (2k + 1)<sup>2</sup> where <strong>k ≥ 0</strong>, k is Natural Number.
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/pyramids.png" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<br>

{% details Click here to example %}

<div class="example">
  <p>To find the number of blocks in the <strong>4<sup>th</sup> layer</strong>:</p>
  <p>Let <strong>k</strong> = 3 (since the 4<sup>th</sup> layer corresponds to k = 3).</p>
  <p>Using the formula:</p>
  <p class="formula">
      Number of blocks = (2 × 3 + 1)<sup>2</sup> = 7<sup>2</sup> = 49
  </p>
  <p>Thus, the number of blocks for the <strong>4<sup>th</sup> layer</strong> is <strong>49 blocks</strong></p>
</div>
{% enddetails %}

Let's make this more clear!

The number of blocks in the $$ (k+1) \text{-th layer }$$ is given by:

$$
    \text{Number of blocks} = (2k + 1)^2 \quad \text{where } k \in \mathbb{N}
$$

Now all I have to do is calculate the number of blocks for each layer. As long as the sum of blocks from each layer is not beyond the given number of blocks, it continues.

This was not too hard...

> And this came to my mind...
> Maybe there is a way to know how many layers I can build **without calculating from the 1st layer**.

After the first layer, each subsequent layer contains all the blocks from the previous layer plus additional blocks.

I can write this as below

$$
\sum_{i=0}^n \left( 1 + 8 \cdot \left( \sum_{j=0}^i j \right) \right)
$$

<hr>

$$
\begin{align*}
\sum_{i=0}^n \left( 1 + 8 \cdot \left( \sum_{j=0}^i j \right) \right) &= \sum_{i=0}^n \left( 1 + 8 \cdot \left( \frac{i \cdot (i+1)}{2} \right) \right) \quad\\

&= \sum_{i=0}^n \left( 1 \right) + 4 \cdot \sum_{i=0}^n \left( i^2 \right) + 4 \cdot \sum_{i=0}^n \left( i \right) \\

&= (n + 1) + 4 \cdot \frac{n \cdot (n + 1) (2n + 1)}{6} + 4 \cdot \frac{n \cdot (n + 1)}{2} \\

&= \frac{1}{3} \cdot \left( 4n^3 + 12n^2 + 11n \right) + 1 \\

\end{align*}
$$

{% details Click here for details %}
$$\sum_{k=1}^n k = 1 + 2 + 3 + \dots + n = \frac{n \cdot (n+1)}{2}$$
$$\sum_{k=1}^n k^2 = 1^2 + 2^2 + 3^2 + \dots + n^2 = \frac{n \cdot (n + 1) (2n + 1)}{6}$$
{% enddetails %}

> Let's replace $$n$$ with $$x$$

$$
\frac{1}{3} \cdot \left( 4x^3 + 12x^2 + 11x \right) + 1 \\
$$

This equation tells of <strong>the number of y blocks</strong> I need to build <strong>(x + 1) layer</strong> where <strong>x ≥ 0</strong>, x is Natural Number.

However, the problem is that in this case, I am not given with the number of layers I want to build. I am only given with the number of available blocks.

> I thought it would be a good idea to find <strong>(x + 1) layer</strong> using <strong>the number of y blocks</strong>.
> <strong>Approximation (Secent line, Newton's method, Gradient descent)</strong> would be a nice try.

||

### Gradient descent

$$
x_{n+1} = x_n - \eta \cdot \frac{d}{dx} \text{Loss Function}(x_n) \quad \text{where } \eta \text{ is the learning rate}
$$

Define the loss function which I would like to minimize

$$
\begin{align*}

  L(x) &= (\frac{1}{3} \cdot (4x^3 + 12x^2 + 11x) + 1 - y)^2\\

  \frac{d}{dx} L(x) &= 2 \cdot (\frac{4}{3}x^3 + 4x^2 + \frac{11}{3}x + 1 - y) \cdot (4x^2 + 8x + 11x)\\

\end{align*}
$$

> However, I noticed that it does not work well because of learning rate...

||

### Newton's method

Newton's method is similar to Secent line method, but Newton's method requires deriviate

$$
\begin{align*}

  x_{n+1} &= x_n - \frac{f(x_n)}{f'(x_n)} && \text{Newton's method}\tag 1\\

  f(x_n) &= \frac{4}{3}x^3 + 4x^2 + \frac{11}{3}x + 1 - y \quad && \text{where y is given in the question} \tag 2\\

  f'(x_n) &= 4x^2 + 8x + 11x \tag 3\\

  x_{n+1} &= x_n - \frac{\frac{4}{3}x^3 + 4x^2 + \frac{11}{3}x + 1 - y}{4x^2 + 8x + 11x} && \text{$(2)$ and $(3)$}

\end{align*}
$$

For this method, I need to guess a good initial x value with the given y.

I can start with $$x_0 = \sqrt(\sqrt(y))$$, which gives me the number very close to the x value I am trying to find.

Iterate the equation until the fraction becomes close to $$0$$.

## Code

{% details Click here for Simple code %}

```c++
#include <iostream>
int main()
{
  // number of blocks given
  int y;
  std::cin >> y;

  int layer = 0, sum = 0, odd = 1;
  while (sum < y)
  {
      int tmp = odd*odd;

      // check if adding the next layer will exceed the limit
      if (sum + tmp <= y)
      {
          sum += tmp;
          layer++;
          odd += 2;
      }
      else
      {
          break;
      }
  }
  std::cout << layer << std::endl;
  return 0;
}
```

{% enddetails %}

{% details Click here for Newton's method code %}

```c++
#include <iostream>
#include <cmath>
using namespace std;
int main() {

    int y;
    std::cin >> y;
    float x = sqrt(sqrt(y));

    // define f(x)
    double f = (4.0/3.0)*pow(x, 3) + 4*pow(x, 2) + (11.0/3.0)*x + 1.0 - y;
    double f_dx;

    // int i = 0;
    while (abs(f) > 0.0001) {
        f = (4.0 / 3.0) * pow(x, 3) + 4.0 * pow(x, 2) + (11.0 / 3.0) * x + 1.0 - y;
        f_dx = 4.0 * pow(x, 2) + 8.0 * x - (11.0 / 3.0);
        x = x - f / f_dx;
        // i++;
    }

    double nearest_integer = round(x);
    // Define a tolerance for when to floor
    if (abs(x - nearest_integer) >= 0.0001) {
        x = floor(x);
    }
    cout << x + 1 << endl;
    return 0;
}
```

{% enddetails %}

<!-- ## Footnotes

Just wrap the text you would like to show up in a footnote in a `<d-footnote>` tag.
The number of the footnote will be automatically generated.<d-footnote>This will become a hoverable footnote.</d-footnote>

---

## Code Blocks

Syntax highlighting is provided within `<d-code>` tags.
An example of inline code snippets: `<d-code language="html">let x = 10;</d-code>`.
For larger blocks of code, add a `block` attribute:

<d-code block language="javascript">
  var x = 25;
  function(x) {
    return x * x;
  }
</d-code>

**Note:** `<d-code>` blocks do not look good in the dark mode.
You can always use the default code-highlight using the `highlight` liquid tag:

{% highlight javascript %}
var x = 25;
function(x) {
return x \* x;
}
{% endhighlight %}

---


[logo]: https://github.com/adam-p/markdown-here/raw/master/src/common/images/icon48.png 'Logo Title Text 2'

Inline `code` has `back-ticks around` it.

```javascript
var s = 'JavaScript syntax highlighting';
alert(s);
```

```python
s = "Python syntax highlighting"
print s
```

```
No language indicated, so no syntax highlighting.
But let's throw in a <b>tag</b>.
```

Colons can be used to align columns.

| Tables        |      Are      |  Cool |
| ------------- | :-----------: | ----: |
| col 3 is      | right-aligned | $1600 |
| col 2 is      |   centered    |   $12 |
| zebra stripes |   are neat    |    $1 |

There must be at least 3 dashes separating each header cell.
The outer pipes (|) are optional, and you don't need to make the
raw Markdown line up prettily. You can also use inline Markdown.

| Markdown | Less      | Pretty     |
| -------- | --------- | ---------- |
| _Still_  | `renders` | **nicely** |
| 1        | 2         | 3          |

> Blockquotes are very handy in email to emulate reply text.
> This line is part of the same quote.

Quote break.

> This is a very long line that will still be quoted properly when it wraps. Oh boy let's keep writing to make sure this is long enough to actually wrap for everyone. Oh, you can _put_ **Markdown** into a blockquote.

Here's a line for us to start with.

This line is separated from the one above by two newlines, so it will be a _separate paragraph_.

This line is also a separate paragraph, but...
This line is only separated by a single newline, so it's a separate line in the _same paragraph_. -->
