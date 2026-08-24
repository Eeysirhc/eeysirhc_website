---
title: "TidyTuesday: Milk Production"
author: Christopher Yee
date: 2019-01-29T00:00:00.000Z
categories:
  - TidyTuesday
legacyHtml: true
---

<p>Analyzing data for #tidytuesday week of 1/29/2019 (<a href="https://github.com/rfordatascience/tidytuesday/tree/master/data/2019/2019-01-29">source</a>)</p>
<pre class="r"><code># LOAD PACKAGES
library(tidyverse)
library(scales)
library(lubridate)
library(ggmap)
library(gganimate)
library(ggthemes)
library(transformr)
library(gifski)
library(mapproj)

milk_raw &lt;- read_csv(&quot;https://raw.githubusercontent.com/rfordatascience/tidytuesday/master/data/2019/2019-01-29/state_milk_production.csv&quot;)
milk &lt;- milk_raw</code></pre>
<div id="extract-geospatial-data-and-parse-data" class="section level3">
<h3>Extract geospatial data and parse data</h3>
<pre class="r"><code>usa &lt;- as_tibble(map_data(&quot;state&quot;))
usa$region &lt;- str_to_title(usa$region)
usa &lt;- usa %&gt;%
  rename(state = region)

milk_parsed &lt;- milk %&gt;%
  select(-region) %&gt;%
  mutate(milk_10billion = milk_produced / 10000000000,
         year = as.integer(year)) %&gt;%
  full_join(usa) %&gt;%
  filter(!is.na(year), !is.na(long), !is.na(lat))</code></pre>
</div>
<div id="build-animation" class="section level3">
<h3>Build animation</h3>
<pre class="r"><code>milk_animation &lt;- milk_parsed %&gt;%
  ggplot(aes(long, lat, group = group, fill = milk_10billion)) +
  geom_polygon(color = &#39;black&#39;) +
  scale_fill_gradient2(low = &quot;gray97&quot;, mid = &quot;steelblue&quot;, high = &quot;midnightblue&quot;, midpoint = 2.5) +
  theme_map() + 
  coord_map() +
  labs(x = NULL,
       y = NULL,
       fill = NULL,
       title = &quot;Milk production per 10 billion pounds&quot;,
       subtitle = &quot;Year: {round(frame_time)}&quot;,
       caption = &quot;Source: USDA&quot;) +
  transition_time(year)

animate(milk_animation, height = 800, width = 800)</code></pre>
<p><img src="/blog/2019-01-29-tidytuesday-milk-production_files/figure-html/unnamed-chunk-3-1.gif" /><!-- --></p>
</div>
