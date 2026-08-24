---
title: Updated aHrefs Link Analysis Script
author: Christopher Yee
date: 2013-03-19T03:14:55.000Z
categories:
  - SEO Tools
legacyHtml: true
---

<p>I updated my <a href="http://www.christopheryee.org/bulk-link-analysis-ahrefs-api-ruby/">aHrefs bulk link analysis script</a> to improve its functionality by adding two features.</p>
<ol style="list-style-type: decimal">
<li><p>The script now returns the results in a CSV file called <em>ahrefs_results.csv</em></p></li>
<li><p>Introduces the <em>.map</em> Ruby enumerable for a “cleaner” syntax</p></li>
</ol>
<blockquote>
The source code for this Ruby script can be found at <a href="https://github.com/Eeysirhc/ahrefs-api">my Github repository</a>.
</blockquote>
<p>My next task is defining individual functions to eliminate any code redundancy and ultimately speed up the API calls.  Stay tuned!</p>
