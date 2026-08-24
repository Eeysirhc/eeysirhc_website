---
title: "TidyTuesday: TV Golden Age"
author: Christopher Yee
date: 2019-01-08T00:00:00.000Z
categories:
  - TidyTuesday
legacyHtml: true
---

<p>Analyzing data for #tidytuesday week of 01/08/2019 (<a href="https://github.com/rfordatascience/tidytuesday/tree/master/data/2019/2019-01-08">source</a>)</p>
<pre class="r"><code># LOAD PACKAGES AND PARSE DATA
library(knitr)
library(tidyverse)
library(RColorBrewer)
library(forcats)
library(lubridate)
library(broom)

tv_data_raw &lt;- read_csv(&quot;https://raw.githubusercontent.com/rfordatascience/tidytuesday/master/data/2019/2019-01-08/IMDb_Economist_tv_ratings.csv&quot;)

tv_data &lt;- tv_data_raw</code></pre>
<div id="prepare-the-data-for-k-means-clustering" class="section level3">
<h3>Prepare the data for k-means clustering</h3>
<pre class="r"><code>tv_data_summarized &lt;- tv_data %&gt;%
  group_by(title, genres, date) %&gt;%
  summarize(min_rating = min(av_rating),
            avg_rating = mean(av_rating),
            max_rating = max(av_rating),
            min_share = min(share),
            avg_share = mean(share),
            max_share = max(share)) %&gt;%
  ungroup()

kclust_data &lt;- tv_data_summarized %&gt;%
  select(-title, -genres, -date)

kclust_results &lt;- kmeans(kclust_data, center = 9)</code></pre>
</div>
<div id="check-output-data-boxplot" class="section level3">
<h3>Check output data (boxplot)</h3>
<pre class="r"><code># CHECK OUTPUT DATA
tv_data_summarized %&gt;%
  left_join(augment(kclust_results, kclust_data)) %&gt;%
  mutate(title = factor(title)) %&gt;%
  group_by(.cluster) %&gt;%
  ggplot() +
  geom_boxplot(aes(.cluster, avg_rating, fill = .cluster),
               show.legend = FALSE,
               alpha = 0.5) +
  theme_light() +
  labs(x = &quot;Cluster #&quot;,
       y = &quot;Average Rating&quot;,
       caption = &quot;Source: The Economist&quot;,
       title = &quot;Average rating distribution for each cluster assignment&quot;) +
  scale_fill_brewer(palette = &#39;Paired&#39;)</code></pre>
<p><img src="/blog/2019-01-08-tidytuesday-tv-golden-age_files/figure-html/unnamed-chunk-3-1.png" width="672" /></p>
</div>
<div id="check-outputdata-scatterplot" class="section level3">
<h3>Check outputdata (scatterplot)</h3>
<pre class="r"><code>tv_data_summarized %&gt;%
  left_join(augment(kclust_results, kclust_data)) %&gt;%
  mutate(title = factor(title)) %&gt;%
  group_by(.cluster) %&gt;%
  ggplot(aes(avg_rating, log10(avg_share)+1, color = .cluster)) +
  geom_point(alpha = 0.7, size = 3, show.legend = FALSE) +
  theme_light() +
    labs(x = &quot;Average Rating&quot;,
       y = &quot;Share (log10)&quot;,
       caption = &quot;Source: The Economist&quot;,
       title = &quot;Relationship between Average Rating and Shares by cluster assignment&quot;) +
  scale_fill_brewer(palette = &#39;Paired&#39;)</code></pre>
<p><img src="/blog/2019-01-08-tidytuesday-tv-golden-age_files/figure-html/unnamed-chunk-4-1.png" width="672" /></p>
</div>
<div id="finalize-the-plot" class="section level3">
<h3>Finalize the plot</h3>
<pre class="r"><code>tv_data_summarized %&gt;%
  left_join(augment(kclust_results, kclust_data)) %&gt;%
  mutate(title = factor(title),
         five_years = 5 * (year(date) %/% 5 )) %&gt;%
  group_by(.cluster) %&gt;%
  top_n(20, avg_rating) %&gt;%
  ggplot(aes(avg_rating, log10(avg_share)+1, label = title, color = .cluster)) + 
  geom_text(show.legend = FALSE) +
  facet_wrap(~five_years) +
  theme_light() +
  labs(x = &quot;Average Rating&quot;,
       y = &quot;Share (log10)&quot;,
       caption = &quot;Source: The Economist&quot;,
       title = &quot;Top TV Shows Every 5yrs by Average Rating and Shares (log10)&quot;,
       subtitle = &quot;Note: duplicates indicate multiple seasons&quot;) </code></pre>
<p><img src="/blog/2019-01-08-tidytuesday-tv-golden-age_files/figure-html/unnamed-chunk-5-1.png" width="672" /></p>
</div>
