window.gaInit=function(){
(function(){
  var root=document.currentScript?document.currentScript.parentNode:document;
  function all(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
  /* case study slider: arrows, and a slow advance that stops on hover, focus or reduced motion */
  all('.ga-cs').forEach(function(w){
    var t=w.querySelector('.ga-cs-track');if(!t){return;}
    var calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,hold=false;
    function step(d){var c=t.firstElementChild,st=c?c.getBoundingClientRect().width+20:t.clientWidth,max=t.scrollWidth-t.clientWidth;
      var x=t.scrollLeft+d*st;if(x>max+8){x=0;}if(x<-8){x=max;}t.scrollTo({left:x,behavior:calm?'auto':'smooth'});}
    all('[data-ga-cs]',w).forEach(function(b){b.addEventListener('click',function(){hold=true;step(b.getAttribute('data-ga-cs')==='next'?1:-1);});});
    ['mouseenter','focusin','touchstart'].forEach(function(e){w.addEventListener(e,function(){hold=true;},{passive:true});});
    w.addEventListener('mouseleave',function(){hold=false;});
    if(!calm){var iv=setInterval(function(){if(!document.body.contains(t)){clearInterval(iv);return;}if(!hold&&!document.hidden){step(1);}},6500);}
  });
  /* rotating header */
  all('.ga-slider').forEach(function(sl){
    var slides=all('.ga-slide',sl),dots=all('[data-ga="dot"]',sl),cap=sl.querySelector('[data-ga="cap"]'),tog=sl.querySelector('[data-ga="toggle"]'),timer=sl.querySelector('.ga-timer'),stage=sl.querySelector('.ga-stage');
    var i=0,n=slides.length,flip=0,hover=false,calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,paused=!!calm;
    function load(k){var im=slides[k].querySelector('img');if(im&&!im.getAttribute('src')&&im.getAttribute('data-ga-src')){im.setAttribute('src',im.getAttribute('data-ga-src'));}}
    function bar(){if(!timer)return;timer.classList.remove('ga-run0','ga-run1');if(!paused){flip=1-flip;timer.classList.add('ga-run'+flip);}}
    function show(k){i=(k+n)%n;load(i);load((i+1)%n);slides.forEach(function(s,j){s.classList.toggle('is-on',j===i);s.setAttribute('aria-hidden',j===i?'false':'true');});
      dots.forEach(function(d,j){d.classList.toggle('is-on',j===i);if(j===i){d.setAttribute('aria-current','true');}else{d.removeAttribute('aria-current');}});
      if(cap){cap.textContent=slides[i].getAttribute('data-cap')||'';}bar();}
    function label(){if(!tog)return;tog.textContent=paused?'Play':'Pause';tog.setAttribute('aria-label',paused?'Play the rotating header':'Pause the rotating header');}
    sl.addEventListener('click',function(e){var b=e.target.closest('[data-ga]');if(!b||!sl.contains(b))return;var a=b.getAttribute('data-ga');
      if(a==='prev'){show(i-1);}else if(a==='next'){show(i+1);}else if(a==='dot'){show(parseInt(b.getAttribute('data-i'),10));}else if(a==='toggle'){paused=!paused;label();bar();}});
    if(stage){stage.addEventListener('mouseenter',function(){hover=true;});stage.addEventListener('mouseleave',function(){hover=false;});}
    label();bar();load(1);
    setInterval(function(){if(!paused&&!hover&&!document.hidden){show(i+1);}},6500);
  });
  /* the system library: one cover at a time */
  all('.ga-lib').forEach(function(l){
    var tabs=all('.ga-libt',l),panes=all('.ga-libp',l);
    tabs.forEach(function(b,k){b.addEventListener('click',function(){tabs.forEach(function(t,m){t.classList.toggle('is-on',m===k);t.setAttribute('aria-pressed',m===k?'true':'false');});panes.forEach(function(p,m){p.classList.toggle('is-on',m===k);});});});
  });
  /* the nine-step path: picture hotspots, number buttons, previous and next */
  all('.ga-journey').forEach(function(j){
    var steps=all('.ga-step',j),cards=all('.ga-stepcard',j),hots=all('.ga-hot',j);
    function pick(k,scroll){
      steps.forEach(function(s,m){s.classList.toggle('is-on',m===k);s.setAttribute('aria-pressed',m===k?'true':'false');});
      cards.forEach(function(c,m){c.classList.toggle('is-on',m===k);});
      hots.forEach(function(h){var on=parseInt(h.getAttribute('data-k'),10)===k;h.classList.toggle('is-on',on);h.setAttribute('aria-pressed',on?'true':'false');});
      if(scroll&&cards[k]){var r=cards[k].getBoundingClientRect();if(r.top<90||r.top>window.innerHeight*0.7){cards[k].scrollIntoView({behavior:'smooth',block:'start'});}}
    }
    function cur(){var c=0;steps.forEach(function(s,m){if(s.classList.contains('is-on')){c=m;}});return c;}
    steps.forEach(function(b,k){b.addEventListener('click',function(){pick(k,false);});});
    hots.forEach(function(h){h.addEventListener('click',function(){pick(parseInt(h.getAttribute('data-k'),10),true);});});
    all('[data-ga-step]',j).forEach(function(b){b.addEventListener('click',function(){var n=steps.length;pick((cur()+(b.getAttribute('data-ga-step')==='next'?1:n-1))%n,false);});});
  });
  /* Programs page: three-question program finder. Runs in the browser only; answers are not sent or stored anywhere. */
  all('.g-finder').forEach(function(f){
    if(f.getAttribute('data-ga-on')){return;}f.setAttribute('data-ga-on','1');
    var out=f.querySelector('.g-fout');if(!out){return;}
    var GOAL={'100':['Break 100','/break-100'],'90':['Break 90','/break-90'],'80':['Break 80','/break-80'],'par':['Break Par','/break-par']};
    var LIM={tee:'Tee shots',app:'Approach shots',wedge:'Wedges and short game',putt:'Putting'};
    var TIME={short:'less than an hour',mid:'one to three hours',long:'more than three hours'};
    function val(n){var c=f.querySelector('input[name="'+n+'"]:checked');return c?c.value:null;}
    function el(tag,text,attrs){var e=document.createElement(tag);if(text){e.textContent=text;}for(var k in (attrs||{})){e.setAttribute(k,attrs[k]);}return e;}
    function render(){
      var g=val('goal'),t=val('time'),l=val('lim');
      while(out.firstChild){out.removeChild(out.firstChild);}
      if(!g||!t||!l){if(g||t||l){out.appendChild(el('p','Answer all three questions to see your starting point.'));}return;}
      var p=GOAL[g];
      out.appendChild(el('h3','Your pathway: '+p[0]));
      out.appendChild(el('p',l==='unsure'?'Starting priority: not identified yet. The New Student Evaluation and Play Your Way to Better Golf are built to find the one area costing you the most strokes.':'Starting priority: '+LIM[l]+', from the Four Shot Model (Putting, Wedges, Approach, Tee).'));
      out.appendChild(el('p','Practice time: '+TIME[t]+' a week. Brad builds your plan around the time you have, starting from a measured baseline at your New Student Evaluation.'));
      var act=el('div','',{'class':'g-fout-actions'});
      act.appendChild(el('a','See the '+p[0]+' program',{'class':'btn btn-secondary',href:p[1]}));
      if(l==='unsure'){act.appendChild(el('a','Play Your Way to Better Golf',{'class':'btn btn-secondary',href:'/play-your-way-to-better-golf'}));}
      act.appendChild(el('a','Book an Assessment',{'class':'btn btn-primary',href:'/new-golfer-assessment#book'}));
      out.appendChild(act);
    }
    f.addEventListener('change',render);
    f.addEventListener('submit',function(e){e.preventDefault();render();});
  });
  /* rolling golf ball on a moving green reading, drawn behind the whole page (Brad, 2026-12-06) */
  (function(){
    if(!document.body||document.getElementById('ga-green')){return;}
    var c=document.createElement('canvas');c.id='ga-green';c.setAttribute('aria-hidden','true');
    document.body.insertBefore(c,document.body.firstChild);
    var x=c.getContext('2d');if(!x){return;}
    var calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var W=0,H=0,D=1,T=0,last=0,ball=null,hole=null,rest=0,trail=[];
    function size(){D=Math.min(window.devicePixelRatio||1,1.5);W=window.innerWidth;H=window.innerHeight;c.width=Math.round(W*D);c.height=Math.round(H*D);x.setTransform(D,0,0,D,0,0);}
    function ht(px,py){var a=px/260,b=py/230;return Math.sin(a+T*.21)+Math.cos(b-T*.17)+.7*Math.sin((a+b)*.8+T*.13)+.45*Math.cos(a*1.9-b*1.3+T*.09);}
    function putt(){
      hole={x:W*(.22+Math.random()*.56),y:H*(.28+Math.random()*.44)};
      var ang=Math.random()*6.283,far=Math.max(W,H)*.75;
      ball={x:Math.min(W+30,Math.max(-30,hole.x+Math.cos(ang)*far)),y:Math.min(H+30,Math.max(-30,hole.y+Math.sin(ang)*far)),vx:0,vy:0,rot:0,drop:0};
      trail=[];
    }
    function step(dt){
      if(!ball){rest-=dt;if(rest<=0){putt();}return;}
      if(ball.drop>0){ball.drop+=dt*2.2;if(ball.drop>=1){ball=null;rest=1.8;}return;}
      var dx=hole.x-ball.x,dy=hole.y-ball.y,dist=Math.sqrt(dx*dx+dy*dy)||1;
      if(dist<9){ball.drop=.01;return;}
      var e=6,gx=(ht(ball.x+e,ball.y)-ht(ball.x-e,ball.y))/(2*e),gy=(ht(ball.x,ball.y+e)-ht(ball.x,ball.y-e))/(2*e);
      var spd=Math.max(46,Math.min(170,dist*.85)),brk=Math.min(1,dist/260);
      ball.vx+=((dx/dist)*spd-ball.vx)*1.5*dt-gx*16000*brk*dt;
      ball.vy+=((dy/dist)*spd-ball.vy)*1.5*dt-gy*16000*brk*dt;
      ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;
      ball.rot+=Math.sqrt(ball.vx*ball.vx+ball.vy*ball.vy)*dt/10;
      trail.push(ball.x,ball.y);if(trail.length>120){trail.splice(0,2);}
    }
    function draw(){
      x.fillStyle='#051929';x.fillRect(0,0,W,H);
      var S=W<700?24:30,cols=Math.ceil(W/S)+1,rows=Math.ceil(H/S)+1,g=[],i,j,l;
      for(j=0;j<=rows;j++){for(i=0;i<=cols;i++){g.push(ht(i*S,j*S));}}
      var n=cols+1,LV=[-2.4,-1.8,-1.2,-.6,0,.6,1.2,1.8,2.4];
      x.lineWidth=1.2;
      for(l=0;l<LV.length;l++){
        var L=LV[l];x.beginPath();
        for(j=0;j<rows;j++){for(i=0;i<cols;i++){
          var a=g[j*n+i]-L,b=g[j*n+i+1]-L,cc=g[(j+1)*n+i+1]-L,d=g[(j+1)*n+i]-L,p=[];
          if((a<0)!==(b<0)){p.push(i*S+S*a/(a-b),j*S);}
          if((b<0)!==(cc<0)){p.push((i+1)*S,j*S+S*b/(b-cc));}
          if((d<0)!==(cc<0)){p.push(i*S+S*d/(d-cc),(j+1)*S);}
          if((a<0)!==(d<0)){p.push(i*S,j*S+S*a/(a-d));}
          if(p.length>=4){x.moveTo(p[0],p[1]);x.lineTo(p[2],p[3]);if(p.length===8){x.moveTo(p[4],p[5]);x.lineTo(p[6],p[7]);}}
        }}
        x.strokeStyle=l%3===1?'rgba(212,175,55,.34)':'rgba(72,199,142,.46)';x.stroke();
      }
      /* fall-line arrows, as on a green-reading book */
      x.strokeStyle='rgba(72,199,142,.4)';x.lineWidth=1.3;x.beginPath();
      for(j=2;j<rows;j+=4){for(i=2;i<cols;i+=4){
        var px=i*S,py=j*S,ux=-(g[j*n+i+1]-g[j*n+i-1]),uy=-(g[(j+1)*n+i]-g[(j-1)*n+i]),m=Math.sqrt(ux*ux+uy*uy);
        if(m<.02){continue;}ux/=m;uy/=m;var len=Math.min(16,6+m*26),ex=px+ux*len,ey=py+uy*len;
        x.moveTo(px,py);x.lineTo(ex,ey);x.moveTo(ex-ux*5-uy*3.4,ey-uy*5+ux*3.4);x.lineTo(ex,ey);x.lineTo(ex-ux*5+uy*3.4,ey-uy*5-ux*3.4);
      }}
      x.stroke();
      if(!hole){return;}
      /* hole and flag */
      x.fillStyle='rgba(0,0,0,.6)';x.beginPath();x.ellipse(hole.x,hole.y,13,8,0,0,6.283);x.fill();
      x.strokeStyle='rgba(212,175,55,.6)';x.lineWidth=1.4;x.beginPath();x.ellipse(hole.x,hole.y,13,8,0,0,6.283);x.stroke();
      x.beginPath();x.moveTo(hole.x,hole.y);x.lineTo(hole.x,hole.y-44);x.stroke();
      x.fillStyle='rgba(212,175,55,.6)';x.beginPath();x.moveTo(hole.x,hole.y-44);x.lineTo(hole.x+18,hole.y-37);x.lineTo(hole.x,hole.y-30);x.closePath();x.fill();
      if(!ball){return;}
      /* the line the ball has rolled */
      x.fillStyle='rgba(230,198,90,.55)';
      for(i=0;i<trail.length;i+=6){x.globalAlpha=i/trail.length;x.beginPath();x.arc(trail[i],trail[i+1],1.6,0,6.283);x.fill();}
      x.globalAlpha=1;
      var r=(W<700?8:10)*(1-ball.drop*.6);x.globalAlpha=1-ball.drop;
      x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(ball.x+3,ball.y+4,r,r*.8,0,0,6.283);x.fill();
      var gr=x.createRadialGradient(ball.x-r*.35,ball.y-r*.4,r*.2,ball.x,ball.y,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#c9d2d6');
      x.fillStyle=gr;x.beginPath();x.arc(ball.x,ball.y,r,0,6.283);x.fill();
      x.fillStyle='rgba(110,122,128,.6)';
      for(i=0;i<5;i++){var q=ball.rot+i*1.2566;x.beginPath();x.arc(ball.x+Math.cos(q)*r*.52,ball.y+Math.sin(q)*r*.52,r*.11,0,6.283);x.fill();}
      x.globalAlpha=1;
    }
    function frame(ts){
      window.requestAnimationFrame(frame);
      if(document.hidden||ts-last<33){return;}
      var dt=Math.min(.05,(ts-last)/1000);last=ts;T+=dt;step(dt);draw();
    }
    size();window.addEventListener('resize',function(){size();if(calm){draw();}});
    if(calm){draw();}else{rest=.6;window.requestAnimationFrame(frame);}
  })();
})();
};
