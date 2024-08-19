---
layout: distill
title: Building Pyramids - kattis
description: Attemp to mathematically approach to the question
tags: math, coding interview, c++, cal, ML
giscus_comments: false
date: 2024-08-10
featured: true
thumbnail: assets/img/pyramids.png

# authors:
#   - name: Albert Einstein
#     url: "https://en.wikipedia.org/wiki/Albert_Einstein"
#     affiliations:
#       name: IAS, Princeton
#   - name: Boris Podolsky
#     url: "https://en.wikipedia.org/wiki/Boris_Podolsky"
#     affiliations:
#       name: IAS, Princeton
#   - name: Nathan Rosen
#     url: "https://en.wikipedia.org/wiki/Nathan_Rosen"
#     affiliations:
#       name: IAS, Princeton

# bibliography: 2018-12-22-distill.bib

# Optionally, you can add a table of contents to your post.
# NOTES:
#   - make sure that TOC names match the actual section names
#     for hyperlinks within the post to work correctly.
#   - we may want to automate TOC generation in the future using
#     jekyll-toc plugin (https://github.com/toshimaru/jekyll-toc).
toc:
    - name: Question
      # if a section has subsections, you can add them as follows:
      # subsections:
      #   - name: Example Child Subsection 1
      #   - name: Example Child Subsection 2
    - name: Mathematical Approach
    - name: Code

    # - name: Footnotes
    # - name: Code Blocks
    # - name: Interactive Plots
    # - name: Layouts
    # - name: Other Typography?

# Below is an example of injecting additional post-specific styles.
# If you use this post as a template, delete this _styles block.
_styles: >
    .example {
          padding: 10px;
          margin-top: 10px;
      }
    .formula {
          font-size: 1.2em;
          font-weight: bold;
          color: #007BFF;
      }

# .fake-img {
#   background: #bbb;
#   border: 1px solid rgba(0, 0, 0, 0.1);
#   box-shadow: 0 0px 4px rgba(0, 0, 0, 0.1);
#   margin-bottom: 12px;
# }
# .fake-img p {
#   font-family: monospace;
#   color: white;
#   text-align: left;
#   margin: 12px 0;
#   text-align: center;
#   font-size: 16px;
# }
---
## Question

<div class="row mt-3">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.liquid loading="eager" path="assets/img/pyramids.png" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Figure 1: An example pyramid of height 3 with 35 blocks from kattis.
</div>

[Pyramids](https://open.kattis.com/problems/pyramids?editresubmit=14000117)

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

---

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
        {% include figure.liquid loading="eager" path="assets/img/pyramids.png" class="img-fluid rounded z-depth-1" %}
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
\sum_{i=0}^n\left(1+8\cdot \left(\sum_{j=0}^i j\:\right)\right)
$$

According to $$ \sum_{k=1}^n k = 1 + 2 + 3 + \dots + n = \frac{k \cdot (k+1)}{2} $$

$$
= \sum_{i=0}^n\left(1 + 8 \cdot \left(\frac{i \cdot (i+1)}{2}\right)\right)
$$

Expand it and split it into terms

$$
= \sum_{i=0}^n\left(1\right) + 4 \cdot \sum_{i=0}^n\left(i^2\right) + 4 \cdot \sum_{i=0}^n\left(i\right)
$$

According to $$ \sum_{k=1}^n k^2 = 1^2 + 2^2 + 3^2 + \dots + n^2 = \frac{n \cdot(n + 1)(2n + 1)}{6} $$

$$
= n + 1 + 4 \cdot \frac{n \cdot(n + 1)(2n + 1)}{6} + 4 \cdot \frac{n \cdot (n + 1)}{2}
$$

$$
= \frac{1}{3} \cdot (4n^3 + 12n^2 + 11n) + 1
$$

Let's replace n with x.

$$
= \frac{1}{3} \cdot (4x^3 + 12x^2 + 11x) + 1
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
L(x) = (\frac{1}{3} \cdot (4x^3 + 12x^2 + 11x) + 1 - y)^2
$$

$$
\frac{d}{dx} L(x) = 2 \cdot (\frac{4}{3}x^3 + 4x^2 + \frac{11}{3}x + 1 - y) \cdot (4x^2 + 8x + 11x)
$$

> However, I noticed that it does not work well because of learning rate...

||

### Newton's method

Newton's method is similar to Secent line method, but Newton's method requires deriviate

$$
x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}
$$

$$
f(x_n) = \frac{4}{3}x^3 + 4x^2 + \frac{11}{3}x + 1 - y \quad \text{where y is given in the question}
$$

$$
f'(x_n) = 4x^2 + 8x + 11x
$$

$$
x_{n+1} = x_n - \frac{\frac{4}{3}x^3 + 4x^2 + \frac{11}{3}x + 1 - y}{4x^2 + 8x + 11x}
$$

For this method, I need to guess a good initial x value with the given y.

I can start with $$x_0 = \sqrt(\sqrt(y))$$, which gives me the number very close to the x value I am trying to find. 

Iterate the equation until the fraction becomes close to $$0$$.

<!-- {% details Click here to example %}

$$
\sum_{k=1}^n k = 1 + 2 + 3 + \dots + n
$$

{% enddetails %} -->

---

## Code

```c++
#include <iostream>
```

```
test
```

{% highlight c++ linenos %}
code code code
{% endhighlight %}

<pre class="highlight">
  <code>
    print("test")
  </code>
</pre>

<code>
    print("test")
</code>

{% details Click here to Simple code %}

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

{% details Click here to Newton's method code %}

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

## Interactive Plots

You can add interative plots using plotly + iframes :framed_picture:

<div class="l-page">
  <iframe src="{{ '/assets/plotly/demo.html' | relative_url }}" frameborder='0' scrolling='no' height="500px" width="100%" style="border: 1px dashed grey;"></iframe>
</div>

The plot must be generated separately and saved into an HTML file.
To generate the plot that you see above, you can use the following code snippet:

{% highlight python %}
import pandas as pd
import plotly.express as px
df = pd.read_csv(
'https://raw.githubusercontent.com/plotly/datasets/master/earthquakes-23k.csv'
)
fig = px.density_mapbox(
df,
lat='Latitude',
lon='Longitude',
z='Magnitude',
radius=10,
center=dict(lat=0, lon=180),
zoom=0,
mapbox_style="stamen-terrain",
)
fig.show()
fig.write_html('assets/plotly/demo.html')
{% endhighlight %}

--- -->

<!-- ## Details boxes

Details boxes are collapsible boxes which hide additional information from the user. They can be added with the `details` liquid tag:

{% details Click here to know more %}
Additional details, where math $$ 2x - 1 $$ and `code` is rendered correctly.
{% enddetails %}

--- -->

<!-- ## Layouts

The main text column is referred to as the body.
It is the assumed layout of any direct descendants of the `d-article` element.

<div class="fake-img l-body">
  <p>.l-body</p>
</div>

For images you want to display a little larger, try `.l-page`:

<div class="fake-img l-page">
  <p>.l-page</p>
</div>

All of these have an outset variant if you want to poke out from the body text a little bit.
For instance:

<div class="fake-img l-body-outset">
  <p>.l-body-outset</p>
</div>

<div class="fake-img l-page-outset">
  <p>.l-page-outset</p>
</div>

Occasionally you’ll want to use the full browser width.
For this, use `.l-screen`.
You can also inset the element a little from the edge of the browser by using the inset variant.

<div class="fake-img l-screen">
  <p>.l-screen</p>
</div>
<div class="fake-img l-screen-inset">
  <p>.l-screen-inset</p>
</div>

The final layout is for marginalia, asides, and footnotes.
It does not interrupt the normal flow of `.l-body` sized text except on mobile screen sizes.

<div class="fake-img l-gutter">
  <p>.l-gutter</p>
</div>

--- -->

<!-- ## Other Typography?

Emphasis, aka italics, with _asterisks_ (`*asterisks*`) or _underscores_ (`_underscores_`).

Strong emphasis, aka bold, with **asterisks** or **underscores**.

Combined emphasis with **asterisks and _underscores_**.

Strikethrough uses two tildes. ~~Scratch this.~~

1. First ordered list item
2. Another item
    - Unordered sub-list.
3. Actual numbers don't matter, just that it's a number
    1. Ordered sub-list
4. And another item.

⋅⋅⋅You can have properly indented paragraphs within list items. Notice the blank line above, and the leading spaces (at least one, but we'll use three here to also align the raw Markdown).

⋅⋅⋅To have a line break without a paragraph, you will need to use two trailing spaces.⋅⋅
⋅⋅⋅Note that this line is separate, but within the same paragraph.⋅⋅
⋅⋅⋅(This is contrary to the typical GFM line break behaviour, where trailing spaces are not required.)

-   Unordered list can use asterisks

*   Or minuses

-   Or pluses

[I'm an inline-style link](https://www.google.com)

[I'm an inline-style link with title](https://www.google.com "Google's Homepage")

[I'm a reference-style link][Arbitrary case-insensitive reference text]

[You can use numbers for reference-style link definitions][1]

Or leave it empty and use the [link text itself].

URLs and URLs in angle brackets will automatically get turned into links.
http://www.example.com or <http://www.example.com> and sometimes
example.com (but not on Github, for example).

Some text to show that the reference links can follow later.

[arbitrary case-insensitive reference text]: https://www.mozilla.org
[1]: http://slashdot.org
[link text itself]: http://www.reddit.com

Here's our logo (hover to see the title text):

Inline-style:
![alt text](https://github.com/adam-p/markdown-here/raw/master/src/common/images/icon48.png 'Logo Title Text 1')

Reference-style:
![alt text][logo]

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