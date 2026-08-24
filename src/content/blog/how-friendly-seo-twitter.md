---
title: How Friendly is that SEO on Twitter?
author: Christopher Yee
date: 2012-08-23T20:46:32.000Z
categories:
  - Social Media
legacyHtml: true
---

<p>I occasionally browse my <a href="http://twitter.com/eeysirhc">Twitter feed</a> to stay in touch with SEO news and random internet shindigs.  One thing I’ve noticed is some SEO’s only interact with a certain group whereas others are more open to “outsiders.”</p>
<p>This social phenomenon shouldn’t be too surprising since it’s easily observable in high school where you have the popular kids, jocks, math geeks, environmentalists, goths and so forth hanging out with their own <a href="http://www.shoemoney.com/2012/05/31/the-mob-mentality-of-seos">clique</a>.  In fact, we can sum it up with one timeless quote…</p>
<blockquote>
Birds of a feather flock together.
</blockquote>
<p>With my growing <a href="http://www.christopheryee.org/learning-program-code-seo/">interest in programming</a> I thought it’d be fun to see who the friendliest (and not-so-friendly) SEO’s are on Twitter.</p>
<p>To answer this question I first want to define someone who is “friendly on twitter” as _an individual who socializes with others on Twitter but doesn’t limit their interactions to a select few.  _A very rough definition but sufficient enough for this study.</p>
<p>With that out of the way, I gathered my data by writing a Ruby script which pinged the Twitter API.  On August 1st, 2012 at 9PM PST I extracted the last 2,000 status updates from 50 high-visibility SEO’s (based off of those I follow and their friends) for a total of 100k statuses.</p>
<p>I subsequently parsed each of their following/follower count, total mentions (how often do they talk to others?), unique mentions (how many different people do they talk to?) and calculated a weighted score out of 100.</p>
<p>You’ll find my results below from the friendliest to the not-so-friendly SEO’s on Twitter!</p>
<p>[table align=“center”]
Rank<sup>Twitter</sup>Following<sup>Followers</sup>Score
1<sup>skitzzo</sup>520<sup>3,527</sup>62.92
2<sup>juliejoyce</sup>663<sup>5,563</sup>60.10
3<sup>samuelcrocker</sup>416<sup>4,082</sup>58.83
4<sup>justinrbriggs</sup>346<sup>5,905</sup>55.72
5<sup>sugarrae</sup>156<sup>14,661</sup>55.15
6<sup>aaronwall</sup>268<sup>66,441</sup>54.67
7<sup>robkerry</sup>806<sup>4,756</sup>53.70
8<sup>anniecushing</sup>786<sup>4,606</sup>52.20
9<sup>graywolf</sup>212<sup>20,669</sup>51.56
10<sup>audette</sup>157<sup>5,111</sup>50.96
11<sup>gregboser</sup>612<sup>10,586</sup>50.84
12<sup>katemorris</sup>663<sup>10,369</sup>47.50
13<sup>tomcritchlow</sup>798<sup>9,504</sup>47.46
14<sup>rishil</sup>552<sup>8,550</sup>46.72
15<sup>willcritchlow</sup>1,039<sup>10,511</sup>46.42
16<sup>paddymoogan</sup>704<sup>3,771</sup>46.40
17<sup>seosmarty</sup>3,057<sup>25,622</sup>45.79
18<sup>lauralippay</sup>666<sup>5,279</sup>45.25
19<sup>oligardner</sup>73<sup>3,329</sup>45.16
20<sup>jillwhalen</sup>738<sup>18,409</sup>45.14
21<sup>mattmcgee</sup>500<sup>15,804</sup>45.03
22<sup>portentint</sup>4,974<sup>12,751</sup>44.46
23<sup>rosshudgens</sup>340<sup>6,090</sup>43.86
24<sup>vanessafox</sup>299<sup>29,498</sup>43.40
25<sup>joehall</sup>260<sup>6,634</sup>43.21
26<sup>rhea</sup>683<sup>10,040</sup>42.94
27<sup>yoast</sup>950<sup>38,224</sup>42.56
28<sup>bruceclayinc</sup>4,834<sup>10,048</sup>41.55
29<sup>jennita</sup>640<sup>7,512</sup>41.40
30<sup>lisabarone</sup>471<sup>25,312</sup>41.23
31<sup>stonetemple</sup>224<sup>3,818</sup>40.61
32<sup>dohertyjf</sup>303<sup>4,150</sup>40.37
33<sup>richardbaxter</sup>112<sup>7,637</sup>39.27
34<sup>dannydover</sup>652<sup>7,032</sup>39.24
35<sup>searchmartin</sup>82<sup>4,390</sup>38.16
36<sup>cyrusshepard</sup>73<sup>3,040</sup>37.78
37<sup>wilreynolds</sup>349<sup>11,180</sup>36.83
38<sup>ericward</sup>79<sup>6,726</sup>34.62
39<sup>aimclear</sup>367<sup>8,236</sup>33.30
40<sup>gsterling</sup>380<sup>10,091</sup>32.44
41<sup>ajkohn</sup>1,071<sup>3,661</sup>31.45
42<sup>copyblogger</sup>336<sup>114,880</sup>30.74
43<sup>rustybrick</sup>1,045<sup>27,007</sup>29.92
44<sup>mattcutts</sup>318<sup>278,565</sup>25.11
45<sup>duaneforrester</sup>243<sup>4,146</sup>24.81
46<sup>chriswinfield</sup>324<sup>12,051</sup>24.29
47<sup>garrettfrench</sup>101<sup>3,791</sup>23.98
48<sup>ipullrank</sup>419<sup>6,320</sup>23.35
49<sup>dannysullivan</sup>2,656<sup>25,4230</sup>22.32
50<sup>randfish</sup>66<sup>64,668</sup>18.51
[/table]
This study obviously cannot account for a wide range of unknown variables.  For example, they might be too busy or maybe their Twitter account is a marketing tool or perhaps they just don’t want to dilute their “social authority.”</p>
<p>What do you think?  Interesting?  Surprising?  Let me know!</p>
