---
title: Mining Google Trends data with R
author: Christopher Yee
date: 2019-06-28T00:00:00.000Z
categories:
  - Data Visualization
legacyHtml: true
---

<p><a href="https://trends.google.com/trends/?geo=US">Google Trends</a> is great for understanding relative search popularity for a given keyword or phrase. However, if we wanted to explore the topics some more it is quite clunky to retrieve that data within the web interface.</p>
<p>Enter the <strong>gtrendsR</strong> package for <a href="https://twitter.com/search?q=%23rstats&amp;src=tyah">#rstats</a> and what better way to demonstrate how this works than by pulling search popularity for <em>ramen</em>, <em>pho</em>, and <em>spaghetti</em> (hot on the heels of my last article about <a href="https://www.christopheryee.org/blog/tidytuesday-ramen-ratings/">ramen ratings</a>)!</p>
<div id="load-packages" class="section level2">
<h2>Load packages</h2>
<pre class="r"><code>library(tidyverse)
library(lubridate)
library(gtrendsR)</code></pre>
</div>
<div id="extract-google-trends-data" class="section level2">
<h2>Extract Google Trends data</h2>
<p>Maximum of five keywords at a time and let’s focus only on US search interest.</p>
<pre class="r"><code>food &lt;- gtrends(c(&quot;ramen&quot;, &quot;pho&quot;, &quot;spaghetti&quot;), 
               geo = c(&quot;US&quot;))</code></pre>
</div>
<div id="clean-up-our-dataframe" class="section level2">
<h2>Clean up our dataframe</h2>
<pre class="r"><code>food_timeseries &lt;- as_tibble(food$interest_over_time) %&gt;% 
  mutate(date = ymd(date)) %&gt;% # CONVERT DATE FORMAT
  filter(date &lt; Sys.Date() - 7) # REMOVE &quot;NOISY&quot; DATA FROM LAST SEVEN DAYS</code></pre>
</div>
<div id="quick-peek-at-data" class="section level2">
<h2>Quick peek at data</h2>
<pre class="r"><code>food_timeseries</code></pre>
<pre><code>## # A tibble: 780 x 7
##    date        hits keyword geo   time      gprop category
##    &lt;date&gt;     &lt;int&gt; &lt;chr&gt;   &lt;chr&gt; &lt;chr&gt;     &lt;chr&gt;    &lt;int&gt;
##  1 2016-02-07    15 ramen   US    today+5-y web          0
##  2 2016-02-14    16 ramen   US    today+5-y web          0
##  3 2016-02-21    16 ramen   US    today+5-y web          0
##  4 2016-02-28    16 ramen   US    today+5-y web          0
##  5 2016-03-06    16 ramen   US    today+5-y web          0
##  6 2016-03-13    15 ramen   US    today+5-y web          0
##  7 2016-03-20    17 ramen   US    today+5-y web          0
##  8 2016-03-27    16 ramen   US    today+5-y web          0
##  9 2016-04-03    17 ramen   US    today+5-y web          0
## 10 2016-04-10    17 ramen   US    today+5-y web          0
## # … with 770 more rows</code></pre>
</div>
<div id="graph-interest-over-time" class="section level2">
<h2>Graph interest over time</h2>
<pre class="r"><code>food_timeseries %&gt;% 
  ggplot() +
  geom_line(aes(date, hits, color = keyword), size = 1) +
  scale_y_continuous(limits = c(0, 100)) +
  scale_color_brewer(palette = &#39;Set2&#39;) +
  theme_bw() +
  labs(x = NULL,
       y = &quot;Relative Search Interest&quot;,
       color = NULL,
       title = &quot;Google Trends: interest over time (US)&quot;) </code></pre>
<p><img src="/images/gtrends-graph.png" /></p>
<p>It looks like <em>ramen</em> has picked up traction over the last five years and even surpassed <em>spaghetti</em> popularity earlier this year.</p>
<p>I wonder what that will look like a year from now? We’ll look to using the prophet package from Facebook to forecast future popularity.</p>
</div>
<div id="forecasting-relative-search-popularity" class="section level1">
<h1>Forecasting relative search popularity</h1>
<div id="load-packages-1" class="section level2">
<h2>Load packages</h2>
<pre class="r"><code>library(prophet)</code></pre>
</div>
<div id="prepare-the-data" class="section level2">
<h2>Prepare the data</h2>
<p>Let’s see how we do for <em>ramen</em> search popularity.</p>
<pre class="r"><code>ramen_timeseries &lt;- food_timeseries %&gt;% 
  filter(keyword == &#39;ramen&#39;) %&gt;% 
  select(date, hits) %&gt;% 
  mutate(date = ymd(date)) %&gt;% 
  rename(ds = date, y = hits) %&gt;% # CONVERT COLUMN HEADERS FOR PROPHET
  arrange(ds) # ARRANGE BY DATE</code></pre>
</div>
<div id="build-the-model" class="section level2">
<h2>Build the model</h2>
<pre class="r"><code>ramen_m &lt;- prophet(ramen_timeseries)
ramen_future &lt;- make_future_dataframe(ramen_m, periods = 365) # PREDICT 365 DAYS
ramen_ftdata &lt;- as_tibble(predict(ramen_m, ramen_future))</code></pre>
</div>
<div id="combine-forecast-with-actuals" class="section level2">
<h2>Combine forecast with actuals</h2>
<pre class="r"><code>ramen_forecast &lt;- ramen_ftdata %&gt;% 
  mutate(ds = ymd(ds),
         segment = case_when(ds &gt; Sys.Date()-7 ~ &#39;forecast&#39;,
                             TRUE ~ &#39;actual&#39;), # SEGMENT ACTUAL VS FORECAST DATA
         keyword = paste0(&quot;ramen&quot;)) %&gt;% 
  select(ds, segment, yhat_lower, yhat, yhat_upper, keyword) %&gt;% 
  left_join(ramen_timeseries) # JOIN ACTUAL DATA</code></pre>
</div>
<div id="plot-forecasting-results" class="section level2">
<h2>Plot forecasting results</h2>
<pre class="r"><code>ramen_forecast %&gt;% 
  rename(date = ds,
         actual = y) %&gt;% 
  ggplot() +
  geom_line(aes(date, actual)) + # PLOT ACTUALS DATA
  geom_point(data = subset(ramen_forecast, segment == &#39;forecast&#39;),
            aes(ds, yhat), color = &#39;salmon&#39;, size = 0.1) + # PLOT PREDICTION DATA
  geom_ribbon(data = subset(ramen_forecast, segment == &#39;forecast&#39;),
            aes(ds, ymin = yhat_lower, ymax = yhat_upper), 
            fill = &#39;salmon&#39;, alpha = 0.3) + # SHADE PREDICTION DATA REGION
  scale_y_continuous(limits = c(0,100)) +
  theme_bw() +
  labs(x = NULL, y = &quot;Relative Search Interest&quot;,
       title = &quot;Google Trends: interest over time for \&quot;ramen\&quot; (US)&quot;)</code></pre>
<p><img src="/images/gtrends-ramen.png" /></p>
<p>The chart above doesn’t look too bad however this is relative search popularity so we need to compare the prediction with <em>pho</em> and <em>spaghetti</em> as well.</p>
<pre class="r"><code># FUTURE NOTE: REFACTOR FOR DRY PRINCIPLES

# BUILD FORECASTING MODEL FOR PHO
pho_timeseries &lt;- food_timeseries %&gt;% 
  filter(keyword == &#39;pho&#39;) %&gt;% 
  select(date, hits) %&gt;% 
  mutate(date = ymd(date)) %&gt;% 
  rename(ds = date, y = hits) %&gt;% 
  arrange(ds)

pho_m &lt;- prophet(pho_timeseries)
pho_future &lt;- make_future_dataframe(pho_m, periods = 365)
pho_ftdata &lt;- as_tibble(predict(pho_m, pho_future))

pho_forecast &lt;- pho_ftdata %&gt;% 
  mutate(ds = ymd(ds),
         segment = case_when(ds &gt; Sys.Date()-7 ~ &#39;forecast&#39;,
                             TRUE ~ &#39;actual&#39;),
         keyword = paste0(&quot;pho&quot;)) %&gt;% 
  select(ds, segment, yhat_lower, yhat, yhat_upper, keyword) %&gt;% 
  left_join(pho_timeseries)

# BUILD FORECASTING MODEL FOR SPAGHETTI
spaghetti_timeseries &lt;- food_timeseries %&gt;% 
  filter(keyword == &#39;spaghetti&#39;) %&gt;% 
  select(date, hits) %&gt;% 
  mutate(date = ymd(date)) %&gt;% 
  rename(ds = date, y = hits) %&gt;% 
  arrange(ds)

spaghetti_m &lt;- prophet(spaghetti_timeseries)
spaghetti_future &lt;- make_future_dataframe(spaghetti_m, periods = 365)
spaghetti_ftdata &lt;- as_tibble(predict(spaghetti_m, spaghetti_future))

spaghetti_forecast &lt;- spaghetti_ftdata %&gt;% 
  mutate(ds = ymd(ds),
         segment = case_when(ds &gt; Sys.Date()-7 ~ &#39;forecast&#39;,
                             TRUE ~ &#39;actual&#39;),
         keyword = paste0(&quot;spaghetti&quot;)) %&gt;% 
  select(ds, segment, yhat_lower, yhat, yhat_upper, keyword) %&gt;% 
  left_join(spaghetti_timeseries)

# COMBINE ALL MODELS
keyword_forecast &lt;- rbind(ramen_forecast, pho_forecast, spaghetti_forecast) %&gt;% 
  rename(date = ds, actual = y)</code></pre>
</div>
<div id="final-plot" class="section level2">
<h2>Final plot</h2>
<pre class="r"><code>keyword_forecast %&gt;% 
  ggplot() +
  geom_line(aes(date, actual, color = keyword), size = 1) +
  geom_ribbon(data = subset(keyword_forecast, segment == &#39;forecast&#39;),
              aes(date, ymin = yhat_lower, ymax = yhat_upper, fill = keyword), 
            alpha = 0.3) +
  geom_point(data = subset(keyword_forecast, segment == &#39;forecast&#39;),
             aes(date, yhat, color = keyword), size = 0.1) +
  scale_y_continuous(limits = c(0,100)) +
  scale_color_brewer(palette = &#39;Set2&#39;) +
  scale_fill_brewer(palette = &#39;Set2&#39;) +
  theme_bw() +
  labs(x = NULL, y = &quot;Relative Search Interest&quot;,
       title = &quot;Google Trends: interest over time (US)&quot;) </code></pre>
<p><img src="/images/gtrends-forecast.png" /></p>
<p>One year from now we should expect to see <em>ramen</em> at the top followed by <em>pho</em> and <em>spaghetti</em> fighting for a close second in terms of relative search interest.</p>
</div>
</div>
<div id="text-mining-related-queries" class="section level1">
<h1>Text mining related queries</h1>
<p>The other awesome functionality provided by the gtrendsR package is pulling top &amp; rising queries for each topic.</p>
<p>Here’s a sample result for <em>pho</em>:</p>
<pre class="r"><code>food_related &lt;- as_tibble(food$related_queries)

food_related %&gt;% 
  filter(keyword == &#39;pho&#39;)</code></pre>
<pre><code>## # A tibble: 50 x 6
##    subject related_queries value          geo   keyword category
##    &lt;chr&gt;   &lt;chr&gt;           &lt;chr&gt;          &lt;chr&gt; &lt;chr&gt;      &lt;int&gt;
##  1 100     top             pho near me    US    pho            0
##  2 49      top             pho menu       US    pho            0
##  3 28      top             pho restaurant US    pho            0
##  4 26      top             pho food       US    pho            0
##  5 23      top             pho saigon     US    pho            0
##  6 21      top             vietnamese     US    pho            0
##  7 20      top             vietnamese pho US    pho            0
##  8 19      top             pho soup       US    pho            0
##  9 18      top             pho recipe     US    pho            0
## 10 17      top             pho thai       US    pho            0
## # … with 40 more rows</code></pre>
<p>We can call it a day at this point but it would be too boring - let’s do some text mining to see if we can find any lexical nuggets.</p>
<div id="load-packages-2" class="section level2">
<h2>Load packages</h2>
<pre class="r"><code>library(tidytext)
library(igraph)
library(ggraph)

a &lt;- grid::arrow(type = &quot;closed&quot;, length = unit(.15, &quot;inches&quot;))</code></pre>
<p>I’m curious: what is the relationship of the top queries for <em>ramen</em>, <em>pho</em> and <em>spaghetti</em> ?</p>
</div>
<div id="parse-data-and-create-graph" class="section level2">
<h2>Parse data and create graph</h2>
<pre class="r"><code>topqueries_bigram &lt;- food_related %&gt;% 
  filter(related_queries == &#39;top&#39;) %&gt;% 
  unnest_tokens(bigram, value, token = &#39;ngrams&#39;, n = 3) %&gt;% 
  separate(bigram, c(&quot;word1&quot;, &quot;word2&quot;), sep = &quot; &quot;) %&gt;% 
  filter(!word1 %in% stop_words$word, !word2 %in% stop_words$word) %&gt;% 
  count(word1, word2, sort = TRUE) %&gt;% 
  filter(!is.na(word1), !is.na(word2)) %&gt;% 
  graph_from_data_frame() </code></pre>
</div>
<div id="plot-graph" class="section level2">
<h2>Plot graph</h2>
<pre class="r"><code>set.seed(0612)

ggraph(topqueries_bigram, layout = &quot;fr&quot;) +
  geom_edge_link(aes(edge_alpha = n), show.legend = FALSE,
                 arrow = a, end_cap = circle(.07, &#39;inches&#39;)) +
  geom_node_point(color = &#39;steelblue&#39;, size = 3) +
  geom_node_text(aes(label = name), vjust = 1, hjust = 1) +
  theme_void() +
  labs(title = &quot;Google Trends: top queries (US)&quot;,
       caption = &quot;by: @eeysirhc&quot;)</code></pre>
<p><img src="/images/gtrends-topqueries.png" /></p>
<p>Not bad - we were able to visualize how <em>spaghetti</em> terms are relatively different and thus further away from its soupier Asian counterparts. Moreover, we were able to sift through the nosie and identify the related terms for each topic.</p>
<p>Now, just for fun, what about the relationship between rising queries?</p>
<p>Before we build our graph we want to spice things up a bit by adding an additional layer on top of the data. In this case, varying the size and color of our nodes based on the number of word occurrences.</p>
<pre class="r"><code>word_counts &lt;- food_related %&gt;% 
  select(value) %&gt;% 
  unnest_tokens(word, value) %&gt;% 
  count(word, sort = TRUE) %&gt;% 
  filter(!word %in% stop_words$word)</code></pre>
</div>
<div id="parse-data-and-create-graph-1" class="section level2">
<h2>Parse data and create graph</h2>
<pre class="r"><code>risingqueries_bigram &lt;- food_related %&gt;% 
  filter(related_queries == &#39;rising&#39;) %&gt;% 
  unnest_tokens(bigram, value, token = &#39;ngrams&#39;, n = 3) %&gt;% 
  separate(bigram, c(&quot;word1&quot;, &quot;word2&quot;), sep = &quot; &quot;) %&gt;% 
  filter(!word1 %in% stop_words$word, !word2 %in% stop_words$word) %&gt;%
  count(word1, word2, sort = TRUE) %&gt;% 
  filter(!is.na(word1), !is.na(word2)) %&gt;% 
  graph_from_data_frame(vertices = word_counts) </code></pre>
</div>
<div id="plot-graph-1" class="section level2">
<h2>Plot graph</h2>
<pre class="r"><code>set.seed(0613)

ggraph(risingqueries_bigram, layout = &quot;fr&quot;) +
  geom_edge_link(aes(edge_alpha = n), show.legend = FALSE,
                 arrow = a, end_cap = circle(.07, &#39;inches&#39;)) +
  geom_node_point(aes(size = n, color = n)) +
  geom_node_text(aes(label = name), vjust = 1, hjust = 1) +
  scale_color_gradient2(low = &#39;salmon&#39;, high = &#39;seagreen&#39;, midpoint = 25) +
  theme_void() +
  theme(legend.position = &#39;none&#39;) +
  labs(title = &#39;Google Trends: rising queries (US)&#39;,
       caption = &quot;by: @eeysirhc&quot;) </code></pre>
<p><img src="/images/gtrends-risingqueries.png" /></p>
</div>
</div>
<div id="wrapping-up" class="section level1">
<h1>Wrapping up</h1>
<p>You will find a million methods on how to download Google Trends data.</p>
<p>This is just one way to do it in R where we pulled the data, plotted historical trends, forecasted future search popularity, and even performed some light text mining to find relationship between words.</p>
</div>
