/* Golf Achievement page loader, v5 (2026-12-09). One line in the website's Body tracking code loads this file.
   It draws the whole Golf Achievement site inside a GoHighLevel website, from the files in the site/ folder beside it.
   The page is chosen from the GoHighLevel page address (for example /golfers or /break-100), or from a page name or
   address that begins with Home, Golfers, Coaches, Juniors, Results, Case Studies, Privacy or Terms ("Home 12.6.27").
   Menu links go to the matching GoHighLevel page when the website has one; otherwise the page is swapped in place.
   v5 adds: search and social tags for every page (description, canonical, Open Graph, structured data), a referrer
   policy, a guard against the site being framed by other sites, integrity checks on every file when the loader is
   pinned to one commit, self-hosted fonts (no Google Fonts request), a skip link, links with #anchors that work,
   and old addresses (/about-brad, /break100, /bonuses and others) that open the right page after GoHighLevel's 404. */
(function(){
  if(window.__gaLoaderV5||window.__gaLoaderV4||window.__gaLoaderV3){return;} window.__gaLoaderV5=true;
  var SITE='https://bradpluthgolf.com';
  var onDomain=/(^|\.)bradpluthgolf\.com$/i.test(location.hostname);
  /* Clickjacking guard: on the real domain the site never runs inside another site's frame. */
  if(onDomain&&window.top!==window.self){
    try{window.top.location.replace(location.href);}catch(e){document.documentElement.style.visibility='hidden';}
    return;
  }
  /* Files are read from the same place this loader was loaded from, so a loader pinned to one commit reads that commit's files. */
  /* GoHighLevel's "Optimize JavaScript" can load this file late, when document.currentScript is empty: then find the tag. */
  var cs=document.currentScript;if(!cs||!cs.src||cs.src.indexOf('ga-loader.js')<0){var tags=document.querySelectorAll('script[src*="ga-loader.js"]');cs=tags.length?tags[tags.length-1]:null;}
  var B=((cs&&cs.src&&cs.src.indexOf('ga-loader.js')>0)?cs.src.replace(/ga-loader\.js.*$/,''):'https://cdn.jsdelivr.net/gh/pluthb-tech/Pluth-AIMomentumLabs@site-upload-2026-12-06/bradpluthgolf-site/')+'site/';
  /* Integrity is checked only when the loader is pinned to one commit, because a commit's files never change. */
  var PIN=/@[0-9a-f]{40}\//.test(B);
  var SRI=/*SRI*/{"css/fonts.css":"sha384-O7A33y2BvfJkxZoYJbcXj7yXyxNQemhIg1Q4XFYPKCNT1FH9onOuUKtBDg8J6rTL","css/site.css":"sha384-cENTzw20bZeWyJBPHioxizj3JGZPfSe+RRI4TD/v+ROlVkkC1t0EQDCY7qU+hcv7","css/old.css":"sha384-CpiSFI6pkJ6XDBBuJ6xgTUYLyrVp1ky+u/WQo5xK2609E8SwPLimL7V4CkXxp1zu","js/site.js":"sha384-0sODxfalybG2jkZPDebUefa61E1mzp67W82HOJXO/FzaAtmblRrTecE+KT/QA0jY","pages/about-brad-pluth.html":"sha384-u2JCmOd4BMno5Eq1foV6ORjYQbAmTsQ8Ei4b5SCh/JzA+8Odw4mY82PRFCxV3hcC","pages/ai-for-golfers.html":"sha384-YgKxoIt8N3qUIngmotU1o383rZuOwanrMlFSu6VCqQijUTVdbEuekunRCKeed9xT","pages/break-100.html":"sha384-V/Ud58ssmK1M11db5F/uEPeY7VMLp9JVUuMEQkp5x1K+pn97pQe/YUjlQwWmK/mP","pages/break-80.html":"sha384-4YcO8w7QjHh2LZq7np9aiy9efacSqwS7kgF5VmZT/rvKRwpz/PnCeuiTMsSX7LJL","pages/break-90.html":"sha384-qXMog9N+08omQbPOiJNNeLy4fclOm5uj6jmzMrFZZcte5BlY/2LItT7lkoISGBFV","pages/break-par.html":"sha384-kw+9I/To5ch5gyuHj82XVCyr0nyfhr0MVmRM1fuQ9R/xXZ8dBYMX4/VwoMa315wZ","pages/case-studies.html":"sha384-Ix5REVcRfvQp59nzdF8F65e/xkq5+u8QM+0NOuziEop6vsHkYktNfx7VcP5VixcK","pages/case-study-charlie.html":"sha384-I5Mevp+FfClHbYB56T/K2y5wsiut5fan2ZQ6uhg2V5oQz6dKXIQm8WUD6l8RlEPT","pages/case-study-chase-larson.html":"sha384-kr3L8YV+in9tcw0VZJ/Jqmm7vwMtxkpCjVaKpHk0q+TBbgQLAW/eVTjEJ9z+gd9w","pages/case-study-leah.html":"sha384-GqHiAzj/H5qnWvLV56jLNxp7iqQUXjX15X4RONUU6MuCMi1n60LVX9bGcXd+pkvQ","pages/case-study-nicole-miller.html":"sha384-J5VtSLqgDj28iFB6zMmXuH9K/ipmRghfRw+lW73N41gORdogQoqh2fqto8ERGs3W","pages/case-study-roy.html":"sha384-3Quw3cVNBulGGUptnZLYxnWvkVqqs9TDzCbwa00+3IxbnXgPvQ0anN/TOBuE6J02","pages/coaches.html":"sha384-VuqrkxHfsFUX9OZHMcFOh6BZNnivnzpp3QiL4/SxoRisCaerSgSuiNSnmajk/jFu","pages/coaching.html":"sha384-R4ds2reIjk8hnC4i9MbJTpP9/p3CiGLoWJ+LF8NBpPiYLAg1Ou4XygveZaELDjfn","pages/contact.html":"sha384-CZnIElXLVU4pxlFWr4CPbxAVjD8/QgyeNp0aVTqansqX/WSj/MOb8dBiwvWOW1SS","pages/current-students.html":"sha384-wXoZbhBS4FL9pjwh749v3eZuG8EkUYx+OBVbqthAPnsj9fSpaS4GrFNuVgtaB5PX","pages/driven-to-discover.html":"sha384-33xPGfWdCDlkorEyaWWRbx0GJBcGZZwDBh49n+pp7PVBGQkzHM5jwQ9bv6fIG7dW","pages/faq.html":"sha384-LL6najKTIDRsVSzB9z7gdiKodQXgOAqQDN9qNAn8UzFRcOunIoVTh7toLcYW+7bk","pages/golf-books.html":"sha384-3NEVcx1J1rmQl47QaObWBep1SnGwfrb/m/bZXpZFB6d6p23UNWfxzmUUHKOyM6Rx","pages/golf-schools.html":"sha384-pbLw23mb4HOmVAVruxejqCU05A+3JCz9IjFJtnUPsCGiQGGJ/ZH7D8yxYs4ppM/8","pages/golf-swing-analysis.html":"sha384-WPQgRmBfAVOMPeNjONbnLnkH3hKtubyL3GKAympALub1A5gBarUzKt0mPSBhe0cK","pages/golfers.html":"sha384-NGR0WofH6+b+4WUOwDGYvor1tacbjRWKCgQ/78klQBjtmpQxSBo7Y5tTM/xo3H/L","pages/home.html":"sha384-LmbqbhA5VOfqFqAVqrFda2x1ERzV3Ep9vh7nVvbX8kOIswgkxMW45uMJL/B0kQh3","pages/juniors-and-families.html":"sha384-7Vci9W/Mrav1+aRSMEWo9MRvmz3iIhvpmSq8qNWRDkht/7IkglmVKbTQSPR1YVsZ","pages/learn.html":"sha384-3Gir4YBKTavYFAmFBjX4G0MmC7LT3J9ogc9pSaE23OwUi4CglK14kvwcnjOdouzj","pages/media.html":"sha384-+FYs8jkLQLqA6C1YZuiFM+o7XP2h5Bl9BbkvR//LBqUa/rCK/UWfheRVuz5iHOGM","pages/membership.html":"sha384-BaysgKIWxKwfPT6TtkX8VbVMYxtlZdz6f5uJ57GVcTxeXGbK+N6CpDivHBsdehi9","pages/new-golfer-assessment.html":"sha384-Nsui5qgmuYkbJyfQlJ5kIiiUBQk/gZ0DByCynF+rOaABys/2HQ2tUAk19QHN3Wts","pages/online-golf-coaching.html":"sha384-Q8HOTnj/X2MyLC2hitZlTpyLbwTLW9Xul9+SKpM5PHewZJUxoAwd8Vr7udzHxCyl","pages/partners-and-resources.html":"sha384-BPX7pt+9MWKoX8Hf7CLjF85aeWnPQsEcc0molGWncER9M4o1t9SgzUHqDyRqplxI","pages/play-your-way-to-better-golf.html":"sha384-PMS5S3vczW7qA0spLO5WKyM7hG1W0+YMRSAMX2uIPp6KRS8HMhDrPgXlxPF+sc2h","pages/privacy.html":"sha384-4Jf+FQqJpV64H4kMx8/mRER2fYzHJrLOMMpbKz//cjUbBGfHh5X/wHDNvcjpbQGz","pages/programs.html":"sha384-vEesrSng6bSSRISn8CLgVbgi38DeWwKBzZprdb6i2mPVeMXKykH5sq9OgkZzlnam","pages/purposeful-conversations.html":"sha384-1+bf2kvSTCQW2d0TZovDrORouyd3cVhtMdD9Dt8hyWfvCkzIbqRz4cnjKywX2Wzg","pages/resources.html":"sha384-0r7quTWOD4zkWrM3xYjszrRNtt5oMT4V2EB46LWxUGlxQFxVELO/XcdIMOljCbsV","pages/results.html":"sha384-3ZlymsUN4J62QBHT3Q7iP7hLPDmAlII/zrdyxkIEP2lv2FyKCrSYngFp6HPL7HSs","pages/summit-2026.html":"sha384-3dI7IbwJIeZIz34CuWv5YUhX7mkD+m4g5/0qG2m/eWCVW6sbfKkfYZQ6kf4iSnhE","pages/terms.html":"sha384-br2QFGXDOZH/9NLXvzToIlt84oZpoIDaFx+QiZtG5mJrUa9CgpBZRznjAOd+Xm6Y","pages/the-record.html":"sha384-ssA8fdBCx0OhFF3dCutQsioI1R4EcK3cV/n2d9LBhcZ7CKBAlCbfqbhuJjvg1Fng"}/*/SRI*/;
  function sri(p){return (PIN&&SRI[p])?SRI[p]:null;}
  var V='1796880000';
  var TITLES={"home":"Brad Pluth Golf | PGA Master Professional, Eden Prairie MN","golfers":"Golf Coaching for Golfers With Goals | Brad Pluth Golf","coaches":"AI for Golf Coaches | Brad Pluth, PGA Master Professional","juniors-and-families":"Junior Golf Coaching Minnesota | Brad Pluth Golf","results":"Coaching That Fits Your Swing | Brad Pluth Golf, Eden Prairie MN","privacy":"Privacy Policy | Brad Pluth Golf","terms":"Terms of Service | Brad Pluth Golf","case-studies":"Golf Coaching Case Studies | Brad Pluth Golf, Eden Prairie MN","golf-books":"Golf Books by Brad Pluth | AI for Golfers and Purposeful Conversations","case-study-roy":"Case Study: Roy, 129 to 78 in Five Years | Brad Pluth Golf","case-study-nicole-miller":"Case Study: Nicole Miller, Bethel University Golf | Brad Pluth Golf","case-study-chase-larson":"Case Study: Chase Larson, Division I College Golf | Brad Pluth Golf","case-study-charlie":"Case Study: Charlie, High School Golf | Brad Pluth Golf","case-study-leah":"Case Study: Leah, Short Game | Brad Pluth Golf","the-record":"The Record | Brad Pluth Golf","partners-and-resources":"Golf Training Partners and Resources | Brad Pluth Golf","coaching":"Golf Coaching and Lesson Prices | Brad Pluth Golf","new-golfer-assessment":"Golf Assessment for New Students | Brad Pluth Golf","golf-swing-analysis":"Golf Swing Analysis with TrackMan and GEARS | Brad Pluth Golf","online-golf-coaching":"Online Golf Coaching | Brad Pluth Golf","golf-schools":"Golf Schools | Brad Pluth Golf","programs":"Golf Improvement Programs: Break 100, 90, 80 and Par | Brad Pluth Golf","play-your-way-to-better-golf":"Play Your Way to Better Golf | Brad Pluth Golf","break-100":"Break 100 Golf Program | Brad Pluth Golf","break-90":"Break 90 Golf Program | Brad Pluth Golf","break-80":"Break 80 Golf Program | Brad Pluth Golf","break-par":"Break Par Golf Program | Brad Pluth Golf","ai-for-golfers":"AI for Golfers: A Guide for Golfers with Goals | Brad Pluth Golf","purposeful-conversations":"Purposeful Conversations: Golf Conversations for Families | Brad Pluth Golf","learn":"Learn Golf with Brad Pluth: Show, Articles and Free Resources | Brad Pluth Golf","driven-to-discover":"Driven to Discover: Golf Show with Brad Pluth | Brad Pluth Golf","about-brad-pluth":"About Brad Pluth, PGA Master Professional | Brad Pluth Golf","contact":"Contact Brad Pluth Golf | Brad Pluth Golf","membership":"AI for Golfers Membership and Learning Portal | Brad Pluth Golf","media":"Golf Videos, Magazine, Blog and Press | Brad Pluth Golf","summit-2026":"Proponent Group Summit 2026: AI for Golf Coaches | Brad Pluth Golf","faq":"Golf Coaching FAQ | Brad Pluth Golf","current-students":"Current Students | Brad Pluth Golf","resources":"Golf Resources: Scorecards, Free Tools and Gear | Brad Pluth Golf"};
  var DESC={"home":"Golf coaching with Brad Pluth, PGA Master Professional. A structured assessment, a clear plan and measurable progress, in person in Eden Prairie, MN or remote.","golfers":"Golf coaching for golfers with goals: start with the New Student Evaluation, find what is costing you strokes, then follow a plan to break 100, 90, 80 or par.","coaches":"AI for golf coaches from Brad Pluth, PGA Master Professional: faster lesson recaps, clearer practice plans and progress golfers can see, with the coach in charge.","juniors-and-families":"Junior golf coaching in Minnesota with Brad Pluth, PGA Master Professional: structured assessment, age-appropriate plans and tools that connect families through golf.","results":"Dan Burke's experience with personalized golf coaching from Brad Pluth, PGA Master Professional: coaching that fits your swing, not one model for everyone.","privacy":"How Brad Pluth Golf and Golf Achievement collect, use and protect information from this website, coaching, text messages and purchases, and the choices you have.","terms":"Terms for coaching, booking, cancellation, refunds, books, online programs and use of this website from Brad Pluth Golf and Golf Achievement Academy.","case-studies":"Golf coaching case studies from Brad Pluth, PGA Master Professional. Every student starts with a baseline and agreed checkpoints, so progress is measured in numbers.","golf-books":"Golf books by Brad Pluth, PGA Master Professional: AI for Golfers, a guide for golfers with goals, and Purposeful Conversations for families, couples and coaches.","case-study-roy":"Roy started at 129 after retirement and reached 78 in five years. His golf journey with Brad Pluth, PGA Master Professional, across 12 years of coaching.","case-study-nicole-miller":"Nicole Miller played three state tournaments for Eden Prairie High School, won four times at Bethel University and was named to a WGCA All-American team.","case-study-chase-larson":"Chase Larson went to his first golf camp with Brad Pluth at age 8 and has committed to play Division I golf at Florida Gulf Coast University.","case-study-charlie":"Charlie went from 98 to 78 in one summer and qualified for the Chanhassen High School golf team. His case study with Brad Pluth, PGA Master Professional.","case-study-leah":"Leah shot 89 before a chipping lesson with Brad Pluth and 79 after it: one skill, simple purposeful practice and a measured result on the course.","the-record":"Measured progress from golfers coached by Brad Pluth, PGA Master Professional. Every student starts with a baseline, so progress shows up in numbers.","partners-and-resources":"Training aids, equipment and technology partners Brad Pluth, PGA Master Professional, works with, listed A to Z, plus Golf Achievement books and tools.","coaching":"Golf coaching that starts with a $150 New Student Evaluation, then a Three-Month or One-Year Intensive. In person in Eden Prairie, MN or remote, at the same price.","new-golfer-assessment":"Book a $150 New Student Evaluation with Brad Pluth, PGA Master Professional: 60 to 90 minutes, in person or remote, to measure where your strokes go.","golf-swing-analysis":"Golf swing analysis with TrackMan, GEARS and BodiTrak from Brad Pluth, PGA Master Professional. The numbers turned into one clear priority you can practice.","online-golf-coaching":"Remote golf coaching with Brad Pluth, PGA Master Professional: the same evaluation, plan and checkpoints as in person, with video reviews in CoachNow.","golf-schools":"Golf schools with Brad Pluth, PGA Master Professional: focused coaching days for small groups.","programs":"Find your Golf Achievement program in three questions: Play Your Way to Better Golf, Break 100, Break 90, Break 80, Break Par, and juniors and families.","play-your-way-to-better-golf":"Play Your Way to Better Golf: find the one priority costing you the most strokes, then train it with practice games you can score.","break-100":"A Break 100 plan from Brad Pluth, PGA Master Professional: keep the ball in play, fewer penalty strokes and three-putts, and a simple plan for every tee shot.","break-90":"A Break 90 plan from Brad Pluth, PGA Master Professional: turn missed greens into simple up-and-downs and make steadier decisions after a bad hole.","break-80":"A Break 80 plan from Brad Pluth, PGA Master Professional: sharper wedges inside 100 yards and distance control with your irons.","break-par":"A Break Par plan from Brad Pluth, PGA Master Professional: refine every scoring zone and build a competitive routine that holds under pressure.","ai-for-golfers":"AI for Golfers by Brad Pluth, PGA Master Professional: use AI, smarter practice and coaching to work toward your next scoring barrier. Softcover, digital and audio.","purposeful-conversations":"Purposeful Conversations by Brad Pluth, with photography by Peter Wong: questions for families, couples and coaches before, during and after golf.","learn":"Free golf learning from Brad Pluth, PGA Master Professional: the Driven to Discover show, articles, guides and tools from his coaching.","driven-to-discover":"Driven to Discover, the golf show from Brad Pluth, PGA Master Professional: three mornings a week, 29 minutes an episode, also as a podcast.","about-brad-pluth":"Brad Pluth, PGA Master Professional, has coached golfers with goals since 1998: more than 57,000 lessons, golfers from 16 countries and 200+ college scholarship athletes.","contact":"Contact Brad Pluth, PGA Master Professional: call or text 952-401-4653 or email PluthB@PGA.com. In-person lessons at 4 Seasons Golf, Eden Prairie, MN.","membership":"The AI for Golfers Membership and the Golf Achievement Learning Portal from Brad Pluth, PGA Master Professional: keep learning between lessons.","media":"Videos, Golf Achievement Magazine issues, articles and press from Brad Pluth, PGA Master Professional, in one place.","summit-2026":"Brad Pluth's AI for Golf Coaches session at the Proponent Group Summit 2026: how he uses AI to coach smarter while keeping the human connection.","faq":"Answers about the New Student Evaluation, coaching prices, locations, remote coaching, cancellations and policies at Brad Pluth Golf.","current-students":"Current Golf Achievement students: book your next lesson with Brad Pluth and find your training tools.","resources":"Free golf scorecards and tools, the training aids Brad Pluth, PGA Master Professional, uses, his books and coaching, and a list of paid resources."};
  /* Old addresses (earlier sites, printed material) and the page each one opens. */
  var ALIAS={"golfers-journey":"golfers","success-stories":"case-studies","golf-lessons-minnetonka":"coaching","books":"golf-books","about-brad":"about-brad-pluth","about":"about-brad-pluth","about.html":"about-brad-pluth","break100":"break-100","break-100.html":"break-100","purposeful-conversations.html":"purposeful-conversations","index.html":"home","home-12627":"home","order":"golf-books","order-549666":"golf-books","bundle-offer":"golf-books","bonuses":"ai-for-golfers","aiforgolfersprompts":"ai-for-golfers","privacy-policy":"privacy","terms-of-service":"terms","assessment":"new-golfer-assessment","resource":"resources","free-resources":"resources"};
  var RULES=[['juniors','juniors-and-families'],['casestud','case-studies'],['privacy','privacy'],['terms','terms'],['golfers','golfers'],['coaches','coaches'],['results','results'],['home','home']];
  function clean(s){return String(s==null?'':s).toLowerCase().split('#')[0].split('?')[0].replace(/^\/+|\/+$/g,'');}
  function exact(s){var k=clean(s);if(k.indexOf('journey-')===0){return 'golfers';}k=ALIAS[k]||k;return TITLES[k]?k:null;}
  function loose(s){var t=clean(s).replace(/[^a-z]/g,'');if(!t){return null;}for(var i=0;i<RULES.length;i++){if(t.indexOf(RULES[i][0])===0){return RULES[i][1];}}return null;}
  function frag(s){var i=String(s||'').indexOf('#');if(i<0){return null;}var f=String(s).slice(i+1);return (f&&f.charAt(0)!=='/')?f:null;}
  function ghl(){
    try{
      var el=document.getElementById('__NUXT_DATA__');if(!el){return null;}
      var a=JSON.parse(el.textContent),o=null,i;
      for(i=0;i<a.length;i++){var x=a[i];if(x&&typeof x==='object'&&!Array.isArray(x)&&('funnelSteps' in x)&&('funnelPageId' in x)){o=x;break;}}
      if(!o){return null;}
      var v=function(n){return (typeof n==='number'&&n>=0)?a[n]:null;};
      var out={pageId:v(o.funnelPageId),pageName:v(o.pageName),steps:[]};
      (v(o.funnelSteps)||[]).forEach(function(si){var s=v(si);if(s&&typeof s==='object'){out.steps.push({id:v(s.id),name:v(s.name),url:v(s.url)});}});
      return out;
    }catch(e){return null;}
  }
  var g=ghl(),preview=/\/preview\//.test(location.pathname),PATHS={},key=window.GA_PAGE||null;
  if(g){
    g.steps.forEach(function(s){var k=exact(s.url)||loose(s.name)||loose(s.url);if(k&&!PATHS[k]&&typeof s.url==='string'&&s.url){PATHS[k]=s.url;}});
    if(!key){var cur=null;g.steps.forEach(function(s){if(s.id===g.pageId){cur=s;}});key=(cur?exact(cur.url):null)||loose(g.pageName)||(cur?(loose(cur.name)||loose(cur.url)):null);}
  }
  if(!key){var seg=location.pathname.replace(/\/+$/,'').split('/').pop();key=seg===''?(preview?null:'home'):(exact(seg)||loose(seg));}
  if(!key){key=loose(document.title);}
  if(!key&&preview){key='home';}
  /* Until every page has content saved and is published, the site runs from the one published page:
     menu links swap the page in place and the address keeps the page after a # (for example /#/golfers). */
  var LIVE_PATHS=false,base=key;
  function hashKey(){var h=(location.hash||'').replace(/^#\/?/,'');return (location.hash||'').indexOf('#/')===0?exact(h):null;}
  var hk=hashKey();if(hk&&(preview||!LIVE_PATHS)){key=hk;}
  /* GoHighLevel sends unknown addresses to the home page. When the visitor came from an old address that now has a
     page (for example /about-brad or /bonuses printed in the book), open that page instead of the home page. */
  /* Only on GoHighLevel's 404 landing address (/home-12627, not /), and only when the visitor came from an address
     that is not one of the website's own pages. */
  if(!hk&&key==='home'&&onDomain&&clean(location.pathname)!==''&&clean(location.pathname)!=='home'){
    try{
      var own={};if(g){g.steps.forEach(function(s){own[clean(s.url)]=1;});}
      var r=document.referrer?new URL(document.referrer):null,rp=r?clean(r.pathname):'';
      if(r&&r.hostname===location.hostname&&rp&&!own[rp]){var ok=exact(rp);if(ok&&ok!=='home'){key=ok;try{history.replaceState(null,'','/#/'+ok);}catch(x){}}}
    }catch(e){}
  }
  if(!key||!TITLES[key]){return;}
  function add(tag,attrs){var e=document.createElement(tag);for(var k in attrs){e.setAttribute(k,attrs[k]);}document.head.appendChild(e);return e;}
  function meta(attr,name,content){var e=document.head.querySelector('meta['+attr+'="'+name+'"]');if(!e){e=add('meta',{});e.setAttribute(attr,name);}e.setAttribute('content',content);}
  function canonical(href){var e=document.head.querySelector('link[rel="canonical"]');if(!e){e=add('link',{rel:'canonical'});}e.setAttribute('href',href);}
  var OG_IMAGE=B+'images/ga-header-1-brad.jpg';
  function head(k){
    var url=SITE+(k==='home'?'/':'/'+k);
    document.title=TITLES[k];
    meta('name','description',DESC[k]||DESC.home);
    canonical(url);
    meta('property','og:site_name','Brad Pluth Golf');meta('property','og:type','website');
    meta('property','og:title',TITLES[k]);meta('property','og:description',DESC[k]||DESC.home);meta('property','og:url',url);meta('property','og:image',OG_IMAGE);
    meta('name','twitter:card','summary_large_image');meta('name','twitter:site','@bradpluthgolf');meta('name','twitter:title',TITLES[k]);meta('name','twitter:description',DESC[k]||DESC.home);meta('name','twitter:image',OG_IMAGE);
  }
  /* Send only the site name, not the full page address, when a visitor follows a link to another site. */
  meta('name','referrer','strict-origin-when-cross-origin');
  /* Structured data for search engines: who Brad is and where coaching happens. Facts only; no ratings or reviews. */
  (function(){
    if(document.getElementById('ga-ld')){return;}
    var ld={"@context":"https://schema.org","@graph":[
      {"@type":"Person","@id":SITE+"/#brad","name":"Brad Pluth","jobTitle":"PGA Master Professional","url":SITE+"/","image":B+"images/ga-brad-pluth.webp","email":"mailto:PluthB@PGA.com","telephone":"+1-952-401-4653","worksFor":{"@id":SITE+"/#business"},"sameAs":["https://instagram.com/bradpluth","https://x.com/bradpluthgolf","https://linkedin.com/in/bradpluth","https://pinterest.com/pluthb","https://www.youtube.com/@bradpluthsgolfachievement3","https://www.facebook.com/BradPluth"]},
      {"@type":"ProfessionalService","@id":SITE+"/#business","name":"Brad Pluth Golf","alternateName":"Golf Achievement","slogan":"For Golfers With Goals.","url":SITE+"/","logo":B+"images/ga-logo.webp","image":OG_IMAGE,"telephone":"+1-952-401-4653","email":"mailto:PluthB@PGA.com","founder":{"@id":SITE+"/#brad"},"description":DESC.home,"areaServed":[{"@type":"City","name":"Eden Prairie, Minnesota"},{"@type":"State","name":"Minnesota"}],"location":{"@type":"Place","name":"4 Seasons Golf","address":{"@type":"PostalAddress","streetAddress":"14791 Martin Dr","addressLocality":"Eden Prairie","addressRegion":"MN","postalCode":"55344","addressCountry":"US"}}},
      {"@type":"WebSite","@id":SITE+"/#site","name":"Brad Pluth Golf","url":SITE+"/","publisher":{"@id":SITE+"/#business"}}
    ]};
    var s=document.createElement('script');s.type='application/ld+json';s.id='ga-ld';s.textContent=JSON.stringify(ld);document.head.appendChild(s);
  })();
  head(key);
  var need=4,ready=false,pending=null;
  function one(){need--;if(need<=0){ready=true;if(pending){var p=pending;pending=null;p();}}}
  function css(p){var a={rel:'stylesheet',href:B+p+'?v='+V},h=sri(p);if(h){a.integrity=h;a.crossorigin='anonymous';}var e=add('link',a);e.onload=one;e.onerror=one;return e;}
  css('css/fonts.css');css('css/site.css');css('css/old.css');
  (function(){var p='js/site.js',a={src:B+p+'?v='+V},h=sri(p);if(h){a.integrity=h;a.crossorigin='anonymous';}var e=add('script',a);e.onload=one;e.onerror=one;})();
  setTimeout(function(){if(!ready){need=0;one();}},6000);
  var box=document.createElement('div');box.id='ga-root';
  /* An earlier loader (v2) may still be pasted in a code box on a page. It draws into #ga-site: take that out whenever it appears. */
  function sweep(){var o;while((o=document.getElementById('ga-site'))){o.parentNode.removeChild(o);}}
  try{new MutationObserver(sweep).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}
  function goTo(id){if(!id){return false;}var t=document.getElementById(id);if(!t||!box.contains(t)){return false;}if(!t.hasAttribute('tabindex')){t.setAttribute('tabindex','-1');}t.scrollIntoView({block:'start'});try{t.focus({preventScroll:true});}catch(e){}return true;}
  function finish(){
    /* links that open a new tab cannot reach back into this page */
    Array.prototype.forEach.call(box.querySelectorAll('a[target="_blank"]'),function(a){var r=(a.getAttribute('rel')||'');if(!/\bnoopener\b/.test(r)){a.setAttribute('rel',(r+' noopener').trim());}});
    /* skip link to the content after the menu */
    var nav=box.querySelector('header.ga-nav'),main=nav?nav.nextElementSibling:null;
    if(main){if(!main.id){main.id='ga-main';}var sk=document.createElement('a');sk.className='ga-skip';sk.href='#'+main.id;sk.textContent='Skip to main content';box.insertBefore(sk,box.firstChild);}
  }
  function draw(k,first,anchor){
    var p='pages/'+k+'.html',h=sri(p);
    fetch(B+p+'?v='+V,h?{integrity:h,mode:'cors',credentials:'omit'}:{credentials:'omit'}).then(function(r){if(!r.ok){throw 0;}return r.text();}).then(function(t){
      t=t.replace(/(["'(])(images|img)\//g,function(m,q,d){return q+B+d+'/';});
      var show=function(){
        box.innerHTML=t;
        if(first){
          sweep();
          document.body.insertBefore(box,document.body.firstChild);
          document.body.style.margin='0';document.body.style.backgroundColor='#051929';
          /* Hide GoHighLevel's own page sections and backgrounds, but not its custom-code area, which holds the
             Ask Brad chat widget. */
          var hs=document.createElement('style');hs.id='ga-hide-ghl';hs.textContent='#__nuxt #preview-container,#__nuxt .preview-container,#__nuxt .bg-fixed,#__nuxt .bgCover,#__nuxt #nav-menu-popup{display:none!important}#__nuxt{min-height:0!important}';document.head.appendChild(hs);
        }
        key=k;head(k);finish();
        try{window.gaInit();}catch(e){}
        if(!goTo(anchor)&&!first){window.scrollTo(0,0);}
      };
      if(ready){show();}else{pending=show;}
    }).catch(function(){});
  }
  draw(key,true,frag(location.hash));
  window.addEventListener('popstate',function(){if(frag(location.hash)){return;}var k=hashKey()||(location.hash?null:base);if(k&&k!==key){draw(k,false);}});
  document.addEventListener('click',function(e){
    var a=e.target.closest?e.target.closest('#ga-root a[href]'):null;if(!a){return;}
    var href=a.getAttribute('href');
    /* a link to a spot on the same page (#finder, skip link) */
    if(href.charAt(0)==='#'&&href.charAt(1)!=='/'){if(goTo(href.slice(1))){e.preventDefault();}return;}
    if(href.charAt(0)!=='/'||href.charAt(1)==='/'){return;}
    var k=exact(href)||(clean(href)===''?'home':null);if(!k){return;}
    var an=frag(href);
    e.preventDefault();
    if(k===key){if(!goTo(an)){window.scrollTo(0,0);}return;}
    if(!preview&&LIVE_PATHS&&PATHS[k]){location.href=PATHS[k]+(an?'#'+an:'');return;}
    try{history.pushState(null,'','#/'+k);}catch(x){}
    draw(k,false,an);
  });
})();
