/* Golf Achievement page loader, v3 (2026-12-06).
   One line in the website's Body tracking code loads this file. It draws each page of the site from the files in this folder.
   The page is chosen from the GoHighLevel page name or address: names or paths that begin with Home, Golfers, Coaches,
   Juniors, Results, Case Studies, Privacy or Terms (for example "Home 12.6.27" at /home-12627).
   Menu links go to the matching GoHighLevel page when one exists; otherwise the page is swapped in place. */
(function(){
  if(window.__gaLoaderV3){return;} window.__gaLoaderV3=true;
  var B='https://cdn.jsdelivr.net/gh/pluthb-tech/Pluth-AIMomentumLabs@site-upload-2026-12-06/bradpluthgolf-site/';
  var KEYS=['home','golfers','coaches','juniors-and-families','results','case-studies','privacy','terms'];
  var RULES=[['juniors','juniors-and-families'],['casestud','case-studies'],['privacy','privacy'],['terms','terms'],['golfers','golfers'],['coaches','coaches'],['results','results'],['home','home']];
  var TITLES={'home':'Brad Pluth Golf | PGA Master Professional, Eden Prairie MN','golfers':'Golf Coaching for Golfers With Goals | Brad Pluth Golf','coaches':'AI for Golf Coaches | Brad Pluth, PGA Master Professional','juniors-and-families':'Junior Golf Coaching Minnesota | Brad Pluth Golf','results':'Coaching That Fits Your Swing | Brad Pluth Golf, Eden Prairie MN','case-studies':'Golf Coaching Case Studies | Brad Pluth Golf, Eden Prairie MN','privacy':'Privacy Policy | Brad Pluth Golf','terms':'Terms of Service | Brad Pluth Golf'};
  function keyOf(s){
    var t=String(s==null?'':s).toLowerCase().replace(/[^a-z]/g,'');
    if(!t){return null;}
    for(var i=0;i<RULES.length;i++){if(t.indexOf(RULES[i][0])===0){return RULES[i][1];}}
    return null;
  }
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
    g.steps.forEach(function(s){var k=keyOf(s.name)||keyOf(s.url);if(k&&!PATHS[k]&&typeof s.url==='string'&&s.url){PATHS[k]=s.url;}});
    if(!key){var cur=null;g.steps.forEach(function(s){if(s.id===g.pageId){cur=s;}});key=keyOf(g.pageName)||(cur?(keyOf(cur.name)||keyOf(cur.url)):null);}
  }
  if(!key){var seg=location.pathname.replace(/\/+$/,'').split('/').pop();key=seg===''?(preview?null:'home'):keyOf(seg);}
  if(!key){key=keyOf(document.title);}
  if(!key&&preview){key='home';}
  if(!key||KEYS.indexOf(key)<0){return;}
  var box=document.createElement('div');box.id='ga-site';
  function draw(k,first){
    fetch(B+'ga-page-'+k+'.txt').then(function(r){if(!r.ok){throw 0;}return r.text();}).then(function(t){
      t=t.replace(/GAIMG\/([A-Za-z0-9._-]+)/g,function(m,n){return B+n;});
      var tmp=document.createElement('div');tmp.innerHTML=t;
      var scripts=[].slice.call(tmp.querySelectorAll('script'));
      scripts.forEach(function(s){s.parentNode.removeChild(s);});
      box.innerHTML='';while(tmp.firstChild){box.appendChild(tmp.firstChild);}
      if(first){
        [].slice.call(document.querySelectorAll('#ga-site')).forEach(function(old){if(old!==box&&old.parentNode){old.parentNode.removeChild(old);}});
        document.body.insertBefore(box,document.body.firstChild);
        var nx=document.getElementById('__nuxt');if(nx){nx.style.display='none';}
      }else{window.scrollTo(0,0);}
      scripts.forEach(function(s){var n=document.createElement('script');n.text=s.text;box.appendChild(n);});
      key=k;if(!first||!document.title){document.title=TITLES[k]||document.title;}
    }).catch(function(){});
  }
  draw(key,true);
  document.addEventListener('click',function(e){
    var a=e.target.closest?e.target.closest('#ga-site a[href^="/"]'):null;if(!a){return;}
    var k=a.getAttribute('href').replace(/^\/+|\/+$/g,'')||'home';if(KEYS.indexOf(k)<0){return;}
    e.preventDefault();
    if(k===key){window.scrollTo(0,0);return;}
    if(!preview&&PATHS[k]){location.href=PATHS[k];return;}
    draw(k,false);
  });
})();
