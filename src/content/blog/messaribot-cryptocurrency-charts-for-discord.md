---
title: "Messaribot: cryptocurrency charts for Discord"
author: Christopher Yee
date: 2021-07-01T00:00:00.000Z
categories:
  - Crypto
legacyHtml: true
---

<div id="tldr" class="section level2">
<h2>tl;dr</h2>
<p><strong>Messaribot</strong> (<a href="https://github.com/Eeysirhc/messaribot">code</a>) is a very simple bot which plots cryptocurrency data to assigned Discord channels. This is written in Python, crytpo data is pulled from the <a href="https://messari.io/api">Messari API</a>, and relies on the <a href="https://discordpy.readthedocs.io/en/stable/">discord.py</a> API wrapper to publish the finished graphs.</p>
</div>
<div id="overview" class="section level2">
<h2>Overview</h2>
<p>Most of the interesting crypto discussions happen on Discord (or Telegram). However, looking up market prices can be a hassle when you need to switch back and forth between different desktop or mobile apps.</p>
<p>Messaribot came as a result of this - a super lightweight tool to retrieve and visualize crypto data over Discord.</p>
<p>Although I am sharing a stripped down version there are three primary layers:</p>
<ul>
<li>Fetching data from the Messari API</li>
<li>Creating the data visualization</li>
<li>Pushing the graphs to Discord</li>
</ul>
<p>The following is a high-level walkthrough of the main code chunks and general explanation for each.</p>
</div>
<div id="dependencies" class="section level2">
<h2>Dependencies</h2>
<div id="api-credentials" class="section level3">
<h3>API credentials</h3>
<p>First things first: create an account with <a href="https://messari.io/">Messari</a>.</p>
<p>You can access the API without one but your maximum requests per day doubles… and it’s FREE… so why not?</p>
</div>
<div id="discord-account" class="section level3">
<h3>Discord account</h3>
<p>We will also need to enable our account to retrieve a secret token for the bot - here is an <a href="https://discordpy.readthedocs.io/en/stable/discord.html">easy guide</a> to follow along.</p>
</div>
<div id="python-modules" class="section level3">
<h3>Python modules</h3>
<p>Last but not least, below are a few of the libraries we’ll need for this to work.</p>
<pre class="python"><code>import os
import sys
import requests

from io import StringIO
from datetime import datetime, timedelta, date 

import pandas as pd 
import matplotlib.pyplot as plt

import discord</code></pre>
</div>
</div>
<div id="fetch-data" class="section level2">
<h2>Fetch data</h2>
<p>There are a few variables you can adjust to your liking:</p>
<ul>
<li><em>Start date</em>: code defaults to 2020-01-01</li>
<li><em>End date</em>: code defaults to system date</li>
<li><em>API key</em>: insert your secret key</li>
</ul>
<pre class="python"><code># END DATE
edate = datetime.today().date()

base_url = &quot;https://data.messari.io/api/v1/assets/{coin}/metrics/price/time-series?start=2020-01-01&amp;end={edate}&amp;interval=1d&amp;format=csv&quot;.format(coin=coin, edate=edate)

# MESSARI SECRET API KEY
api_key = &quot;YOUR_MESSARI_API_KEY_HERE&quot;
headers = {&#39;x-messari-api-key&#39;: api_key}</code></pre>
</div>
<div id="create-visualizations" class="section level2">
<h2>Create visualizations</h2>
<div id="compute-statistics" class="section level3">
<h3>Compute statistics</h3>
<p>After we fetch our cryptocurrency data, Messaribot then calculates some statistics:</p>
<ul>
<li><em>Moving average</em>: based on the closing price using a 100 day rolling window</li>
<li><em>Volatility index</em>: difference between the daily closing price and moving average</li>
</ul>
<pre class="python"><code># 100 DAY MOVING AVERAGE
df[&#39;price_ma&#39;] = df.rolling(window=100)[&#39;close&#39;].mean()

# VOLATILITY INDEX
df[&#39;price_volatility&#39;] = df[&#39;close&#39;] / df[&#39;price_ma&#39;] - 1</code></pre>
<p>The above uses my own <a href="https://www.turtletrader.com/rules/">Turtle Trader Rules</a> so feel free to change to a shorter or longer time frame you are comfortable with.</p>
</div>
<div id="build-plots" class="section level3">
<h3>Build plots</h3>
<p>The code below stacks one chart on top of the other.</p>
<ul>
<li><em>Daily price</em>: closing price with a dotted line for the trended moving average</li>
<li><em>Volatility chart</em>: index which color codes the different buy/sell thresholds</li>
</ul>
<pre class="python"><code># DAILY PRICE CHART
plt.subplot(2, 1, 1)
plt.plot(df.date, df.close)
plt.plot(df.date, df.price_ma, linestyle=&#39;--&#39;, color=&#39;salmon&#39;)
plt.fill_between(df.date.values, df.high, df.low, alpha=0.3)
plt.axhline(y=dx.close.item(), color=&#39;steelblue&#39;, linestyle=&#39;:&#39;)  
plt.ylabel(&quot;Price ($)&quot;)
plt.ylim(0, df.high.max()*1.20)
plt.title(title, fontsize=15, horizontalalignment=&#39;left&#39;, x=0.05)

# VOLATILITY INDEX CHART
plt.subplot(2, 1, 2)
plt.plot(df.date, df.price_volatility, color=&#39;black&#39;, alpha=0.5)
plt.axhline(y=0.40, color=&#39;red&#39;, linestyle=&#39;:&#39;)
plt.axhline(y=0.20, color=&#39;orange&#39;, linestyle=&#39;:&#39;)
plt.axhline(y=0, color=&#39;grey&#39;, linestyle=&#39;:&#39;)
plt.axhline(y=-0.20, color=&#39;green&#39;, linestyle=&#39;:&#39;)
plt.axhline(y=-0.40, color=&#39;steelblue&#39;, linestyle=&#39;:&#39;)
plt.fill_between(df.date.values, 0.20, 0.40, color=&#39;red&#39;, alpha=0.25)
plt.fill_between(df.date.values, 0.00, 0.20, color=&#39;orange&#39;, alpha=0.25)
plt.fill_between(df.date.values, 0.00, -0.20, color=&#39;green&#39;, alpha=0.25)
plt.fill_between(df.date.values, -0.20, -0.40, color=&#39;steelblue&#39;, alpha=0.25)
plt.ylabel(&quot;Volatility Index (%)&quot;)
plt.ylim(df.price_volatility.min()-0.5, df.price_volatility.max()+0.5)

plt.savefig(&quot;/YOUR/FILEPATH/NAME/HERE/toast.png&quot;)</code></pre>
<p>Here is an example of what that final chart looks like for Bitcoin:</p>
<blockquote class="twitter-tweet">
<p lang="en" dir="ltr">
[New] Messaribot: <a href="https://twitter.com/hashtag/cryptocurrency?src=hash&amp;ref_src=twsrc%5Etfw">#cryptocurrency</a> charts for <a href="https://twitter.com/discord?ref_src=twsrc%5Etfw"><span class="citation">@discord</span></a> (via <a href="https://twitter.com/MessariCrypto?ref_src=twsrc%5Etfw"><span class="citation">@MessariCrypto</span></a> API) <a href="https://t.co/sRY7bKipXm">https://t.co/sRY7bKipXm</a><br><br>For those off the cuff moments you don't want to pull up a dashboard app but need quick stats and <a href="https://twitter.com/hashtag/dataviz?src=hash&amp;ref_src=twsrc%5Etfw">#dataviz</a> <br><br>cc: <a href="https://twitter.com/twobitidiot?ref_src=twsrc%5Etfw"><span class="citation">@twobitidiot</span></a> will work for higher frequency data :) <a href="https://t.co/OVQ0V9g2eL">pic.twitter.com/OVQ0V9g2eL</a>
</p>
— Christopher Yee (<span class="citation">@Eeysirhc</span>) <a href="https://twitter.com/Eeysirhc/status/1410608298185740300?ref_src=twsrc%5Etfw">July 1, 2021</a>
</blockquote>
<script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>
<p><em>(insert Inception joke here)</em></p>
<blockquote>
<p><strong>Disclaimer</strong>: not financial or investment advice.</p>
</blockquote>
<p>The volatility index helps me make (somewhat) rational decisions for crypto trading.</p>
<p>For example, if a specific cryptocurrency price drops into the green region then I buy $100. If it lands in the blue region then I double down at $200. If it goes even lower than that? Triple down with $300.</p>
<blockquote>
<p><strong>Disclaimer</strong>: not financial or investment advice.</p>
</blockquote>
</div>
</div>
<div id="publish-charts" class="section level2">
<h2>Publish charts</h2>
<div id="discord-interface" class="section level3">
<h3>Discord interface</h3>
<p>You will need to make two edits in this section of the source code.</p>
<ul>
<li><em>Command prefix</em>: the default listens to Discord messages which start with <strong>$</strong> but you can also set it to use periods, colons, exclamation marks, etc.</li>
<li><em>Token</em>: insert your super secret token for your Discord bot</li>
</ul>
<pre class="python"><code>client = commands.Bot(command_prefix = &#39;$&#39;)
TOKEN = &#39;YOUR_DISCORD_SECRET_TOKEN_HERE&#39;</code></pre>
<p>And finally, the function below pulls everything together and pushes our crypto plots to the designated Discord channel.</p>
<pre class="python"><code>@client.command()
async def messaribot(ctx, coin):
    coin = coin.upper()
    messari_fetch(coin)
    await ctx.send(file=discord.File(r&#39;/YOUR/FILEPATH/NAME/HERE/toast.png&#39;))</code></pre>
</div>
</div>
<div id="launching-messaribot" class="section level2">
<h2>Launching Messaribot</h2>
<p>Fire up your command line and execute the following code:</p>
<pre class="python"><code>python3 messaribot.py</code></pre>
<p>Assuming everything works your Messaribot should now be online.</p>
<p>To have it return our predefined charts just run the function with the cryptocurrency of your choice:</p>
<pre class="python"><code>$messaribot btc</code></pre>
<div id="bot-server" class="section level3">
<h3>Bot server</h3>
<p>One problem with the above: you can’t run any other shell based programs or turn off your computer.</p>
<p>Hosting this on a dedicated server is outside the scope of this article but what I have done is port all files onto a Raspberry Pi. This ensures my Messaribot is running 24/7 so everyone in my Discord server can continue to use this while I am away.</p>
<blockquote class="twitter-tweet">
<p lang="en" dir="ltr">
TMW you decide it’s easier to build your own <a href="https://twitter.com/hashtag/raspberrypi?src=hash&amp;ref_src=twsrc%5Etfw">#raspberrypi</a> cluster instead of making it a habit to turn off your AWS instances <br><br>cc: <a href="https://twitter.com/johnmurch?ref_src=twsrc%5Etfw"><span class="citation">@johnmurch</span></a> <a href="https://t.co/ob5dSeg0d6">pic.twitter.com/ob5dSeg0d6</a>
</p>
— Christopher Yee (<span class="citation">@Eeysirhc</span>) <a href="https://twitter.com/Eeysirhc/status/1389701831396188160?ref_src=twsrc%5Etfw">May 4, 2021</a>
</blockquote>
<script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>
</div>
</div>
<div id="wrapping-up" class="section level2">
<h2>Wrapping up</h2>
<p>Check it out and let me know what you think - I am always open to hearing how to make this better.</p>
<p>And if you <em>really</em> like it then don’t hestitate to drop some coins into my <a href="https://www.christopheryee.org/cryptojar/">cryptojar</a>.</p>
<p>:)</p>
</div>
<div id="future-work" class="section level2">
<h2>Future work</h2>
<ul>
<li>Error handling</li>
<li>Throttling requests</li>
<li>More plotting options</li>
</ul>
</div>
