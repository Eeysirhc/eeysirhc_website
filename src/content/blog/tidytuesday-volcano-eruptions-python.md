---
title: "TidyTuesday: Volcano Eruptions (python)"
author: Christopher Yee
date: 2020-05-12T00:00:00.000Z
categories:
  - TidyTuesday
legacyHtml: true
---

<p>Data from <a href="https://twitter.com/hashtag/tidytuesday">#tidytuesday</a> week of 2020-05-12 (<a href="https://github.com/rfordatascience/tidytuesday/tree/master/data/2020/2020-05-12">source</a>) but plotting in python.</p>
<div id="load-modules" class="section level2">
<h2>Load modules</h2>
<pre class="python"><code>import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns</code></pre>
</div>
<div id="download-and-parse-data" class="section level2">
<h2>Download and parse data</h2>
<pre class="python"><code>volcano_raw = pd.read_csv(&quot;https://raw.githubusercontent.com/rfordatascience/tidytuesday/master/data/2020/2020-05-12/volcano.csv&quot;)

volcano = volcano_raw[[&#39;primary_volcano_type&#39;, &#39;elevation&#39;]].sort_values(by=&#39;elevation&#39;, ascending=False)</code></pre>
</div>
<div id="visualize-dataset" class="section level2">
<h2>Visualize dataset</h2>
<pre class="python"><code>sns.set(style=&quot;darkgrid&quot;)
plt.figure(figsize=(20,15))

p = sns.boxplot(x=volcano.elevation, y=volcano.primary_volcano_type)
p = sns.swarmplot(x=volcano.elevation, y=volcano.primary_volcano_type, color=&quot;.35&quot;)

plt.xlabel(&quot;Elevation&quot;)
plt.ylabel(&quot;&quot;)
plt.title(&quot;What is the average elevation by volcano type?&quot;,
          x=0.01, horizontalalignment=&quot;left&quot;, fontsize=20)
plt.figtext(0.9, 0.08, &quot;by: @eeysirhc&quot;, horizontalalignment=&quot;right&quot;)
plt.figtext(0.9, 0.07, &quot;Source: The Smithsonian Institute&quot;, horizontalalignment=&quot;right&quot;)

plt.show()</code></pre>
<p><img src="/blog/2020-05-12-tidytuesday-volcano-eruptions-python_files/figure-html/unnamed-chunk-3-1.png" width="1920" /></p>
</div>
<div id="improvements" class="section level2">
<h2>Improvements</h2>
<ul>
<li>Find and replace similar volcano categories such as <em>stratovolcano</em> which is the same as <em>stratovolcano(es)</em></li>
</ul>
</div>
<div id="related" class="section level2">
<h2>Related</h2>
<ul>
<li><a href="https://www.christopheryee.org/blog/tardythursday-college-tuition-diversity-pay/">TardyThursday: College Tuition, Diversity &amp; Pay</a></li>
<li><a href="https://www.christopheryee.org/blog/makeovermonday-women-in-the-workforce/">Makeover Monday: Women in the Workforce</a></li>
</ul>
</div>
