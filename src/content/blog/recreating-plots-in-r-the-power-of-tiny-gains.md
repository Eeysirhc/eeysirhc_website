---
title: "Recreating plots in R: the power of tiny gains"
author: Christopher Yee
date: 2021-09-21T00:00:00.000Z
categories:
  - Data Visualization
legacyHtml: true
---

<p>Once in awhile I find some great charts which make me stop and think.</p>
<p>Below is one example of this:</p>
<blockquote class="twitter-tweet">
<p lang="en" dir="ltr">
1% better every day is all it takes to completely change your life. <a href="https://t.co/kYbgGOzzZv">pic.twitter.com/kYbgGOzzZv</a>
</p>
— Santiago (<span class="citation">@svpino</span>) <a href="https://twitter.com/svpino/status/1436404061985812483?ref_src=twsrc%5Etfw">September 10, 2021</a>
</blockquote>
<script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>
<p>I really appreciate the inspirational message behind it: being deliberate about the change you wish to see in the world.</p>
<p>With that in mind, I want to recreate that chart below using the <a href="(https://twitter.com/search?q=%23rstats)">R programming language</a> (regardless if the trajectory path is realistic or not).</p>
<div id="create-data" class="section level2">
<h2>Create data</h2>
<pre class="r"><code>library(tidyverse)

df &lt;- seq(1, 365, 1) %&gt;% 
  as_tibble() %&gt;% 
  rename(time = value) %&gt;% 
  mutate(
    
    # 1% better every day
    better = 1.01^time,
    
    # 1% worse every day
    worse = 0.99^time
    
    ) %&gt;% 
  pivot_longer(cols = 2:3)</code></pre>
</div>
<div id="visualize-data" class="section level2">
<h2>Visualize data</h2>
<pre class="r"><code>cpalette &lt;- c(&quot;seagreen&quot;, &quot;salmon&quot;)

df %&gt;% 
  ggplot(aes(time, value, color = name)) +
  geom_line(size = 1, arrow=arrow()) +
  
  # dotted line at 1
  geom_hline(yintercept = 1, lty = 2) +
  
  # side and bottom grid lines
  geom_vline(xintercept = 0) +
  geom_hline(yintercept = -2) +
  
  labs(x = &quot;Time&quot;, 
       y = str_wrap(&quot;Improvement or Decline&quot;, width = 10),
       title = &quot;The Power of Tiny Gains&quot;) +
  scale_color_manual(values = cpalette) +
  theme_minimal() +
  theme(axis.text.x = element_blank(),
        axis.ticks.x = element_blank(),
        axis.text.y = element_blank(),
        axis.ticks.y = element_blank(),
        axis.title.y = element_text(angle = 0, vjust = 0.5),
        legend.position = &#39;none&#39;)</code></pre>
<p><img src="/blog/recreating-plots-in-r-the-power-of-tiny-gains/index_files/figure-html/unnamed-chunk-2-1.png" width="672" /></p>
<p><br></p>
</div>
<div id="related" class="section level2">
<h2>Related</h2>
<ul>
<li><a href="https://www.christopheryee.org/blog/recreating-plots-in-r-intro-to-bootstrapping/">Recreating plots in R: intro to bootstrapping</a></li>
</ul>
<p><br></p>
</div>
