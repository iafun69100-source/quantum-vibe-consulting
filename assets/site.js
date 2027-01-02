(function(){
'use strict';
var d=document,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
var here=d.currentScript&&d.currentScript.src||'';
var html=d.documentElement,rtl=html.dir==='rtl',lang=html.lang,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,TO=(window.QVC_CONTACT||'').trim();
function nf(n,k){return new Intl.NumberFormat(lang==='ar'?'ar-MA-u-nu-latn':lang,{maximumFractionDigits:k||0,minimumFractionDigits:k||0}).format(n).replace('-','−')}
function ltr(s){return'\u2066'+s+'\u2069'}

/* adresse de contact, lue dans contact.js */
if(TO){$$('a[data-mail]').forEach(function(a){a.href='mailto:'+TO;a.textContent=TO;a.dir='ltr'});$$('[data-mailbox]').forEach(function(x){x.hidden=false})}

/* menu */
var nav=$('#nav'),bg=$('#burger');
function menu(o){nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?bg.dataset.c:bg.dataset.o}
bg.addEventListener('click',function(){menu(!nav.classList.contains('open'))});
var ds=$$('details',nav);
ds.forEach(function(x){x.addEventListener('toggle',function(){if(x.open)ds.forEach(function(y){if(y!==x)y.open=false})})});
d.addEventListener('click',function(e){ds.forEach(function(x){if(!x.contains(e.target))x.open=false})});
d.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var o=ds.filter(function(x){return x.open})[0];if(o){o.open=false;$('summary',o).focus()}else if(nav.classList.contains('open')){menu(false);bg.focus()}});

/* ancre reçue dans l'adresse : se replacer une fois les polices chargées, sauf si la personne a déjà bougé */
if(location.hash.length>1)(function(){
 var t=d.getElementById(location.hash.slice(1)),moved=false;if(!t)return;
 ['wheel','touchstart','keydown','pointerdown'].forEach(function(n){addEventListener(n,function(){moved=true},{once:true,passive:true})});
 function go(){if(!moved)t.scrollIntoView({behavior:'auto',block:'start'})}
 addEventListener('load',function(){if(d.fonts)d.fonts.ready.then(function(){setTimeout(go,60)});else go()});
})();

function label(b,off){b.setAttribute('aria-pressed',off);b.setAttribute('aria-label',off?b.dataset.play:b.dataset.pause)}

/* film de présentation : le lien de l'accueil le lance */
(function(){var g=$('.vgo'),v=$('.film video');if(g&&v)g.addEventListener('click',function(){var p=v.play();if(p)p.catch(function(){})})})();

/* vidéos d'en-tête */
$$('.ph video').forEach(function(v){
 var b=$('.pp',v.closest('.ph')),off=calm;
 function run(){if(off)v.pause();else{var p=v.play();if(p)p.catch(function(){if(v.paused&&!d.hidden){off=true;label(b,true)}})}label(b,off)}
 b.hidden=false;b.addEventListener('click',function(){off=!off;run()});run();
});

/* accueil : scène 3D des expertises. L'image fixe reste en place si la 3D n'est pas disponible. */
var d3=$('.d3v');
if(d3)(function(){
 var img=$('img',d3),c=$('canvas',d3),hint=$('.fine',d3),b=$('.pp',d3),lis=$$('.d3l li'),sc=null,cur=0,off=calm,seen=false,auto=!calm,timer=0,asked=false,co=navigator.connection,A=here.replace(/site\.js.*$/,'');
 function pick(i,first){cur=i;lis.forEach(function(l,k){var o=k===i;l.classList.toggle('on',o);$('button',l).setAttribute('aria-expanded',o);$('div',l).hidden=!o});if(!first||i)img.src=A+'3d/stop-'+i+'.webp';if(sc)sc.go(i)}
 function plan(){clearTimeout(timer);if(auto&&!off&&seen&&sc)timer=setTimeout(function(){pick((cur+1)%lis.length);plan()},9000)}
 function run(){if(sc)sc.setRunning(seen&&!d.hidden&&!off);plan()}
 lis.forEach(function(l,i){$('button',l).addEventListener('click',function(){auto=false;pick(i);run()})});
 pick(0,true);
 function mount(){
  try{sc=window.QVCScene.create({canvas:c,calm:calm,rtl:rtl,onReady:function(){d3.classList.add('live')},onLost:function(){d3.classList.remove('live')},onRestored:function(){d3.classList.add('live')}})}catch(e){sc=null;c.hidden=true;return}
  hint.hidden=calm;if(!calm){b.hidden=false;label(b,off);b.addEventListener('click',function(){off=!off;label(b,off);run()})}
  c.addEventListener('pointerdown',function(){auto=false;plan()});
  new ResizeObserver(function(){sc.resize()}).observe(c);sc.go(cur);run();
 }
 function load(){if(asked||!A||co&&co.saveData)return;asked=true;c.hidden=false;var s=d.createElement('script');s.src=A+'scene.js';s.onload=mount;d.head.appendChild(s)}
 if(!window.IntersectionObserver)return;
 var o=new IntersectionObserver(function(e){if(e[e.length-1].isIntersecting){o.disconnect();load()}},{rootMargin:'500px'});o.observe(d3);
 new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;run()}).observe(d3);
 d.addEventListener('visibilitychange',run);
})();

/* parcours : les scènes jouent quand on les voit, le trait suit la lecture */
var voy=$('.voy');
if(voy)(function(){
 var b=$('.pp',voy),off=calm,tl=$('.tl',voy),vs=$$('video',voy),q=0;
 function play(v){if(off||!v.seen)v.pause();else{var p=v.play();if(p)p.catch(function(){})}}
 var o=new IntersectionObserver(function(es){es.forEach(function(e){e.target.seen=e.isIntersecting;if(e.isIntersecting)e.target.closest('li').classList.add('on');play(e.target)})},{threshold:.35});
 vs.forEach(function(v){o.observe(v)});
 b.hidden=false;label(b,off);b.addEventListener('click',function(){off=!off;label(b,off);vs.forEach(play)});
 function prog(){q=0;var r=tl.getBoundingClientRect();tl.style.setProperty('--p',Math.max(0,Math.min(1,(innerHeight*.6-r.top)/r.height)).toFixed(4))}
 function ask(){if(!q)q=requestAnimationFrame(prog)}addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);prog();
})();

/* accueil : modèle radio en espace libre. 1 px = 2,2 m, 5 GHz, PIRE 30 dBm */
var cv=$('#waves');
if(cv)(function(){
 var hero=$('.hero'),stage=$('.stage'),c=cv.getContext('2d'),W=0,H=0,E,R={x:0,y:0},T={x:0,y:0},free=true,off=calm,t=0,last=0,raf=0,seen=true;
 var out=$('#rx'),dis=$('#dist'),q=$('#qual'),bars=$$('.sig i'),names=q.dataset.q.split('|'),pp=$('#hpp');
 function size(){
  var r=stage.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*k;cv.height=H*k;c.setTransform(k,0,0,k,0,0);
  var s=Math.max(W/16,H/9),iw=16*s,ih=9*s,ex=(W-iw)*.7+iw*.6555,ey=(H-ih)*.2+ih*.178;
  if(rtl)ex=W-((W-iw)*.7+iw*.6555);
  E={x:ex,y:ey};if(free){auto();R.x=T.x;R.y=T.y}draw();
 }
 function auto(){var m=rtl?-1:1,reach=rtl?W-E.x:E.x;var wide=W>860;T.x=E.x-m*reach*((wide?.17:.42)+(wide?.11:.3)*Math.sin(t*.00023));T.y=E.y+(H-E.y)*(.42+.2*Math.sin(t*.00037))}
 function draw(){
  c.clearRect(0,0,W,H);
  var m=rtl?0:Math.PI,max=Math.hypot(W,H),gap=74,ph=(t*.035)%gap;
  for(var r=ph+18;r<max;r+=gap){var a=.62*Math.exp(-r/430);if(a<.015)break;c.beginPath();c.arc(E.x,E.y,r,m-.95,m+.95);c.lineWidth=1+2.2*Math.exp(-r/260);c.strokeStyle='rgba(83,227,220,'+a.toFixed(3)+')';c.stroke()}
  c.beginPath();c.moveTo(E.x,E.y);c.lineTo(R.x,R.y);c.setLineDash([3,7]);c.lineWidth=1.4;c.strokeStyle='rgba(255,130,88,.8)';c.stroke();c.setLineDash([]);
  c.beginPath();c.arc(E.x,E.y,6,0,7);c.fillStyle='#53e3dc';c.fill();
  c.beginPath();c.arc(R.x,R.y,19,0,7);c.fillStyle='rgba(255,102,51,.2)';c.fill();c.lineWidth=2;c.strokeStyle='#ff6633';c.stroke();
  c.beginPath();c.arc(R.x,R.y,6,0,7);c.fillStyle='#ff6633';c.fill();
  var m2=Math.max(25,Math.hypot(R.x-E.x,R.y-E.y)*2.2),p=30-(20*Math.log10(m2)+20*Math.log10(5000)-27.55),n=p>-60?3:p>-70?2:p>-82?1:0;
  out.textContent=ltr(nf(Math.round(p))+' dBm');dis.textContent=ltr(nf(Math.round(m2/5)*5)+' m');q.textContent=names[n];bars.forEach(function(b,i){b.classList.toggle('on',i<=n)});
 }
 function tick(now){raf=0;var dt=Math.min(50,now-last||16);last=now;if(!off){t+=dt;if(free)auto()}R.x+=(T.x-R.x)*.12;R.y+=(T.y-R.y)*.12;draw();go()}
 function go(){if(!raf&&seen&&(!off||Math.abs(T.x-R.x)+Math.abs(T.y-R.y)>.5))raf=requestAnimationFrame(tick)}
 function move(e){var r=stage.getBoundingClientRect(),y=e.clientY-r.top;if(y<0||y>H)return;free=false;T.x=e.clientX-r.left;T.y=y;go()}
 hero.addEventListener('pointermove',move);hero.addEventListener('pointerdown',move);
 hero.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){free=true;go()}});
 pp.hidden=false;label(pp,off);pp.addEventListener('click',function(){off=!off;if(!off)free=true;label(pp,off);go()});
 new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;go()}).observe(hero);
 new ResizeObserver(size).observe(stage);size();go();
})();

/* calculateurs */
function num(f,n,a,b){var e=f.elements[n],s=e.value.trim().replace(',','.'),v=/^[-+]?\d*\.?\d+$/.test(s)?+s:NaN,ok=v>=a&&v<=b;e.setAttribute('aria-invalid',!ok);return ok?v:NaN}
function put(r,k,v){$('[data-o="'+k+'"]',r).textContent=v}
var calc={
 link:function(f,r){
  var F=num(f,'f',1,300000),D=num(f,'d',.001,100000),tx=num(f,'tx',-60,120),g1=num(f,'g1',-30,80),g2=num(f,'g2',-30,80),l=num(f,'l',0,200),s=num(f,'s',-174,30),ok=isFinite(F+D+tx+g1+g2+l+s);
  var L=20*Math.log10(D)+20*Math.log10(F)+32.45,ei=tx+g1-l,rx=ei-L+g2,m=rx-s,fr=.6*17.32*Math.sqrt(D/(4*F/1000));
  put(r,'m',ok?ltr((m>=0?'+':'')+nf(m,1)+' dB'):'–');put(r,'eirp',ok?ltr(nf(ei,1)+' dBm'):'–');put(r,'fspl',ok?ltr(nf(L,1)+' dB'):'–');put(r,'rx',ok?ltr(nf(rx,1)+' dBm'):'–');put(r,'fr',ok?ltr(nf(fr,fr<10?1:0)+' m'):'–');
  var v=JSON.parse(r.dataset.v),i=m<0?0:m<10?1:m<20?2:3,g=$('.gauge',r);put(r,'v',ok?v[i]:'');g.classList.toggle('bad',!ok||i<2);$('i',g).style.width=(ok?Math.max(3,Math.min(100,m*2.5)):0)+'%';
 },
 sub:function(f,r){
  var e=f.elements.ip,M=/^\s*(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*\/\s*(\d{1,2})\s*$/.exec(e.value),ok=!!M&&M.slice(1,5).every(function(x){return+x<256})&&+M[5]<=32;
  e.setAttribute('aria-invalid',!ok);$('.msg',f).hidden=ok;
  if(!ok){['net','mask','bc','range','n'].forEach(function(k){put(r,k,'–')});return}
  var p=+M[5],ip=M[1]*16777216+M[2]*65536+M[3]*256+ +M[4],sz=Math.pow(2,32-p),net=Math.floor(ip/sz)*sz,bc=net+sz-1;
  function s(n){return[n/16777216,n/65536,n/256,n].map(function(x){return Math.floor(x)%256}).join('.')}
  put(r,'net',ltr(s(net)+'/'+p));put(r,'mask',ltr(s(4294967296-sz)));put(r,'bc',p>30?r.dataset.none:ltr(s(bc)));
  put(r,'range',ltr(p===32?s(net):p===31?s(net)+' – '+s(bc):s(net+1)+' – '+s(bc-1)));put(r,'n',nf(p===32?1:p===31?2:sz-2));
 },
 pw:function(f,r){
  var n=+f.elements.len.value,A='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'+(f.elements.sym.checked?'!#$%&*+-=?@_':''),lim=256-256%A.length,o='',b=new Uint8Array(1);
  while(o.length<n){crypto.getRandomValues(b);if(b[0]<lim)o+=A[b[0]%A.length]}
  $('[data-o="n"]',f).textContent=n;put(r,'pw',o);var h=Math.floor(n*Math.log2(A.length)),i=h<50?0:h<75?1:h<110?2:3;
  put(r,'bits',h+' '+r.dataset.bit);put(r,'v',JSON.parse(r.dataset.v)[i]);$('.gauge',r).classList.toggle('bad',i<2);$('.gauge i',r).style.width=Math.min(100,h/1.28)+'%';
 },
 auto:function(f,r){
  var m=num(f,'m',.1,2400),w=num(f,'w',.1,10000),p=num(f,'pp',1,100000),c=num(f,'pc',0,100),h=m*w*p*c/100*46/60,ok=isFinite(h);
  put(r,'h',ok?nf(h):'–');put(r,'d',ok?nf(h/7)+' '+r.dataset.d:'');
 },
 test:function(f,r){
  var a=num(f,'r',1,99.9999),c=num(f,'c',1,99.9999),n=Math.ceil(Math.log(1-c/100)/Math.log(a/100)-1e-9);put(r,'n',isFinite(n)?nf(n):'–');
 }
};
function copy(t,b,cb){
 function done(){if(b){var o=b.dataset.t||(b.dataset.t=b.textContent);b.textContent=b.dataset.ok;setTimeout(function(){b.textContent=o},1800)}if(cb)cb()}
 function old(){var x=d.createElement('textarea');x.value=t;x.setAttribute('readonly','');x.style.position='fixed';x.style.opacity=0;d.body.appendChild(x);x.select();try{if(d.execCommand('copy'))done()}finally{x.remove()}}
 if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(t).then(done,old);else old();
}
$$('.tool').forEach(function(t){
 var f=$('form',t),r=$('.out',t),k=t.dataset.tool,b=$('.cpw',t);function run(){calc[k](f,r)}
 f.addEventListener('input',run);f.addEventListener('submit',function(e){e.preventDefault();run()});run();
 if(b)b.addEventListener('click',function(){copy($('.pwd',t).textContent,b)});
});

/* formulaire de contact */
var F=$('#cf');
if(F)(function(){
 var st=$('#cs'),x=F.dataset,el=F.elements,s=new URLSearchParams(location.search).get('s');
 if(s&&$$('option',el.dom).some(function(o){return o.value===s}))el.dom.value=s;
 var ph0=el.msg.placeholder;function hint(){var o=el.dom.options[el.dom.selectedIndex];el.msg.placeholder=o&&o.dataset.ph||ph0}el.dom.addEventListener('change',hint);hint();
 function bad(){
  var a=[[el.nom,el.nom.value.trim(),x.e1],[el.email,/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.email.value.trim()),x.e2],[el.dom,el.dom.value,x.e3],[el.msg,el.msg.value.trim().length>=10,x.e4]],e=a.filter(function(i){i[0].setAttribute('aria-invalid',!i[1]);return!i[1]});
  st.classList.toggle('bad',!!e.length);if(e.length){st.textContent=x.eh+' '+e.map(function(i){return i[2]}).join(' ');e[0][0].focus()}return e.length;
 }
 function lab(n){return $('label[for="'+n+'"]',F).textContent.trim()}
 function parts(){var dom=el.dom.options[el.dom.selectedIndex].text,o=el.org.value.trim();return{s:x.subj+(lang==='fr'?'\u00a0: ':': ')+dom,b:lab('nom')+': '+el.nom.value.trim()+'\n'+(o?lab('org')+': '+o+'\n':'')+lab('email')+': '+el.email.value.trim()+'\n'+lab('dom')+': '+dom+'\n\n'+el.msg.value.trim()}}
 function say(t){st.textContent=t+' ';if(TO){var a=d.createElement('a');a.href='mailto:'+TO;a.textContent=TO;a.dir='ltr';st.appendChild(a)}else st.appendChild(d.createTextNode('Quantum Vibe Consulting'))}
 F.addEventListener('submit',function(e){e.preventDefault();if(bad())return;var p=parts();say(x.ok);location.href='mailto:'+TO+'?subject='+encodeURIComponent(p.s)+'&body='+encodeURIComponent(p.b.replace(/\n/g,'\r\n'))});
 $('#cc').addEventListener('click',function(){if(bad())return;var p=parts();copy(p.s+'\n\n'+p.b,null,function(){say(x.cp)})});
})();
})();
