---
title: Classifying keywords with the fuzzyjoin R package
author: Christopher Yee
date: 2019-07-19T00:00:00.000Z
categories:
  - Search Engine Optimization
legacyHtml: true
---

<script src="/rmarkdown-libs/kePrint/kePrint.js"></script>
<link href="/rmarkdown-libs/lightable/lightable.css" rel="stylesheet" />


<p>A few months ago I tweeted a complex (and tedious) Excel formula on how to classify keywords:</p>
<blockquote class="twitter-tweet" data-lang="en">
<p lang="en" dir="ltr">
<em>For the <a href="https://twitter.com/hashtag/seo?src=hash&amp;ref_src=twsrc%5Etfw">#seo</a> who insists on completing their keyword/intent research in excel</em><br><br>Philosophy: keyword intent is not absolute so it won't fall neatly into an assigned bucket. For this reason a keyword can live under multiple conversion funnels since we can't be 100% certain. <a href="https://t.co/JcTl9P11mC">pic.twitter.com/JcTl9P11mC</a>
</p>
— Christopher Yee (<span class="citation">@Eeysirhc</span>) <a href="https://twitter.com/Eeysirhc/status/1121093402685100034?ref_src=twsrc%5Etfw">April 24, 2019</a>
</blockquote>
<script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>
<p>I then ended it with:</p>
<blockquote class="twitter-tweet" data-lang="en">
<p lang="en" dir="ltr">
Notes<br>1) This will probably crap out after 30k keywords (solve: copy+paste values only)<br>2) You can supplement with GSC CTR data or SEM conversion rates (separate workflow)<br>3) Consider ditching excel for R/Python in the future (<a href="https://t.co/GoiyfAiFYN">https://t.co/GoiyfAiFYN</a>)
</p>
— Christopher Yee (<span class="citation">@Eeysirhc</span>) <a href="https://twitter.com/Eeysirhc/status/1121093527218221056?ref_src=twsrc%5Etfw">April 24, 2019</a>
</blockquote>
<script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>
<p>In hindsight the third comment could be interpreted as “gud luk lulz!”</p>
<p>For this walkthrough we’ll use the {fuzzyjoin} <a href="https://twitter.com/search?q=%23rstats&amp;src=tyah">#rstats</a> package to replicate the aforementioned Excel method. In a future post we’ll build a neural net instead to achieve this for 1M+ keywords.</p>
<div id="load-packages" class="section level2">
<h2>Load packages</h2>
<pre class="r"><code>library(tidyverse)</code></pre>
</div>
<div id="download-data" class="section level2">
<h2>Download data</h2>
<pre class="r"><code>df &lt;- read_csv(&quot;https://raw.githubusercontent.com/Eeysirhc/random_datasets/master/keywords_digital_marketing.csv&quot;)</code></pre>
</div>
<div id="inspect-the-data" class="section level2">
<h2>Inspect the data</h2>
<pre class="r"><code>df</code></pre>
<pre><code>## # A tibble: 29 x 1
##    Keyword                            
##    &lt;chr&gt;                              
##  1 digital marketing agency           
##  2 what is digital marketing          
##  3 digital marketing jobs             
##  4 digital marketing salary           
##  5 digital marketing manager          
##  6 digital marketing course           
##  7 digital marketing strategy         
##  8 digital marketing services         
##  9 digital marketing specialist salary
## 10 digital marketing certificate      
## # … with 19 more rows</code></pre>
</div>
<div id="introducing-fuzzyjoin" class="section level2">
<h2>Introducing {fuzzyjoin}</h2>
<p><a href="https://cran.r-project.org/web/packages/fuzzyjoin/README.html">Fuzzyjoin</a> is an amazing package <em>“that allows matching not just on values that match between columns, but on inexact matching.”</em></p>
<p>This is exactly what we need to identify and match keyword strings together so let’s first load the package.</p>
<pre class="r"><code># install.packages(&quot;fuzzyjoin&quot;) 
library(fuzzyjoin)</code></pre>
<p>To understand how this works we’ll start small by building out the <em>consideration</em> identifier segment.</p>
<pre class="r"><code>consideration &lt;- as_tibble(c(&quot;what is&quot;, &quot;blog&quot;, &quot;specialist&quot;, 
                             &quot;near me&quot;, &quot;agency&quot;, &quot;compan&quot;, 
                             &quot;service&quot;, &quot;example&quot;)) %&gt;% 
  rename(consideration = value)</code></pre>
<p>Then we (fuzzy) match the two dataframes with the <strong>regex_left_join</strong> function to produce the following result:</p>
<pre class="r"><code>regex_left_join(df, consideration, by = c(&quot;Keyword&quot; = &quot;consideration&quot;)) %&gt;% 
  replace(., is.na(.), &quot;-&quot;) # REPLACE NA VALUES</code></pre>
<pre><code>## # A tibble: 29 x 2
##    Keyword                             consideration
##    &lt;chr&gt;                               &lt;chr&gt;        
##  1 digital marketing agency            agency       
##  2 what is digital marketing           what is      
##  3 digital marketing jobs              -            
##  4 digital marketing salary            -            
##  5 digital marketing manager           -            
##  6 digital marketing course            -            
##  7 digital marketing strategy          -            
##  8 digital marketing services          service      
##  9 digital marketing specialist salary specialist   
## 10 digital marketing certificate       -            
## # … with 19 more rows</code></pre>
<p>Not bad - we were able to assign each keyword to the respective <em>consideration</em> segment while ignoring those that do not apply.</p>
<p>Now let’s combine everything for the other categories…</p>
<pre class="r"><code># TRANSACTIONAL
transactional &lt;- as_tibble(c(&quot;agency&quot;, &quot;compan&quot;, &quot;consult&quot;, 
                             &quot;service&quot;)) %&gt;%
  rename(transactional = value)

# EVALUATION
evaluation &lt;- as_tibble(c(&quot;blog&quot;, &quot;consult&quot;, &quot;agency&quot;, 
                          &quot;compan&quot;, &quot;service&quot;, &quot;example&quot;)) %&gt;% 
  rename(evaluation = value)

# CONSIDERATION
consideration &lt;- as_tibble(c(&quot;what is&quot;, &quot;blog&quot;, &quot;specialist&quot;, 
                             &quot;near me&quot;, &quot;agency&quot;, &quot;compan&quot;, 
                             &quot;service&quot;, &quot;example&quot;, &quot;strategy&quot;)) %&gt;% 
  rename(consideration = value)

# AWARENESS
awareness &lt;- as_tibble(c(&quot;what is&quot;, &quot;tool&quot;, &quot;definition&quot;, 
                         &quot;channel&quot;, &quot;near me&quot;, &quot;blog&quot;, 
                         &quot;course&quot;, &quot;new&quot;, &quot;trend&quot;, &quot;tip&quot;,
                         &quot;strategy&quot;)) %&gt;% 
  rename(awareness = value)

# OUT OF FUNNEL
out_of_funnel &lt;- as_tibble(c(&quot;degree&quot;, &quot;institute&quot;, &quot;course&quot;, 
                             &quot;certif&quot;, &quot;skill&quot;, &quot;for dummi&quot;, 
                             &quot;training&quot;, &quot;quote&quot;, &quot;job&quot;, 
                             &quot;salary&quot;, &quot;intern&quot;, &quot;manager&quot;, 
                             &quot;resume&quot;, &quot;analyst&quot;, &quot;strategist&quot;, 
                             &quot;director&quot;, &quot;specialist&quot;)) %&gt;% 
  rename(out_of_funnel = value)</code></pre>
<p>And finally match them with the keywords dataset…</p>
<pre class="r"><code>df_parsed &lt;- regex_left_join(df, transactional, by = c(&quot;Keyword&quot; = &quot;transactional&quot;)) %&gt;% 
  regex_left_join(evaluation, by = c(&quot;Keyword&quot; = &quot;evaluation&quot;)) %&gt;% 
  regex_left_join(consideration, by = c(&quot;Keyword&quot; = &quot;consideration&quot;)) %&gt;% 
  regex_left_join(awareness, by = c(&quot;Keyword&quot; = &quot;awareness&quot;)) %&gt;% 
  regex_left_join(out_of_funnel, by = c(&quot;Keyword&quot; = &quot;out_of_funnel&quot;)) %&gt;% 
  replace(., is.na(.), &quot;-&quot;) %&gt;% # REPLACE NA VALUES
  head(10) # FILTER ON FIRST 10</code></pre>
<p><em>Step 5)</em> Win.</p>
<table class="table table-striped table-hover table-condensed table-responsive" style="font-size: 12px; width: auto !important; margin-left: auto; margin-right: auto;">
<thead>
<tr>
<th style="text-align:left;position: sticky; top:0; background-color: #FFFFFF;">
Keyword
</th>
<th style="text-align:left;position: sticky; top:0; background-color: #FFFFFF;">
transactional
</th>
<th style="text-align:left;position: sticky; top:0; background-color: #FFFFFF;">
evaluation
</th>
<th style="text-align:left;position: sticky; top:0; background-color: #FFFFFF;">
consideration
</th>
<th style="text-align:left;position: sticky; top:0; background-color: #FFFFFF;">
awareness
</th>
<th style="text-align:left;position: sticky; top:0; background-color: #FFFFFF;">
out_of_funnel
</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:left;">
digital marketing agency
</td>
<td style="text-align:left;">
agency
</td>
<td style="text-align:left;">
agency
</td>
<td style="text-align:left;">
agency
</td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
</tr>
<tr>
<td style="text-align:left;">
what is digital marketing
</td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
what is
</td>
<td style="text-align:left;">
what is
</td>
<td style="text-align:left;">
<ul>
<li></td>
</tr>
<tr>
<td style="text-align:left;">
digital marketing jobs
</td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
job
</td>
</tr>
<tr>
<td style="text-align:left;">
digital marketing salary
</td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
salary
</td>
</tr>
<tr>
<td style="text-align:left;">
digital marketing manager
</td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
manager
</td>
</tr>
<tr>
<td style="text-align:left;">
digital marketing course
</td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
course
</td>
<td style="text-align:left;">
course
</td>
</tr>
<tr>
<td style="text-align:left;">
digital marketing strategy
</td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
strategy
</td>
<td style="text-align:left;">
strategy
</td>
<td style="text-align:left;">
<ul>
<li></td>
</tr>
<tr>
<td style="text-align:left;">
digital marketing services
</td>
<td style="text-align:left;">
service
</td>
<td style="text-align:left;">
service
</td>
<td style="text-align:left;">
service
</td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
</tr>
<tr>
<td style="text-align:left;">
digital marketing specialist salary
</td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
specialist
</td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
salary
</td>
</tr>
<tr>
<td style="text-align:left;">
digital marketing specialist salary
</td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
specialist
</td>
<td style="text-align:left;">
<ul>
<li></td>
<td style="text-align:left;">
specialist
</td>
</tr>
</tbody>
</table></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul></li>
</ul>
</div>
<div id="wrapping-up" class="section level2">
<h2>Wrapping Up</h2>
<p>What I love about this is the reproducibility and speed.</p>
<p>Although Excel did the job for me in the past when I needed it, the most frustrating thing was the cognitive load to get the lengthy array formula correct. It was (and still is) prone to error every time I had to 1) add new keyword identifiers or 2) wanted to expand the number of categories.</p>
<p>Transitioning to R has saved me countless headaches where I can just write, reuse or edit a few lines of code.</p>
<p>I hope this example using the {fuzzyjoin} package will help your keyword research workflow as much as it has helped mine!</p>
</div>
