---
title: Bulk URL Checker with cURL
author: Christopher Yee
date: 2012-05-14T05:16:02.000Z
categories:
  - SEO Tools
legacyHtml: true
---

<p>I discovered the <a href="http://www.searchcommander.com/seo-tools/bulk-url-checker/">Search Commander’s URL tool</a> awhile back when I needed a scalable solution to check the HTTP status for a large list of URLs.  It worked as intended but when I tried it with 1k+ URLs I pretty much broke the checker and took down the page along with it.  Thus, in my pursuit to <a href="http://www.christopheryee.org/learning-program-code-seo/">learn programming</a> I said to myself, “how come I can’t build my own?”</p>
<p>If you’re a Mac user you can use this right away since <a href="http://curl.haxx.se/">cURL</a> is already built into your Terminal.  For Windows users you’ll first need to <a href="http://cygwin.com/install.html">download Cygwin</a> with the cURL package.</p>
<p>Without further delay, here is the string for the command line with <em>INPUT_LIST.TXT</em> being your list of target URLs to check:</p>
<pre><code>xargs curl -sw &quot;%{url_effective}\t %{http_code}\t %{redirect_url}\\n&quot; &lt; INPUT_LIST.TXT</code></pre>
<p>Once you hit enter you should see something like this (but with your own data):</p>
<p><img src="/images/curl-url-check.png" /></p>
<p>The first column is your target URL, the second is the HTTP status and the third is the destination of the link if there was a redirect.  Want to save your results?  Just add “<strong>&gt; OUTPUT_LIST.TXT</strong>” to the end of the string.</p>
<p>The only caveat is if the page returns a HTTP 200 OK response, it’ll print the URLs source code on your screen.  The solution around this is entering the following code after every website in your <em>INPUT_LIST.TXT</em> file:</p>
<blockquote>
<a href="http://www.website.com" class="uri">http://www.website.com</a> -o /dev/null
</blockquote>
<p>This should be pretty easy to do with a simple <em>=CONCATENATE</em> function in Excel.  Although if you know of a way to programmatically insert this please <a href="http://www.christopheryee.org/contact/">let me know</a>.</p>
<p>Now go ahead and give it a whirl - leave any questions, suggestions or concerns in the comments section below!</p>
<blockquote>
<p>***** READER COMMENT *<strong>
</strong>_Just in response to what Alistair said, a “for loop” is not required you can just do this:_</p>
<p><em>xargs curl -so /dev/null -w “%{url_effective}\t %{http_code}\t %{redirect_url}\n”</em></p>
<p><em>xargs is a lot faster than line-by-line processing in a bash for loop, and it also gives you parallel execution for free with -P, which can be very handy when bulk checking a really big list of URLs. e.g. To fire 100 requests in parallel:</em></p>
<p><em>xargs -P 100 curl -so /dev/null -w “%{url_effective}\t %{http_code}\t %{redirect_url}\n”</em></p>
<p><em>Also, the tip to use -I to get rid of the response body. This changes the request method from GET to HEAD which indeed means there will be no response body, but it is worth noting that depending on the server, the headers may actually be different.</em></p>
<em>If you are testing a huge number of large files and don’t want to download the entire body, a ranged GET request is another option. e.g. To get only the first 64 bytes add -r 0-64 to the curl command line. The response status would then be 206 (instead of 200) on success.<strong> </strong></em>
</blockquote>
