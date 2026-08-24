---
title: "Star Wars: exploring Lucas vs Disney era ticket sales"
author: Christopher Yee
date: 2020-08-01T00:00:00.000Z
categories:
  - Data Science
legacyHtml: true
---

<p>With the end of the latest Star Wars trilogy, I wanted to compare, contrast, and explore Lucas vs Disney era domestic box office revenue.</p>
<p>The analysis and python code below will parse weekly ticket sales from <a href="https://www.boxofficemojo.com/">Box Office Mojo</a>, adjust revenue numbers for inflation, visualize, and attempt to uncover insights from the data.</p>
<div id="tldr" class="section level2">
<h2>TL;DR</h2>
<ul>
<li>The top 3 revenue generating films (inflation-adjusted) are the first movie for each trilogy</li>
<li>Disney era films do not make it past week 20 compared to the Lucas era</li>
<li>On average, Lucas era movies generate 80% of their revenue within the first 10 weeks of release while Disney takes 2.8 weeks</li>
</ul>
</div>
<div id="load-modules" class="section level2">
<h2>Load modules</h2>
<pre class="python"><code>import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

sns.set(style=&quot;darkgrid&quot;)</code></pre>
</div>
<div id="define-function" class="section level2">
<h2>Define function</h2>
<pre class="python"><code>def movie_revenue(era, trilogy, movie, url):
  
  # RETRIEVE DATA FROM URL
  movie_data = pd.read_html(url)[0]

  # CUMULATIVE REVENUE: TRANSFORM TO FLOAT AND CALCULATE PER MILLION (1e6) 
  movie_data[&#39;Cumulative_Revenue&#39;] = movie_data[&#39;To Date&#39;].str.replace(&#39;,&#39;, &#39;&#39;).str.replace(&#39;$&#39;, &#39;&#39;).astype(int)
  movie_data[&#39;Cumulative_Revenue&#39;] = movie_data[&#39;Cumulative_Revenue&#39;] / 1e6

  # WEEKLY REVENUE: TRANSFORM TO PER MILLION (1e6) FLOAT
  movie_data[&#39;Weekly_Revenue&#39;] = movie_data[&#39;Weekly&#39;].str.replace(&#39;,&#39;, &#39;&#39;).str.replace(&#39;$&#39;, &#39;&#39;).astype(int)
  movie_data[&#39;Weekly_Revenue&#39;] = movie_data[&#39;Weekly_Revenue&#39;] / 1e6

  # SELECT WEEK INDEX &amp; REVENUE DATA
  movie_data = movie_data[[&#39;Week&#39;, &#39;Weekly_Revenue&#39;, &#39;Cumulative_Revenue&#39;]]

  # ADD ADDITIONAL COLUMNS
  movie_data[&#39;era&#39;] = era
  movie_data[&#39;trilogy&#39;] = trilogy
  movie_data[&#39;movie&#39;] = movie
  
  return(movie_data)</code></pre>
</div>
<div id="set-parameters" class="section level2">
<h2>Set parameters</h2>
<pre class="python"><code># LIST: PRODUCER ERA, TRILOGY, MOVIE NAME, URL TO CRAWL
sw_list = [[&#39;Lucas&#39;,&#39;Prequel&#39;,&#39;The Phantom Menace&#39;,&#39;https://www.boxofficemojo.com/release/rl2742257153/weekly/&#39;], 
           [&#39;Lucas&#39;,&#39;Prequel&#39;,&#39;Attack of the Clones&#39;,&#39;https://www.boxofficemojo.com/release/rl2809366017/weekly/&#39;], 
           [&#39;Lucas&#39;,&#39;Prequel&#39;,&#39;Revenuge of the Sith&#39;,&#39;https://www.boxofficemojo.com/release/rl2943583745/weekly/&#39;], 
           [&#39;Lucas&#39;,&#39;Original&#39;,&#39;A New Hope&#39;,&#39;https://www.boxofficemojo.com/release/rl2759034369/weekly/&#39;], 
           [&#39;Lucas&#39;,&#39;Original&#39;,&#39;The Empire Strikes Back&#39;,&#39;https://www.boxofficemojo.com/release/rl2775811585/weekly/&#39;], 
           [&#39;Lucas&#39;,&#39;Original&#39;,&#39;Return of the Jedi&#39;,&#39;https://www.boxofficemojo.com/release/rl2792588801/weekly/&#39;], 
           [&#39;Disney&#39;,&#39;Sequel&#39;,&#39;The Force Awakens&#39;,&#39;https://www.boxofficemojo.com/release/rl2691925505/weekly/&#39;], 
           [&#39;Disney&#39;,&#39;Sequel&#39;,&#39;The Last Jedi&#39;,&#39;https://www.boxofficemojo.com/release/rl2708702721/weekly/&#39;], 
           [&#39;Disney&#39;,&#39;Sequel&#39;,&#39;The Rise of Skywalker&#39;,&#39;https://www.boxofficemojo.com/release/rl3305145857/weekly/&#39;], 
           [&#39;Disney&#39;,&#39;SW Story&#39;,&#39;Rogue One&#39;,&#39;https://www.boxofficemojo.com/release/rl2557707777/weekly/&#39;], 
           [&#39;Disney&#39;,&#39;SW Story&#39;,&#39;Solo&#39;,&#39;https://www.boxofficemojo.com/release/rl1954383361/weekly/&#39;]]</code></pre>
</div>
<div id="retrieve-and-parse-data" class="section level2">
<h2>Retrieve and parse data</h2>
<pre class="python"><code>star_wars = []

for m in sw_list:
  data = movie_revenue(m[0], m[1], m[2], m[3])
  star_wars.append(data)

star_wars = pd.concat(star_wars)</code></pre>
</div>
<div id="spot-check" class="section level2">
<h2>Spot check</h2>
<pre class="python"><code>from random import randint

star_wars.iloc[randint(0,len(star_wars))]</code></pre>
<pre><code>## Week                                     10
## Weekly_Revenue                     0.762516
## Cumulative_Revenue                  514.326
## era                                  Disney
## trilogy                              Sequel
## movie                 The Rise of Skywalker
## Name: 9, dtype: object</code></pre>
</div>
<div id="inflation-adjusted-revenue" class="section level2">
<h2>Inflation-adjusted revenue</h2>
<pre class="python"><code># MOVIE TITLE
m = []
for t in sw_list:
  title = t[2]
  m.append(title)

# YEAR OF MOVIE
y = [2000, 2002, 2005, 1977, 1980, 1983, 2016, 2018, 2019, 2017, 2018]    

# INFLATION RATE (https://www.bls.gov/data/inflation_calculator.htm)
i = [0.497, 0.433, 0.32, 3.254, 2.129, 1.588, 0.074, 0.027, 0.008, 0.052, 0.027]

# JOIN ALL THREE LISTS
inflation = list(zip(m, y, i))

# CONVERT TO PANDAS DATAFRAME
inflation = pd.DataFrame(inflation)

# CREATE &amp; APPLY COLUMN NAMES
labels = [&quot;movie&quot;, &quot;year&quot;, &quot;inflation_rate&quot;]
inflation.columns = labels

# COMBINE DATAFRAMES
star_wars_adjusted = star_wars.merge(inflation, how=&#39;left&#39;, on=&#39;movie&#39;)

# INFLATION-ADJUSTED REVENUE: WEEKLY &amp; CUMULATIVE
star_wars_adjusted[&#39;Adjusted Weekly Revenue&#39;] = star_wars_adjusted[&#39;Weekly_Revenue&#39;] * (1 + star_wars_adjusted[&#39;inflation_rate&#39;])
star_wars_adjusted[&#39;Adjusted Cumulative Revenue&#39;] = star_wars_adjusted[&#39;Cumulative_Revenue&#39;] * (1 + star_wars_adjusted[&#39;inflation_rate&#39;])</code></pre>
</div>
<div id="final-spot-check" class="section level2">
<h2>Final spot check</h2>
<pre class="python"><code>star_wars_adjusted.iloc[randint(0,len(star_wars_adjusted))]</code></pre>
<pre><code>## Week                                   46
## Weekly_Revenue                   0.792809
## Cumulative_Revenue                213.955
## era                                 Lucas
## trilogy                          Original
## movie                          A New Hope
## year                                 1977
## inflation_rate                      3.254
## Adjusted Weekly Revenue           3.37261
## Adjusted Cumulative Revenue       910.166
## Name: 101, dtype: object</code></pre>
</div>
<div id="what-is-the-total-ticket-sales-for-the-entire-franchise" class="section level2">
<h2>What is the total ticket sales for the entire franchise?</h2>
<pre class="python"><code>star_wars_adjusted.agg({&#39;Adjusted Weekly Revenue&#39;:&#39;sum&#39;})[0]</code></pre>
<pre><code>## 6125.216885688999</code></pre>
<p>Over $6.6 billion in gross revenue (inflation-adjusted) was made from the US box office alone.</p>
</div>
<div id="which-era-produced-the-most-revenue" class="section level2">
<h2>Which era produced the most revenue?</h2>
<pre class="python"><code>era_comparison = star_wars_adjusted.groupby([&#39;era&#39;]).agg({&#39;Adjusted Weekly Revenue&#39;:&#39;sum&#39;}).reset_index()
era_comparison = era_comparison.sort_values(&#39;Adjusted Weekly Revenue&#39;, ascending=False).rename(columns={&#39;Adjusted Weekly Revenue&#39;:&#39;total_revenue&#39;})
era_comparison</code></pre>
<pre><code>##       era  total_revenue
## 1   Lucas    3183.601435
## 0  Disney    2941.615451</code></pre>
<p>The winner here goes to the Lucas era at 56% of total domestic ticket sales by a difference of $731M (inflation-adjusted) over Disney.</p>
</div>
<div id="how-much-revenue-did-each-movie-generate" class="section level2">
<h2>How much revenue did each movie generate?</h2>
<pre class="python"><code>star_wars_summary = star_wars_adjusted.groupby([&#39;era&#39;,&#39;trilogy&#39;,&#39;movie&#39;]).agg({&#39;Adjusted Weekly Revenue&#39;:&#39;sum&#39;}).reset_index()
star_wars_summary = star_wars_summary.sort_values(&#39;Adjusted Weekly Revenue&#39;, ascending=False).rename(columns={&#39;Adjusted Weekly Revenue&#39;:&#39;total_revenue&#39;})
star_wars_summary</code></pre>
<pre><code>##        era   trilogy                    movie  total_revenue
## 2   Disney    Sequel        The Force Awakens    1005.975230
## 10   Lucas   Prequel       The Phantom Menace     642.104488
## 6    Lucas  Original       Return of the Jedi     637.805882
## 3   Disney    Sequel            The Last Jedi     636.926279
## 5    Lucas  Original               A New Hope     609.842877
## 0   Disney  SW Story                Rogue One     559.850545
## 4   Disney    Sequel    The Rise of Skywalker     519.324162
## 9    Lucas   Prequel     Revenuge of the Sith     501.957162
## 8    Lucas   Prequel     Attack of the Clones     433.039987
## 7    Lucas  Original  The Empire Strikes Back     358.851039
## 1   Disney  SW Story                     Solo     219.539235</code></pre>
<p>A few points to highlight:</p>
<ul>
<li>The first movie for each trilogy shows up in the top 3 on our inflation-adjusted list</li>
<li>Disney’s “The Force Awakens” generated over one billion dollars in domestic box office revenue (!)
<ul>
<li>Why was this so popular? My first guess is older fans who now have kids and Disney’s powerhouse marekting machine</li>
</ul></li>
<li>Solo (Disney) performed the worst coming in just shy of $220M (inflation-adjusted), nearly -50% less than “Attack of the Clones” (Lucas)</li>
</ul>
<p>This is interesting but movie industry analysts already report on these statistics in some way, shape or form.</p>
<p>Let’s take a different approach by visualizing the revenue run rate for each movie after its release.</p>
</div>
<div id="what-is-the-weekly-cumulative-revenue-for-each-movie" class="section level2">
<h2>What is the weekly cumulative revenue for each movie?</h2>
<pre class="python"><code>plt.figure(figsize=(20,15))

g = sns.FacetGrid(star_wars_adjusted, col=&quot;trilogy&quot;, hue=&quot;movie&quot;, col_wrap=2, height=5)
g = g.map(plt.plot, &quot;Week&quot;, &quot;Adjusted Cumulative Revenue&quot;, marker=&quot;o&quot;)
g = g.add_legend().set_titles(&quot;{col_name}&quot;).set_xlabels(&quot;Weeks Since Release&quot;).set_ylabels(&quot;Cumulative Revenue ($ Millions)&quot;)

plt.subplots_adjust(top=0.90)
plt.suptitle(&#39;STAR WARS\nWeekly Cumulative Revenue (inflation-adjusted)&#39;, fontsize=16)
plt.figtext(0.9, 0.02, &quot;by: @eeysirhc&quot;, horizontalalignment=&quot;right&quot;)
plt.figtext(0.9, 0.01, &quot;source: Box Office Mojo&quot;, horizontalalignment=&quot;right&quot;)

plt.show()</code></pre>
<p><img src="/blog/2020-07-23-star-wars-exploring-lucas-vs-disney-era-ticket-sales_files/figure-html/unnamed-chunk-12-1.png" width="1174" /></p>
<blockquote>
<p>Note: “The Empire Strikes Back” (Lucas) has inaccurate data for weekly numbers</p>
</blockquote>
<p>Now this is something different:</p>
<ul>
<li>With the exception of “The Force Awakens”, all Disney era films do not make it past week 20</li>
<li>The Lucas original trilogy &amp; “The Phantom Menace” exhibits a gradual accumulation in revenue over time</li>
<li>The cumulative revenue for Disney movies (and the last two from the Lucas prequel) appear to flatten within the first month of release</li>
</ul>
<p>I suspect we might be onto something here.</p>
</div>
<div id="how-long-does-it-take-to-achieve-80-of-total-revenue" class="section level2">
<h2>How long does it take to achieve 80% of total revenue?</h2>
<pre class="python"><code># WEEKLY REVENUE PER MOVIE
star_wars_total = star_wars_adjusted.groupby([&#39;movie&#39;,&#39;Week&#39;]).agg({&#39;Adjusted Weekly Revenue&#39;: &#39;sum&#39;})

# WEEKLY % OF TOTAL
star_wars_pct = star_wars_total.groupby(level=0).apply(lambda x:
                                       100 * x / float(x.sum())).reset_index()

# WEEKLY CUMULATIVE % OF TOTAL CONTRIBUTION
star_wars_pct[&#39;cumulative_contribution&#39;] = star_wars_pct.groupby([&#39;movie&#39;])[&#39;Adjusted Weekly Revenue&#39;].cumsum()

# VISUALIZE 
plt.figure(figsize=(20,15))

p = sns.FacetGrid(star_wars_pct, col=&quot;movie&quot;, hue=&quot;movie&quot;, col_wrap=3, height=5)
p = p.map(plt.plot, &quot;Week&quot;, &quot;cumulative_contribution&quot;, marker=&quot;o&quot;)
p = p.add_legend().set_titles(&quot;{col_name}&quot;).set_xlabels(&quot;Weeks Since Release&quot;).set_ylabels(&quot;% of Total Contribution&quot;)

plt.subplots_adjust(top=0.90)
plt.suptitle(&#39;STAR WARS\nWeekly Revenue Contribution (inflation-adjusted)&#39;, fontsize=16)
plt.figtext(0.9, 0.02, &quot;by: @eeysirhc&quot;, horizontalalignment=&quot;right&quot;)
plt.figtext(0.9, 0.01, &quot;source: Box Office Mojo&quot;, horizontalalignment=&quot;right&quot;)

plt.show()</code></pre>
<p><img src="/blog/2020-07-23-star-wars-exploring-lucas-vs-disney-era-ticket-sales_files/figure-html/unnamed-chunk-13-1.png" width="1654" /></p>
<pre class="python"><code># FILTER CONTRIBUTION &gt; 80%
threshold = star_wars_pct[star_wars_pct[&#39;cumulative_contribution&#39;] &gt; 80]
threshold_parsed = threshold.loc[threshold.groupby(&#39;movie&#39;).cumulative_contribution.idxmin()]
threshold_parsed = threshold_parsed[[&#39;movie&#39;,&#39;Week&#39;,&#39;cumulative_contribution&#39;]].sort_values(&#39;Week&#39;).merge(star_wars_summary, how=&quot;left&quot;, on=&quot;movie&quot;)
threshold_parsed[[&#39;era&#39;,&#39;movie&#39;,&#39;Week&#39;,&#39;total_revenue&#39;]]</code></pre>
<pre><code>##        era                    movie  Week  total_revenue
## 0   Disney    The Rise of Skywalker     2     519.324162
## 1   Disney                Rogue One     3     559.850545
## 2   Disney                     Solo     3     219.539235
## 3   Disney        The Force Awakens     3    1005.975230
## 4   Disney            The Last Jedi     3     636.926279
## 5    Lucas     Revenuge of the Sith     4     501.957162
## 6    Lucas     Attack of the Clones     5     433.039987
## 7    Lucas       The Phantom Menace     7     642.104488
## 8    Lucas       Return of the Jedi    11     637.805882
## 9    Lucas  The Empire Strikes Back    11     358.851039
## 10   Lucas               A New Hope    15     609.842877</code></pre>
<p>This illustrates there is a clear distinction between the two Star Wars producers.</p>
<p>On average, Disney era movies generate 80% of their revenue within the first 2.8 weeks of release while Lucas takes 10 weeks (excludes “The Empire Strikes Back”).</p>
<p>A few follow-up questions quickly come to mind:</p>
<ul>
<li>How many movie theaters were there in the 1970s? 2000s? 2010s?</li>
<li>Have moviegoers been forced to travel to a few central locations (ex: strip malls) instead of being dispersed throughout a region?</li>
<li>How is Disney delivering their content to movie theaters?</li>
<li>If it’s digital, could this explain the steep vs gradual revenue generated over time because the film doesn’t need to be physically delivered to all theaters?</li>
<li>Has the movie industry evolved to the point where logistics and operations are now a science?</li>
</ul>
<p>This definitely warrants further exploration and I encourage the reader (or movie enthusiast) to take this and run with it.</p>
<p>If you found this article useful or interesting then please do not hesitate to share with others!</p>
</div>
