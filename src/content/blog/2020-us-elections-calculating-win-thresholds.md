---
title: "2020 US Elections: calculating win thresholds"
author: Christopher Yee
date: 2020-11-06T00:00:00.000Z
categories:
  - Miscellaneous
legacyHtml: true
---

<p>The <a href="https://www.cnn.com/election/2020/results/president">2020 US presidential election</a> is coming down to the wire and I thought it would be fun to share how I calculate the answer to the following question:</p>
<blockquote>
<p>What is the distribution of the remaining ballots that Biden/Trump needs to win the electoral college votes for a given state?</p>
</blockquote>
<p>If we join this data point with Biden vs Trump mail-in ballot rates, or any other information for that matter, then it returns a fairly decent estimate on how thin/wide the margins will be for the US presidential race.</p>
<p>Also, this was helpful for me because it offers an idea when it becomes statistically improbable to beat the other candidate. This is how states like California can make an early call even if 100% of the votes have not been processed.</p>
<p>For the below we’ll be using the <a href="https://www.r-project.org/">R statistical programming language</a>.</p>
<div id="define-function" class="section level2">
<h2>Define function</h2>
<pre class="r"><code>library(dplyr)

election_threshold &lt;- function(state, biden, trump, pct_count){

  # CURRENT VOTE COUNT DIFFERENCE
  spread &lt;- biden - trump  
  
  # TOTAL VOTES WAITING TO BE PROCESSED
  remaining &lt;- (biden + trump) * (1 - pct_count)
  
  # WIN RATE THRESHOLDS
  pct_ranges &lt;- seq(0.00, 1.00, 0.01)
  
  # BIDEN VOTE DISTRIBUTION
  biden_distro &lt;- remaining * pct_ranges
  biden_votes &lt;- biden + biden_distro
  
  # TRUMP VOTE DISTRUBTION
  trump_distro &lt;- remaining * rev(pct_ranges)
  trump_votes &lt;- trump + trump_distro
  
  # JOIN DATA AND IDENTIFY MINIMUM WIN THRESHOLD
  df &lt;- tibble(pct_ranges, biden_votes, trump_votes) %&gt;% 
    mutate(diff = biden_votes - trump_votes) %&gt;% 
    filter(diff &gt; 0) %&gt;% 
    head(1) %&gt;% 
    pull(pct_ranges)
  
  # FORMAT FROM DECIMAL TO 100%
  pct_distro_win &lt;- df * 100
  
  paste0(state, &quot;: need &quot;, pct_distro_win, 
         &quot;% win threshold with a current spread of &quot;, 
         spread, &quot; votes&quot;)
}</code></pre>
</div>
<div id="application" class="section level2">
<h2>Application</h2>
<p>Let’s take our California example and plug in the Nov 5th numbers for Biden and Trump respectively at 66% reporting completion:</p>
<pre class="r"><code>election_threshold(&quot;CA&quot;, 7910112, 3986276, 0.66)</code></pre>
<pre><code>## [1] &quot;CA: need 2% win threshold with a current spread of 3923836 votes&quot;</code></pre>
<p>What this means for Biden is he would need 2 out of every 100 votes from the remaining ballots to <strong>barely</strong> win California. That is a very high bar for Trump to surpass (he needs 98 out of 100) and with the state being a Democratic stronghold it would be nearly impossible for Biden to lose.</p>
<p>Now we’ll try a battleground state like Pennsylvania.</p>
<p>When I ran this formula on Nov 5th, Pennsylvania was leaning Republican, had a 89% reporting completion, and Biden needed 69% of the votes to win. With news sources claiming the majority being mail-in ballots and skewed more than 80% to Biden, I was fairly confident the state would flip blue overnight - <a href="https://www.cbsnews.com/live-updates/2020-election-live-updates-2020-11-06/">which it certainly did</a>!</p>
<p>Here is what that minimum win rate would look like now using Nov 6th data:</p>
<pre class="r"><code>election_threshold(&quot;PA&quot;, 3316772, 3301849, 0.96)</code></pre>
<pre><code>## [1] &quot;PA: need 48% win threshold with a current spread of 14923 votes&quot;</code></pre>
<p>Thus, Pennsylvania now leans Democratic which means Trump would need <em>at the absolute minimum</em> more than half of the leftover count (52 votes for every 100) to win its electoral college votes. Although not statistically improbable, he has an uphill battle when considering the 96% reporting completion for the state so far, mail-in ballot rate, and the counties where the remaining votes were coming in from - historically Democratic suburbs.</p>
</div>
