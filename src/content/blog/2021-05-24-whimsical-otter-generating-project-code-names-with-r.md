---
title: "Whimsical Otter: generating project code names with R"
author: Christopher Yee
date: 2021-05-24T00:00:00.000Z
categories:
  - Miscellaneous
legacyHtml: true
---

<p>I love assigning project code names.</p>
<p>However, after a certain point the increase in projects decrease the amount of time I am able to commit to assigning a meaningful code name to each one. I needed something more scalable that I could quickly use and revisit later if the idea or prototype had any legs to stand on.</p>
<p>Why spend all that time on something if it would never see the light of day?</p>
<p>There is a nifty <a href="https://twitter.com/search?q=%23rstats&amp;src=typed_query">#rstats</a> package called <a href="https://cran.r-project.org/web/packages/codename/index.html">{codename}</a> which I had a lot of fun using.</p>
<blockquote class="twitter-tweet">
<p lang="en" dir="ltr">
The first result from downloading and using the <a href="https://twitter.com/hashtag/rstats?src=hash&amp;ref_src=twsrc%5Etfw">#rstats</a> {codename} package: <a href="https://twitter.com/hashtag/shitbrownautumn?src=hash&amp;ref_src=twsrc%5Etfw">#shitbrownautumn</a><br><br>NSFW but now I <em>have</em> to use it for something… <a href="https://t.co/nqtKgZx14I">pic.twitter.com/nqtKgZx14I</a>
</p>
— Christopher Yee (<span class="citation">@Eeysirhc</span>) <a href="https://twitter.com/Eeysirhc/status/1384934285287772160?ref_src=twsrc%5Etfw">April 21, 2021</a>
</blockquote>
<script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>
<p>This can get you started but I wanted something more expressive and customizable.</p>
<blockquote>
<p>In hindsight I totally should’ve named this article “shit brown autumn”…</p>
</blockquote>
<p>In this quick walkthrough I will show how you can generate your own project code name by using the <a href="https://www.r-project.org/">R statistical computing language</a>.</p>
<div id="load-packages" class="section level2">
<h2>Load packages</h2>
<pre class="r"><code>library(tidyverse)
library(rcorpora)</code></pre>
<p>We will rely on the <a href="https://cran.r-project.org/web/packages/rcorpora/index.html">{rcorpora}</a> library which is a “collection of small text corpora of interesting data.”</p>
<p>Below highlights a sample of what is available:</p>
<pre class="r"><code>corpora() %&gt;% head(30)</code></pre>
<pre><code>##  [1] &quot;animals/birds_antarctica&quot;      &quot;animals/birds_north_america&quot;  
##  [3] &quot;animals/cats&quot;                  &quot;animals/collateral_adjectives&quot;
##  [5] &quot;animals/common&quot;                &quot;animals/dinosaurs&quot;            
##  [7] &quot;animals/dog_names&quot;             &quot;animals/dogs&quot;                 
##  [9] &quot;animals/donkeys&quot;               &quot;animals/horses&quot;               
## [11] &quot;animals/ponies&quot;                &quot;archetypes/artifact&quot;          
## [13] &quot;archetypes/character&quot;          &quot;archetypes/event&quot;             
## [15] &quot;archetypes/setting&quot;            &quot;architecture/passages&quot;        
## [17] &quot;architecture/rooms&quot;            &quot;art/isms&quot;                     
## [19] &quot;colors/crayola&quot;                &quot;colors/dulux&quot;                 
## [21] &quot;colors/google_material_colors&quot; &quot;colors/paints&quot;                
## [23] &quot;colors/palettes&quot;               &quot;colors/web_colors&quot;            
## [25] &quot;colors/xkcd&quot;                   &quot;corporations/cars&quot;            
## [27] &quot;corporations/djia&quot;             &quot;corporations/fortune500&quot;      
## [29] &quot;corporations/industries&quot;       &quot;corporations/nasdaq&quot;</code></pre>
</div>
<div id="create-dictionary" class="section level2">
<h2>Create dictionary</h2>
<p>The {rcorpora} package has over 290 datasets but we’ll use three of them for this simple guide: <em>moods</em>, <em>colors</em>, and <em>animals</em>.</p>
<pre class="r"><code>moods &lt;- corpora(&quot;humans/moods&quot;) %&gt;% 
  as_tibble() %&gt;% 
  select(mood = moods)

colors &lt;- corpora(&quot;colors/web_colors&quot;)$colors$color %&gt;% 
  as_tibble() %&gt;% 
  rename(color = value)

animals &lt;- corpora(&quot;animals/common&quot;) %&gt;% 
  as_tibble() %&gt;% 
  rename(animal = animals)</code></pre>
</div>
<div id="define-function" class="section level2">
<h2>Define function</h2>
<p>What we want to do next is to create a function which:</p>
<ul>
<li>Accepts a numerical value on how many code names we want generated</li>
<li>Pulls out a random value from each one of our dictionaries (moods, colors, animals)</li>
<li>Merges them together and spits out the final list of code names</li>
</ul>
<p>Let’s call our function “whimsical otter” since it was the designated code name for this article when I was first writing it:</p>
<pre class="r"><code>whimsical_otter &lt;- function(n){
  
  m &lt;- moods %&gt;% sample_n(n)
  c &lt;- colors %&gt;% sample_n(n)
  a &lt;- animals %&gt;% sample_n(n)
  
  df &lt;- cbind(m, c, a) %&gt;% 
    mutate(codename = paste(mood, color, animal),
           codename = str_to_lower(codename)) %&gt;% 
    select(codename)
  
  return(df)
  
}</code></pre>
<p>Now, let’s make sure it works by having it generate 20 project code names:</p>
<pre class="r"><code>whimsical_otter(20)</code></pre>
<pre><code>##                            codename
## 1         gullible midnightblue hog
## 2           apprehensive olive boar
## 3   energized darkgoldenrod wildcat
## 4                gentle gold donkey
## 5           vengeful purple giraffe
## 6        excluded indigo  wolverine
## 7   insensitive powderblue elephant
## 8   welcoming mediumslateblue moose
## 9         protected rosybrown skunk
## 10            reassured snow jaguar
## 11      passionate goldenrod iguana
## 12            harmonious sienna ape
## 13 insignificant darkorchid cheetah
## 14         secure saddlebrown tapir
## 15   disturbed forestgreen antelope
## 16           super papayawhip dingo
## 17             bewildered beige cat
## 18           accepted cadetblue cow
## 19        silly lightsalmon opossum
## 20         guarded chocolate turtle</code></pre>
<p>This looks good to me. :)</p>
</div>
