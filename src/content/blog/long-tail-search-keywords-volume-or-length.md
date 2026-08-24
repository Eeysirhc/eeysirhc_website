---
title: "Long Tail Search Keywords: Volume or Length?"
author: Christopher Yee
date: 2019-05-20T00:00:00.000Z
categories:
  - Search Engine Optimization
legacyHtml: true
---

<p>I stumbled upon an interesting poll last week…</p>
<blockquote class="twitter-tweet" data-lang="en">
<p lang="en" dir="ltr">
SEO folks. When you reference “a long tail query” do you mean:<br><br>(Trying again - deleted last poll as I phrased it ambiguously. Sorry.)
</p>
— Will Critchlow (<span class="citation">@willcritchlow</span>) <a href="https://twitter.com/willcritchlow/status/1128314318271991808?ref_src=twsrc%5Etfw">May 14, 2019</a>
</blockquote>
<script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>
<p>…and was amazed by the sheer number of incorrect responses.</p>
<p>Ever the skeptic, I wanted to make sure this was a real phenomenon despite the 1.2K survey responses.</p>
<p>Using Monte Carlo simulation we find there is a 100% chance the polling differences between the three groups are statistically significant (see notes for conjugate priors).</p>
<p><img src="/blog/2019-05-20-long-tail-search-keywords-volume-or-length_files/figure-html/unnamed-chunk-2-1.png" width="672" /></p>
<p>However, I have yet to see hard evidence from any of the two dominant perspectives. The <em>many words in keyword</em> group use Google to find a bunch of images from the Cretaceous period of the internet. The <em>low volume query</em> bunch just finger wag and talk down to the (misinformed) majority.</p>
<p>This compels me to ask: regardless of your response, how would you present your point of view to visually replicate the theory of the long tail curve (logarithmic)?</p>
<p>With this post I intend to answer that question by using real world Google Search Console data from four websites with varying levels of organic search traffic. You can also play with the anonymized dataset <a href="https://github.com/Eeysirhc/r_gsc_project/blob/master/gsc_anonymized_keywords.csv">here</a>.</p>
<div id="long-tail-many-words-in-query" class="section level2">
<h2>Long tail: many words in query</h2>
<p>This cohort states there is a linear relationship between the length of the keyword and search volume.</p>
<p>Thus, a 1-word search query will have more search volume than a 2-word search query; a 2-word search query will have more volume than a 3-word search query; and so on and so on.</p>
<p>If I were to take that definition we can then visualize it as the following:</p>
<p><img src="/blog/2019-05-20-long-tail-search-keywords-volume-or-length_files/figure-html/unnamed-chunk-3-1.png" width="672" /></p>
<p>Odd - this does not look like the long tail demand curve we have come to know and love.</p>
<p>Perhaps what we want is the total count in each query length bucket rather than actual search volume?</p>
<p><img src="/blog/2019-05-20-long-tail-search-keywords-volume-or-length_files/figure-html/unnamed-chunk-4-1.png" width="672" /></p>
<p>Not even close.</p>
</div>
<div id="long-tail-low-volume-query" class="section level2">
<h2>Long tail: low volume query</h2>
<p>Here’s the <a href="https://en.wikipedia.org/wiki/Long_tail">wikipedia</a> definition:</p>
<blockquote>
<p>…a long tail of some distributions of numbers is the portion of the distribution having a large number of occurrences far from the “head” or central part of the distribution. The distribution could involve popularities, random numbers of occurrences of events with various probabilities, etc…</p>
</blockquote>
<p>This can be put into practice by taking every keyword then sort by descending order based on total clicks (a.k.a. popluarity). Afterwards, we can use the cumulative distribution function for each keyword per website to illustrate the power law in action (80% of traffic comes from 20% of the keywords).</p>
<p><img src="/blog/2019-05-20-long-tail-search-keywords-volume-or-length_files/figure-html/unnamed-chunk-5-1.png" width="672" /></p>
<p>Winner winner chicken dinner.</p>
</div>
<div id="tldr" class="section level2">
<h2>tl;dr</h2>
<p>The long tail is defined by search query volume.</p>
</div>
<div id="bonus" class="section level2">
<h2>Bonus</h2>
<p>And of course, this wouldn’t be a data visualization blog post if I wasn’t able to show clicks and keyword length on the same logarithmic chart ;]</p>
<p><img src="/blog/2019-05-20-long-tail-search-keywords-volume-or-length_files/figure-html/unnamed-chunk-6-1.png" width="672" /></p>
</div>
<div id="notes" class="section level2">
<h2>Notes</h2>
<p>I used a weak prior with the assumption that most respondents would choose the correct answer:</p>
<ul>
<li><em>Low volume query</em> with Beta(14,6)</li>
<li><em>Many words query</em> with Beta(7,13)</li>
<li><em>Something else</em> with Beta(1,19)</li>
</ul>
<p>Example of what our simulation would look like with 100 responses:
<img src="/blog/2019-05-20-long-tail-search-keywords-volume-or-length_files/figure-html/unnamed-chunk-7-1.png" width="672" /></p>
<p>Probability <em>many words in query</em> is greater than <em>low volume query</em> cohort (%):</p>
<pre><code>## [1] 69.946</code></pre>
<div id="soapbox" class="section level3">
<h3>Soapbox</h3>
<p>What this means to me is the industry is still plagued by bad advice where popularity (via the conference circuit, twitter, etc.) equates to domain knowledge. We have “leaders” who hear a few <a href="https://twitter.com/Eeysirhc/status/1079876113273212928">fancy words</a> then <a href="https://twitter.com/Eeysirhc/status/293415917633810432">bastardize</a> the meaning without fully <a href="https://twitter.com/randfish/status/1128921327362924545">understanding the concepts</a>. Any critique is immediately shut down.</p>
<p>On the other side of the aisle are the very enthusiastic newcomers who want to learn everything. However, misinformation and mistakes continue to linger in the annals of the search results which trickle down to the next generation of SEO. They take in all information as gospel…never questioning or thinking critically.</p>
<p>I don’t know what the appropriate solution is but it’s worth mentioning here so we can at least hold ourselves to a higher standard - elevating everyone else in the process.</p>
</div>
</div>
