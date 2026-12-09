/* Golf Achievement page loader, v4 (2026-12-06). One line in the website's Body tracking code loads this file.
   It draws the whole Golf Achievement site inside a GoHighLevel website, from the files in the site/ folder beside it.
   The page is chosen from the GoHighLevel page address (for example /golfers or /break-100), or from a page name or
   address that begins with Home, Golfers, Coaches, Juniors, Results, Case Studies, Privacy or Terms ("Home 12.6.27").
   Menu links go to the matching GoHighLevel page when the website has one; otherwise the page is swapped in place. */
(function(){
  if(window.__gaLoaderV4||window.__gaLoaderV3){return;} window.__gaLoaderV4=true;
  /* Files are read from the same place this loader was loaded from, so a loader pinned to one commit reads that commit's files. */
  var cs=document.currentScript,B=((cs&&cs.src&&cs.src.indexOf('ga-loader.js')>0)?cs.src.replace(/ga-loader\.js.*$/,''):'https://cdn.jsdelivr.net/gh/pluthb-tech/Pluth-AIMomentumLabs@site-upload-2026-12-06/bradpluthgolf-site/')+'site/';
  var V='1796842832';
  var TITLES={"home":"Brad Pluth Golf | PGA Master Professional, Eden Prairie MN","golfers":"Golf Coaching for Golfers With Goals | Brad Pluth Golf","coaches":"AI for Golf Coaches | Brad Pluth, PGA Master Professional","juniors-and-families":"Junior Golf Coaching Minnesota | Brad Pluth Golf","results":"Coaching That Fits Your Swing | Brad Pluth Golf, Eden Prairie MN","privacy":"Privacy Policy | Brad Pluth Golf","terms":"Terms of Service | Brad Pluth Golf","case-studies":"Golf Coaching Case Studies | Brad Pluth Golf, Eden Prairie MN","golf-books":"Golf Books by Brad Pluth | AI for Golfers and Purposeful Conversations","case-study-roy":"Case Study: Roy, 129 to 78 in Five Years | Brad Pluth Golf","case-study-nicole-miller":"Case Study: Nicole Miller, Bethel University Golf | Brad Pluth Golf","case-study-chase-larson":"Case Study: Chase Larson, Division I College Golf | Brad Pluth Golf","case-study-charlie":"Case Study: Charlie, High School Golf | Brad Pluth Golf","case-study-leah":"Case Study: Leah, Short Game | Brad Pluth Golf","the-record":"The Record | Brad Pluth Golf","partners-and-resources":"Golf Training Partners and Resources | Brad Pluth Golf","coaching":"Golf Coaching and Lesson Prices | Brad Pluth Golf","new-golfer-assessment":"Golf Assessment for New Students | Brad Pluth Golf","golf-swing-analysis":"Golf Swing Analysis with TrackMan and GEARS | Brad Pluth Golf","online-golf-coaching":"Online Golf Coaching | Brad Pluth Golf","golf-schools":"Golf Schools | Brad Pluth Golf","programs":"Golf Improvement Programs: Break 100, 90, 80 and Par | Brad Pluth Golf","play-your-way-to-better-golf":"Play Your Way to Better Golf | Brad Pluth Golf","break-100":"Break 100 Golf Program | Brad Pluth Golf","break-90":"Break 90 Golf Program | Brad Pluth Golf","break-80":"Break 80 Golf Program | Brad Pluth Golf","break-par":"Break Par Golf Program | Brad Pluth Golf","ai-for-golfers":"AI for Golfers: A Guide for Golfers with Goals | Brad Pluth Golf","purposeful-conversations":"Purposeful Conversations: Golf Conversations for Families | Brad Pluth Golf","learn":"Learn Golf with Brad Pluth: Show, Articles and Free Resources | Brad Pluth Golf","driven-to-discover":"Driven to Discover: Golf Show with Brad Pluth | Brad Pluth Golf","about-brad-pluth":"About Brad Pluth, PGA Master Professional | Brad Pluth Golf","contact":"Contact Brad Pluth Golf | Brad Pluth Golf","membership":"AI for Golfers Membership and Learning Portal | Brad Pluth Golf","media":"Golf Videos, Magazine, Blog and Press | Brad Pluth Golf","summit-2026":"Proponent Group Summit 2026: AI for Golf Coaches | Brad Pluth Golf","faq":"Golf Coaching FAQ | Brad Pluth Golf","current-students":"Current Students | Brad Pluth Golf"}, ALIAS={"golfers-journey":"golfers","success-stories":"case-studies","golf-lessons-minnetonka":"coaching"};ALIAS['books']='golf-books';
  var RULES=[['juniors','juniors-and-families'],['casestud','case-studies'],['privacy','privacy'],['terms','terms'],['golfers','golfers'],['coaches','coaches'],['results','results'],['home','home']];
  function clean(s){return String(s==null?'':s).toLowerCase().replace(/^\/+|\/+$/g,'');}
  function exact(s){var k=clean(s);if(k.indexOf('journey-')===0){return 'golfers';}k=ALIAS[k]||k;return TITLES[k]?k:null;}
  function loose(s){var t=clean(s).replace(/[^a-z]/g,'');if(!t){return null;}for(var i=0;i<RULES.length;i++){if(t.indexOf(RULES[i][0])===0){return RULES[i][1];}}return null;}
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
  function hashKey(){return exact((location.hash||'').replace(/^#\/?/,''));}
  var hk=hashKey();if(hk&&(preview||!LIVE_PATHS)){key=hk;}
  if(!key||!TITLES[key]){return;}
  function add(tag,attrs){var e=document.createElement(tag);for(var k in attrs){e.setAttribute(k,attrs[k]);}document.head.appendChild(e);return e;}
  add('link',{rel:'preconnect',href:'https://fonts.googleapis.com'});add('link',{rel:'preconnect',href:'https://fonts.gstatic.com',crossorigin:''});
  add('link',{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap'});
  var need=3,ready=false,pending=null;
  function one(){need--;if(need<=0){ready=true;if(pending){var p=pending;pending=null;p();}}}
  var c1=add('link',{rel:'stylesheet',href:B+'css/site.css?v='+V});c1.onload=one;c1.onerror=one;
  var c2=add('link',{rel:'stylesheet',href:B+'css/old.css?v='+V});c2.onload=one;c2.onerror=one;
  var sj=add('script',{src:B+'js/site.js?v='+V});sj.onload=one;sj.onerror=one;
  setTimeout(function(){if(!ready){need=0;one();}},6000);
  var box=document.createElement('div');box.id='ga-root';
  /* An earlier loader (v2) may still be pasted in a code box on a page. It draws into #ga-site: take that out whenever it appears. */
  function sweep(){var o;while((o=document.getElementById('ga-site'))){o.parentNode.removeChild(o);}}
  try{new MutationObserver(sweep).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}
  function draw(k,first){
    fetch(B+'pages/'+k+'.html?v='+V).then(function(r){if(!r.ok){throw 0;}return r.text();}).then(function(t){
      t=t.replace(/(["'(])(images|img)\//g,function(m,q,d){return q+B+d+'/';});
      var show=function(){
        box.innerHTML=t;
        if(first){
          sweep();
          document.body.insertBefore(box,document.body.firstChild);
          document.body.style.margin='0';document.body.style.backgroundColor='#051929';
          var nx=document.getElementById('__nuxt');if(nx){nx.style.display='none';}
        }else{window.scrollTo(0,0);}
        key=k;if(!first||!document.title){document.title=TITLES[k];}
        try{window.gaInit();}catch(e){}
      };
      if(ready){show();}else{pending=show;}
    }).catch(function(){});
  }
  draw(key,true);
  window.addEventListener('popstate',function(){var k=hashKey()||(location.hash?null:base);if(k&&k!==key){draw(k,false);}});
  document.addEventListener('click',function(e){
    var a=e.target.closest?e.target.closest('#ga-root a[href^="/"]'):null;if(!a){return;}
    var k=exact(a.getAttribute('href'))||(clean(a.getAttribute('href'))===''?'home':null);if(!k){return;}
    e.preventDefault();
    if(k===key){window.scrollTo(0,0);return;}
    if(!preview&&LIVE_PATHS&&PATHS[k]){location.href=PATHS[k];return;}
    try{history.pushState(null,'','#/'+k);}catch(x){}
    draw(k,false);
  });
})();
