---
title: Bulk Link Analysis with the aHrefs API using Ruby
author: Christopher Yee
date: 2012-12-20T16:53:40.000Z
categories:
  - SEO Tools
legacyHtml: true
---

<p>One of my top blog posts this year is the <a href="http://www.christopheryee.org/bulk-url-checker-curl/">bulk URL checker</a> and has become my staple tool for HTTP checks en masse when I don’t want to fire up third party software.  This accomplishment got me hooked (on coding) and to keep my momentum going I decided to write a Ruby script which interfaced with the aHrefs API and emulate their <a href="http://ahrefs.com/labs/batch_analysis.php">batch analysis tool</a>.</p>
<blockquote>
If you’re only interested in the bulk link analysis script then you can find it <a href="https://github.com/Eeysirhc/ahrefs-api">here</a>.
</blockquote>
<p>It may look simple but it took me a couple hours to complete and needs some cleaning up on my part.  This file is a good start for anyone who needs a quick analysis about a list (big or small) of URLs and their links.  Regardless, I’ll continue to build upon it so it resembles that of the aHrefs tool.</p>
<div id="what-does-it-do" class="section level2">
<h2>What Does It Do?</h2>
<p>The script is built with the <a href="http://www.ruby-lang.org/en/">Ruby programming language</a> and analyzes a list of URLs in bulk by accessing the aHrefs API then responds with the appropriate data (exact match).</p>
<p>The current version returns the target URL and the following link metrics to the page: total backlinks, linking root domains, unique IP addresses, .COM links, .EDU links and .GOV links.  It will also indicate the remaining API calls in your account upon completion.</p>
<p>This is what it looks like in action…</p>
<div class="figure">
<img src="/images/ahrefs_action.png" alt="" />
<p class="caption">ahrefs_action</p>
</div>
</div>
<div id="where-can-i-get-my-copy" class="section level2">
<h2>Where Can I Get My Copy?</h2>
<p><strong>1)</strong> The command line is required so Macs can use their Terminal whereas Windows users will need the <a href="http://rubyinstaller.org/downloads/">RubyInstaller</a>.  Installation and navigation is beyond the scope of this post but you can find a fairly basic tutorial by <a href="http://www.distilled.net/blog/seo/the-beginners-guide-to-using-the-command-line-for-seo/">Distilled</a>.</p>
<p><strong>2)</strong> Head over to my <a href="https://github.com/Eeysirhc/ahrefs-api">Github repository</a> and grab the Ruby script.</p>
<p><strong>3)</strong> If you are unsure of how to do the previous step then <a href="https://raw.github.com/Eeysirhc/ahrefs-api/master/ruby-ahrefs.rb">click here</a> and save the contents on your computer as a <em>.rb</em> extension.</p>
<p><strong>4)</strong> Insert your aHrefs <a href="http://ahrefs.com/api/">API key</a> in line #12.</p>
<pre><code>require &#39;open-uri&#39;
require &#39;json&#39;

output = File.open(&#39;ahrefs_results.csv&#39;,&#39;w&#39;)

header = &quot;Target URL \t Total Backlinks \t Linking Domains \t Unique IPs \t .Com Links \t .Edu Links \t .Gov Links \n&quot;

puts header
output.write header

key = &quot;INSERT_YOUR_API_KEY_HERE&quot;

# Change .CSV to .TXT or other file below if needed
File.open(&quot;links.csv&quot;).each {|line|</code></pre>
<p><strong>5) </strong>Open your favorite text editor (not MS Word), add your target websites (one URL per line) and save the document as <em>links.csv</em></p>
<p><strong>6)</strong> Type <em>ruby file_name.rb</em> (or whatever you named the file) and hit enter.</p>
<p><strong>7)</strong> Analyze results.</p>
<p><strong>8)</strong> Win.</p>
</div>
<div id="final-thoughts" class="section level2">
<h2>Final Thoughts</h2>
<p>The script now spits out the data file as <em>ahrefs_results.csv</em> so you don’t need to do anything.  <del>If you want to save the results to a CSV file (which I’m sure you do) then append “_ &gt; output_file.csv_” at the end of the command before you hit enter. This is the same function from my previous post about <a href="http://www.christopheryee.org/painlessly-combine-multiple-adwords-csv/">combining multiple Adwords files</a>.</del></p>
<p>If your list of links isn’t in .csv format, you can change line #15 accordingly to accept another file such as .txt.</p>
<pre><code>require &#39;open-uri&#39;
require &#39;json&#39;

output = File.open(&#39;ahrefs_results.csv&#39;,&#39;w&#39;)

header = &quot;Target URL \t Total Backlinks \t Linking Domains \t Unique IPs \t .Com Links \t .Edu Links \t .Gov Links \n&quot;

puts header
output.write header

key = &quot;INSERT_YOUR_API_KEY_HERE&quot;

# Change .CSV to .TXT or other file below if needed
File.open(&quot;links.csv&quot;).each {|line|</code></pre>
<p>Lastly, big thanks to <a href="https://twitter.com/eywu">Eric Wu</a> who offered a ton of optimization suggestions but I have yet to implement them all.  If you like this sort of technical stuff then definitely follow him for more <a href="http://searchsignals.com/tutorials/command-line-seo/#axzz2FTXcUh00">advanced command line tutorials</a>.</p>
<p>I’m totally addicted and have another one in the pipeline which pings the SEOmoz Linkscape API - stay tuned!</p>
<blockquote>
<strong>Update Oct. 2013:</strong> The examples have been changed based on <a href="http://www.christopheryee.org/updated-ahrefs-link-analysis-script/">this code edit</a>.
</blockquote>
</div>
