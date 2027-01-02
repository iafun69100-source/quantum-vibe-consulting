// Construit le site : node build.js  ->  ../site
const fs=require('fs'),path=require('path');
const BASE=process.env.BASE||'https://iafun69100-source.github.io/quantum-vibe-consulting/';
const OUT=process.env.OUT||path.join(__dirname,'..','site');
const L=['fr','en','es','ar'].map(l=>require('./content/'+l));
const W=require('./content/realisations'),OF=require('./content/offres'),SC=require('./content/scenes'),FI=require('./content/formation-ia');
L.forEach(t=>{t.of=OF[t.code];t.nav.offers=t.of.nav;t.sc=SC[t.code];t.fi=FI[t.code];t.nav.aitrain=t.fi.nav});
const X=['radio','reseaux','cyber','ia','validation'];
const TOOL={radio:'link',reseaux:'sub',cyber:'pw',ia:'auto',validation:'test'};
const EN={home:'index',offers:'offers',radio:'radio-frequency',reseaux:'telecom-networks',cyber:'cybersecurity',ia:'artificial-intelligence',validation:'validation-delivery',work:'work',path:'background',train:'training',aitrain:'ai-training',tools:'tools',contact:'contact',legal:'legal'};
const S={fr:{home:'index',offers:'offres',radio:'radiofrequences',reseaux:'reseaux-telecoms',cyber:'cybersecurite',ia:'intelligence-artificielle',validation:'validation-pilotage',work:'realisations',path:'parcours',train:'formations',aitrain:'formation-ia',tools:'outils',contact:'contact',legal:'mentions-legales'},en:EN,ar:EN,
es:{home:'index',offers:'ofertas',radio:'radiofrecuencia',reseaux:'redes-telecomunicaciones',cyber:'ciberseguridad',ia:'inteligencia-artificial',validation:'validacion-gestion',work:'proyectos',path:'trayectoria',train:'formacion',aitrain:'formacion-ia',tools:'herramientas',contact:'contacto',legal:'aviso-legal'}};
const WH=810,VOY=['carte','telephone','voiture','faisceau','monde','metro','ia'];
const PAGES=Object.keys(EN);
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const file=(l,p)=>(l=='fr'?'':l+'/')+S[l][p]+'.html';
const url=(l,p)=>BASE+(p=='home'?(l=='fr'?'':l+'/'):file(l,p));
const icons='<svg class="a" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg><svg class="b" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>';
const mail=(t,h)=>`<a data-mail href="${h('contact')}">${t.nav.contact}</a>`;

function page(t,p,o){
 const l=t.code,up=l=='fr'?'':'../',h=(q,x='')=>S[l][q]+'.html'+x,to=k=>up+file(k,p=='nf'?'home':p),A=up+'assets/';
 const cur=q=>q==p?' aria-current="page"':'';
 const org={'@type':'ProfessionalService','@id':BASE+'#org',name:'Quantum Vibe Consulting',legalName:'Quantum Vibe Consulting SAS',url:BASE,logo:BASE+'assets/icone-512.png',image:BASE+'assets/partage.jpg',foundingDate:'2023-10-16',vatID:'FR69980628697',founder:{'@id':BASE+'#mo'},address:{'@type':'PostalAddress',streetAddress:'12 chemin Maurice Ferréol',postalCode:'69120',addressLocality:'Vaulx-en-Velin',addressCountry:'FR'},areaServed:['Lyon','France','Europe'],knowsAbout:X.map(k=>t.exp[k].nav)};
 const mo={'@type':'Person','@id':BASE+'#mo',name:'Mohamed Oubrahime',worksFor:{'@id':BASE+'#org'},alumniOf:'École nationale d’ingénieurs de Brest (ENIB)',knowsLanguage:['ar','fr','en','es']};
 const g=[{'@type':'WebPage',...(p=='nf'?{}:{'@id':url(l,p)}),name:o.title,description:o.desc,inLanguage:l,about:{'@id':BASE+'#org'}}];
 if(p=='home'||p=='contact')g.push(org,mo);if(p=='path')g.push(mo);
 if(X.includes(p))g.push({'@type':'Service',name:t.exp[p].nav,description:o.desc,provider:{'@type':'ProfessionalService','@id':BASE+'#org',name:'Quantum Vibe Consulting',url:BASE}});
 if(p=='offers'||p=='aitrain')g.push({'@type':'FAQPage',mainEntity:(p=='offers'?t.of:t.fi).qa.map(x=>({'@type':'Question',name:x[0],acceptedAnswer:{'@type':'Answer',text:x[1]}}))});
 let out=`<!DOCTYPE html>
<html lang="${l}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(o.title)}</title>
<meta name="description" content="${e(o.desc)}">
${p=='nf'?`<meta name="robots" content="noindex">\n<base href="${BASE}">`:`<link rel="canonical" href="${url(l,p)}">
${L.map(k=>`<link rel="alternate" hreflang="${k.code}" href="${url(k.code,p)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url('en',p)}">
<meta property="og:url" content="${url(l,p)}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Quantum Vibe Consulting">
<meta property="og:locale" content="${t.loc}">
<meta property="og:title" content="${e(o.title)}">
<meta property="og:description" content="${e(o.desc)}">
<meta property="og:image" content="${BASE}assets/partage.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b1b3a">
<link rel="icon" href="${A}icone.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${A}icone-180.png">
<link rel="manifest" href="${up}site.webmanifest">
<link rel="stylesheet" href="${A}site.css">
<script src="${up}contact.js" defer></script>
<script src="${A}site.js" defer></script>
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':g}).replace(/</g,'\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">${t.ui.skip}</a>
<header class="top"><div class="w bar">
<a class="logo" href="${h('home')}"${cur('home')}><img src="${A}logo-clair.svg" alt="Quantum Vibe Consulting" width="182" height="56"></a>
<a class="cta cta2" href="${h('contact')}">${t.nav.contact}</a>
<button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="nav" data-o="${t.ui.menu}" data-c="${t.ui.close}">${t.ui.menu}</button>
<nav class="nav" id="nav" aria-label="${t.ui.menu}">
<a href="${h('offers')}"${cur('offers')}>${t.nav.offers}</a>
<details><summary>${t.nav.exp}</summary><div class="drop">${X.map(k=>`<a href="${h(k)}"${cur(k)}>${t.exp[k].nav}</a>`).join('')}</div></details>
<a href="${h('work')}"${cur('work')}>${t.nav.work}</a>
<a href="${h('path')}"${cur('path')}>${t.nav.path}</a>
<a href="${h('train')}"${cur('train')}>${t.nav.train}</a>
<a href="${h('tools')}"${cur('tools')}>${t.nav.tools}</a>
<details class="lang"><summary aria-label="${t.ui.lang}: ${t.name}">${t.name}</summary><div class="drop">${L.map(k=>`<a href="${to(k.code)}" lang="${k.code}" hreflang="${k.code}"${k==t?' aria-current="true"':''}>${k.name}</a>`).join('')}</div></details>
<a class="cta" href="${h('contact')}"${cur('contact')}>${t.nav.contact}</a>
</nav></div></header>
<main id="main">
${o.body(h,A)}
</main>
<footer><div class="w">
<div class="fg">
<div><img src="${A}logo-clair.svg" alt="" width="247" height="76" loading="lazy"><p>${t.ui.rights}</p></div>
<div><h2>${t.nav.exp}</h2><ul>${X.map(k=>`<li><a href="${h(k)}">${t.exp[k].nav}</a></li>`).join('')}</ul></div>
<div><h2>${t.ui.site}</h2><ul>${['offers','work','path','train','aitrain','tools','contact'].map(k=>`<li><a href="${h(k)}">${t.nav[k]}</a></li>`).join('')}</ul></div>
<div><h2>${t.nav.contact}</h2><ul><li data-mailbox hidden>${mail(t,h)}</li><li dir="ltr"${l=='ar'?' class="ra"':''}>12 chemin Maurice Ferréol<br>69120 Vaulx-en-Velin, France</li></ul></div>
</div>
<div class="base"><span dir="ltr">© 2023-2027 Quantum Vibe Consulting, SAS, RCS Lyon 980 628 697</span><a href="${h('legal')}">${t.ui.legal}</a></div>
</div></footer>
</body></html>`;
 if(l=='fr')out=out.replace(/>[^<]+</g,m=>m.replace(/ ([:;?!%»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (ans|dB|h|km|€)\b/g,'$1\u00a0$2'));
 return out;
}
const end=(t,h,A)=>`<section class="end"><img src="${A}lyon.webp" alt="" width="1800" height="771" loading="lazy"><div class="w"><h2>${t.home.cH}</h2><p class="lead">${t.home.cP}</p><div class="row"><a class="btn main" href="${h('contact')}">${t.ui.talk}</a></div></div></section>`;
const pjImg=(t,A,w)=>`<img src="${A}projets/${w.id}${w.parLangue?'-'+t.code:''}.webp" alt="${e(w[t.code].a)}" width="1440" height="900" loading="lazy">`;
const pjGo=(t,h,w,c)=>w.lien?`<a class="${c}" href="${w.lien}" target="_blank" rel="noopener">${/youtube/.test(w.lien)?t.work.watch:t.work.visit}<span class="vh"> ${w[t.code].n} (${t.work.tab})</span></a>`:`<a class="${c}" href="${h('contact','?s='+(w.sujet||'ia'))}">${t.work.demo}<span class="vh"> ${w[t.code].n}</span></a>`;
const pjPdf=(t,A,w)=>w.extrait?`<a class="btn main" href="${A}projets/${w.extrait}" target="_blank" rel="noopener">${t.work.sample}<span class="vh"> ${w[t.code].n} (${t.work.tab})</span></a>`:'';
const pjPage=(t,A,w)=>w.page?`<a class="btn main" href="${A.replace('assets/','')}${w.page}">${t.work.page}<span class="vh"> ${w[t.code].n}</span></a>`:'';
const pjTag=(t,w)=>`<p class="etat ${w.etat}"><b>${t.work.st[w.etat]}</b><span>${w[t.code].k}</span></p>`;
const pjCard=(t,h,A,w,go)=>`<li>${pjImg(t,A,w)}${pjTag(t,w)}<h3>${w[t.code].n}</h3><p>${w[t.code].p}</p>${w.page?pjPage(t,A,w).replace('btn main','go'):go&&w.etat!='prep'?pjGo(t,h,w,'go'):''}</li>`;
const ofId={services:'services',cours:'cours',jeu:'jeu',preuvalis:'preuvalis'};
const ofRows=(t,u)=>`<ul class="offers">${OF.ids.map(([k,st])=>{const r=t.of.row[k];return `<li><a href="${u}#${ofId[k]}"><span class="et ${st}">${t.of.st[st]}</span><h3>${r[0]}</h3><p>${r[1]}</p><dl><div><dt>${t.of.who}</dt><dd>${r[3]}</dd></div><div><dt>${t.of.price}</dt><dd>${r[2]}</dd></div></dl><span class="more">${t.of.see}</span></a></li>`}).join('')}</ul>`;
const steps=(t,c)=>`<ol class="${c}">${t.of.nx.map(s=>`<li><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol>`;
const pp=(t,id)=>`<button class="pp" type="button"${id?` id="${id}"`:''} hidden aria-pressed="false" aria-label="${t.ui.pause}" data-pause="${t.ui.pause}" data-play="${t.ui.play}">${icons}</button>`;
const F=(n,l,v)=>`<label>${l}<input name="${n}" value="${v}" inputmode="${v[0]=='-'?'text':'decimal'}" dir="ltr" autocomplete="off"></label>`;
const D=(k,l)=>`<div><dt>${l}</dt><dd data-o="${k}">–</dd></div>`;
function tool(t,k){
 const c=t.tools[k],g='<div class="gauge" aria-hidden="true"><i></i></div>',col=t.code=='fr'?' : ':': ';let f,o;
 if(k=='link'){f=F('f',c.f,'5500')+F('d',c.d,'2')+F('tx',c.tx,'20')+F('l',c.l,'2')+F('g1',c.g1,'16')+F('g2',c.g2,'16')+F('s',c.s,'-75');
  o=`<div><span>${c.m}</span><div class="big" data-o="m">–</div></div>${g}<p class="verdict" data-o="v" role="status"></p><dl>${D('eirp',c.eirp)}${D('fspl',c.fspl)}${D('rx',c.rx)}${D('fr',c.fr)}</dl>`}
 if(k=='sub'){f=`<label class="full">${c.ip}<input name="ip" value="192.168.10.37/26" dir="ltr" autocomplete="off" spellcheck="false"></label><p class="msg bad full" role="alert" hidden>${c.err}</p>`;
  o=`<dl>${D('net',c.net)}${D('mask',c.mask)}${D('bc',c.bc)}${D('range',c.range)}${D('n',c.n)}</dl>`}
 if(k=='pw'){f=`<div class="full lab"><label for="len"><span>${c.len}${col}<span data-o="n">16</span></span></label><input type="range" id="len" name="len" min="8" max="32" value="16"></div><label class="chk full"><input type="checkbox" name="sym" checked>${c.sym}</label><div class="row flat full"><button class="btn main" type="submit">${c.gen}</button></div>`;
  o=`<div><span>${c.out}</span><div class="pwd" data-o="pw"></div></div><div><button class="btn cpw" type="button" data-ok="${t.ui.copied}">${t.ui.copy}</button></div>${g}<p class="verdict" data-o="v" role="status"></p><dl>${D('bits',c.bits)}</dl>`}
 if(k=='auto'){f=F('m',c.m,'15')+F('w',c.w,'20')+F('pp',c.pp,'3')+F('pc',c.pc,'70');o=`<div role="status"><span>${c.y}</span><div class="big"><span data-o="h">–</span> <small>${c.h1}</small></div><p class="verdict" data-o="d"></p></div>`}
 if(k=='test'){f=F('r',c.r,'99')+F('c',c.c,'95');o=`<div role="status"><span>${c.o}</span><div class="big" data-o="n">–</div></div>`}
 const at=[c.v&&`data-v="${e(JSON.stringify(c.v))}"`,c.none&&`data-none="${c.none}"`,c.bit&&`data-bit="${c.bit}"`,c.d1&&`data-d="${c.d1}"`].filter(Boolean).join(' ');
 return `<div class="tool" data-tool="${k}"><form novalidate aria-label="${e(c.h)}">${f}</form><div class="out dark" ${at}>${o}${c.n&&k!='sub'?`<p class="fine">${c.n}</p>`:''}</div></div>`}

const FILM={"fr": ["Me découvrir en une minute", "Vidéo de présentation de Mohamed Oubrahime, en français, avec sous-titres", "Image et voix créées avec l’IA, à partir de mon vrai parcours. Vidéo en français, sous-titres en quatre langues."], "en": ["Meet me in one minute", "Introduction video by Mohamed Oubrahime, in French, with subtitles", "Image and voice created with AI, based on my real background. Video in French, subtitles in four languages."], "es": ["Conózcame en un minuto", "Vídeo de presentación de Mohamed Oubrahime, en francés, con subtítulos", "Imagen y voz creadas con IA, a partir de mi trayectoria real. Vídeo en francés, subtítulos en cuatro idiomas."], "ar": ["تعرفوا علي في دقيقة", "فيديو تقديمي لمحمد أوبراهيم بالفرنسية مع ترجمة", "الصورة والصوت منشآن بالذكاء الاصطناعي انطلاقًا من مسيرتي الحقيقية. الفيديو بالفرنسية مع ترجمة بأربع لغات."]};
function build(t){
 const l=t.code,H=t.home,w={},add=(p,o)=>w[file(l,p)]=page(t,p,o);
 add('home',{...H,body:(h,A)=>`<section class="hero">
<div class="w hero-in"><h1>${H.h1}</h1><p class="lead">${H.lead}</p><div class="row"><a class="btn main" href="${h('contact')}">${t.ui.talk}</a><a class="btn" href="${h('offers')}">${t.of.homeC}</a></div><a class="go vgo" href="#presentation">${FILM[l][0]}</a></div>
<div class="stage"><img src="${A}radio.webp" alt="" width="1920" height="1080" fetchpriority="high"><canvas id="waves" aria-hidden="true"></canvas></div>
<div class="meter"><div class="w"><div class="val"><span>${H.rx}</span><b id="rx">–</b></div><div class="val"><span>${H.dist}</span><b id="dist">–</b></div><div class="sigw"><div class="sig" aria-hidden="true"><i></i><i></i><i></i><i></i></div><b id="qual" data-q="${H.q.join('|')}"></b></div><p class="sim"><strong>${H.hint}</strong>${H.sim}</p>${pp(t,'hpp')}</div></div>
</section>
<section class="w"><ul class="figs">${H.figs.map(f=>`<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join('')}</ul></section>
<section class="sec" id="presentation"><div class="w duo film"><figure><video controls playsinline preload="none" poster="${A}presentation.webp" width="1280" height="720" aria-label="${FILM[l][1]}"><source src="${A}presentation.mp4" type="video/mp4">${[['fr','Français'],['en','English'],['es','Español'],['ar','العربية']].map(x=>`<track kind="subtitles" src="${A}presentation-${x[0]}.vtt" srclang="${x[0]}" label="${x[1]}"${x[0]==l?' default':''}>`).join('')}</video><figcaption class="fine">${FILM[l][2]}</figcaption></figure><div><h2>${H.fH}</h2><div class="txt">${H.fP.map(x=>`<p>${x}</p>`).join('')}</div><div class="row"><a class="btn" href="${h('path')}">${H.fC}</a></div></div></div></section>
<section class="sec mist" id="offres"><div class="w"><h2>${t.of.homeH}</h2><p class="lead">${t.of.homeP}</p>${ofRows(t,h('offers'))}</div></section>
<section class="sec dark d3" id="expertises"><div class="w"><h2>${t.sc.h}</h2><p class="lead">${t.sc.p}</p>
<div class="d3g"><div class="d3v"><img src="${A}3d/stop-0.webp" alt="${t.sc.v}" width="1200" height="900" loading="lazy"><canvas aria-hidden="true" hidden></canvas><p class="fine" hidden>${t.sc.hint}</p>${pp(t)}</div>
<ul class="d3l">${X.map((k,i)=>`<li${i?'':' class="on"'}><h3><button type="button" aria-expanded="true" aria-controls="d3-${k}">${t.exp[k].nav}</button></h3><div id="d3-${k}"><p>${t.exp[k].short}</p><p class="vu">${t.sc.s[i]}</p><a class="go" href="${h(k)}">${t.sc.see}<span class="vh"> (${t.exp[k].nav})</span></a></div></li>`).join('')}</ul></div></div></section>
<section class="sec"><div class="w"><h2>${H.stH}</h2><ol class="three">${H.steps.map(s=>`<li><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol></div></section>
<section class="sec mist"><div class="w split"><div><h2>${H.tH}</h2><p class="lead">${H.tP}</p><div class="row"><a class="btn" href="${h('tools')}">${H.tC}</a></div></div><ul class="toolist">${X.map(k=>`<li><a href="${h('tools','#'+TOOL[k])}">${t.tools[TOOL[k]].h}</a></li>`).join('')}</ul></div></section>
<section class="sec"><div class="w"><h2>${H.mH}</h2><p class="lead">${H.mP}</p><ul class="cards">${W.filter(w=>w.accueil).map(w=>pjCard(t,h,A,w,w.lien)).join('')}</ul><div class="row"><a class="btn" href="${h('work')}">${H.mC}</a></div></div></section>
${end(t,h,A)}`});
 const Z=t.work;
 X.forEach(k=>{const c=t.exp[k],s=t.sec,T=TOOL[k];add(k,{...c,body:(h,A)=>`<section class="ph media"><div class="w"><h1>${c.h1}</h1><p class="lead">${c.lead}</p><div class="row"><a class="btn main" href="${h('contact','?s='+k)}">${t.ui.talk}</a></div></div><div class="bg"><img src="${A}${k}.webp" alt="" width="1920" height="1080" fetchpriority="high"><video muted loop playsinline preload="none" poster="${A}${k}.webp" aria-hidden="true" tabindex="-1"><source src="${A}${k}.mp4" type="video/mp4"></video></div>${pp(t)}</section>
<section class="sec"><div class="w"><h2>${s.do}</h2><ul class="list">${c.do.map(d=>`<li><h3>${d[0]}</h3><p>${d[1]}</p></li>`).join('')}</ul></div></section>
<section class="sec mist"><div class="w"><h2>${s.when}</h2><dl class="qa">${c.when.map(d=>`<div><dt>${d[0]}</dt><dd>${d[1]}</dd></div>`).join('')}</dl></div></section>
<section class="sec"><div class="w split t"><div><h2>${s.proof}</h2><p class="proof">${c.proof}</p><p><a class="go" href="${h('path')}">${H.fC}</a></p></div><div><h2>${s.tech}</h2><ul class="chips">${c.tech.map(x=>`<li>${x}</li>`).join('')}</ul></div></div></section>
<section class="sec mist"><div class="w"><h2>${s.tool}</h2><p class="lead">${t.tools[T].h}. ${t.tools[T].p}</p>${tool(t,T)}</div></section>
<section class="sec"><div class="w"><h2>${t.ui.others}</h2><ul class="next">${X.filter(q=>q!=k).map(q=>`<li><a href="${h(q)}">${t.exp[q].nav}</a></li>`).join('')}</ul></div></section>
${end(t,h,A)}`})});
 const Q=t.of,lune=W.find(w=>w.id=='lune').lien;
 const box=(t,f)=>`<dl class="pr">${f.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>`;
 const IMG={cours:['wifi-cours.webp',WH],jeu:['affaire.webp',900],preuvalis:['preuvalis.webp',900]};
 add('offers',{...Q,body:(h,A)=>`<section class="ph court"><div class="w"><h1>${Q.h1}</h1><p class="lead">${Q.lead}</p></div></section>
<section class="ofs"><div class="w">${ofRows(t,'')}</div></section>
<section class="sec" id="services"><div class="w"><h2>${Q.sH}</h2><p class="lead">${Q.sP}</p>
<p class="lan"><b>${Q.lan[0]}</b><span>${Q.lan[1]}</span></p>
${Q.serv.map(x=>`<article class="sv" id="${x.s}"><div><h3>${x.n}</h3><p class="lead">${x.p}</p><div class="row"><a class="btn main" href="${h('contact','?s='+x.s)}">${x.c}</a></div>${x.ex?`<a class="go" href="${lune}" target="_blank" rel="noopener">${x.ex}<span class="vh"> (${Z.tab})</span></a>`:`<a class="go" href="${h(x.exp)}">${Q.gE}${l=='fr'?' : ':': '}${t.exp[x.exp].nav}</a>`}</div><div><h4>${Q.get}</h4><ul class="ck">${x.r.map(y=>`<li>${y}</li>`).join('')}</ul><h4>${Q.scope}<span>${Q.quote}</span></h4><dl class="fo">${x.f.map(y=>`<div><dt>${y[0]}</dt><dd>${y[1]}</dd><dd class="eur">${y[2].replace(/ (?=€|HT)/g,'\u00a0')}</dd></div>`).join('')}</dl><details class="lim"><summary>${Q.lim}</summary><p>${x.l}</p></details></div></article>`).join('')}</div></section>
${OF.ids.slice(1).map(([k,st],i)=>{const x=Q.prod[k],g=IMG[k],b=k=='jeu'?[A+'projets/affaire-17h52-extrait.pdf',' target="_blank" rel="noopener"']:k=='preuvalis'?[A.replace('assets/','')+'preuvalis/index.html','']:0;return `<section class="sec${i%2?'':' mist'}" id="${k}"><div class="w pj${i%2?' inv':''}"><img src="${A}projets/${g[0]}" alt="${e(x.a)}" width="1440" height="${g[1]}" loading="lazy"><div><p class="etat ${st}"><b>${Q.st[st]}</b><span>${x.k}</span></p><h2>${Q.row[k][0]}</h2><p class="lead">${x.p}</p><ul>${x.r.map(y=>`<li>${y}</li>`).join('')}</ul>${box(t,x.pr)}<p class="fine">${x.note}</p><div class="row"><a class="btn main" href="${h('contact','?s='+k)}">${x.c}</a>${b?`<a class="btn" href="${b[0]}"${b[1]}>${x.b}${b[1]?`<span class="vh"> (${Z.tab})</span>`:''}</a>`:''}</div></div></div></section>`}).join('')}
<section class="sec"><div class="w split t"><h2>${Q.qH}</h2><div class="faq">${Q.qa.map(x=>`<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}</div></div></section>
<section class="sec mist"><div class="w"><h2>${Q.nH}</h2>${steps(t,'three')}</div></section>
${end(t,h,A)}`});

 add('work',{...Z,body:(h,A)=>`<section class="ph"><div class="w"><h1>${Z.h1}</h1><p class="lead">${Z.lead}</p><div class="row"><a class="btn" href="#projets">${t.sc.ch[3]}</a><a class="btn" href="#chaines">${t.sc.ch[2]}</a></div></div></section>
<section class="sec" id="projets"><div class="w pjs">${W.filter(w=>w.grand).map(w=>{const c=w[l];return `<article class="pj" id="${w.id}">${pjImg(t,A,w)}<div>${pjTag(t,w)}<h2>${c.n}</h2><p class="lead">${c.p}</p><ul>${c.f.map(x=>`<li>${x}</li>`).join('')}</ul><div class="row">${pjPage(t,A,w)}${pjPdf(t,A,w)}${pjGo(t,h,w,'btn'+(w.lien?' main':''))}</div></div></article>`}).join('')}</div></section>
<section class="sec dark" id="chaines"><div class="w"><h2>${t.sc.ch[0]}</h2><p class="lead">${t.sc.ch[1]}</p><ul class="cards duos">${W.filter(w=>w.chaine).map(w=>pjCard(t,h,A,w,true)).join('')}</ul></div></section>
<section class="sec mist"><div class="w"><h2>${Z.more}</h2><ul class="cards">${W.filter(w=>!w.grand&&!w.chaine).map(w=>pjCard(t,h,A,w,true)).join('')}</ul></div></section>
${end(t,h,A)}`});
 const P=t.path;
 add('path',{...P,body:(h,A)=>`<section class="ph"><div class="w phf"><div><h1>${P.h1}</h1><p class="lead">${P.lead}</p><div class="row"><a class="btn main" href="${h('contact')}">${t.ui.talk}</a></div></div><div class="pic"><img src="${A}portrait.webp" alt="${H.fA}" width="900" height="1125"></div></div></section>
<section class="sec dark voy"><div class="w"><div class="voyh"><h2>${t.sc.tl}</h2>${pp(t)}</div>
<ol class="tl">${P.tl.map((x,i)=>`<li><video muted loop playsinline preload="none" poster="${A}parcours/${VOY[i]}.webp" width="720" height="720" role="img" aria-label="${t.sc.a[i]}" tabindex="-1"><source src="${A}parcours/${VOY[i]}.mp4" type="video/mp4"></video><div><b>${x[0]}</b><h3>${x[1]}${x[2].split('|').map((y,i,z)=>`<span${z[1]&&!i?' class="cl"':''}>${y}</span>`).join('')}</h3><p>${x[3]}</p></div></li>`).join('')}</ol></div></section>
<section class="sec mist"><div class="w"><h2>${P.skH}</h2><ul class="six">${P.sk.map(x=>`<li><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ul></div></section>
<section class="sec"><div class="w split t"><h2>${P.eduH}</h2><ul class="edu">${P.edu.map(x=>`<li>${x}</li>`).join('')}</ul></div></section>
${end(t,h,A)}`});
 const R=t.train;
 add('train',{...R,body:(h,A)=>`<section class="ph media"><div class="w"><h1>${R.h1}</h1><p class="lead">${R.lead}</p><div class="row"><a class="btn main" href="${h('contact','?s=formation')}">${R.cta}</a></div></div><div class="bg"><img src="${A}formation.webp" alt="" width="1920" height="1080" fetchpriority="high"></div></section>
<section class="sec"><div class="w"><h2>${R.lH}</h2><ul class="prog">${R.pr.map(x=>`<li><h3>${x[0]}</h3><p>${R.aud}${l=='fr'?' :':':'} ${x[1]}</p><ul>${x[2].map(y=>`<li>${y}</li>`).join('')}</ul><a class="go" href="${h(x[3])}">${t.exp[x[3]].nav}</a></li>`).join('')}</ul></div></section>
<section class="sec mist"><div class="w split t"><h2>${R.howH}</h2><div><p class="lead">${R.how}</p><div class="row"><a class="btn" href="${h('contact','?s=formation')}">${R.cta}</a><a class="btn" href="${h('aitrain')}">${t.fi.nav}</a></div></div></div></section>
${end(t,h,A)}`});
 const I2=t.fi;
 add('aitrain',{...I2,body:(h,A)=>`<section class="ph"><div class="w phf fia"><div><h1>${I2.h1}</h1><p class="lead">${I2.lead}</p><div class="row"><a class="btn main" href="${h('contact','?s=formation')}">${I2.cta}</a><a class="btn" href="#videos">${I2.free}</a></div></div><video muted loop playsinline preload="none" poster="${A}parcours/ia.webp" width="720" height="720" role="img" aria-label="${I2.alt}" tabindex="-1"><source src="${A}parcours/ia.mp4" type="video/mp4"></video></div>${pp(t)}</section>
<section class="sec"><div class="w"><h2>${I2.wH}</h2><p class="lead">${I2.wP}</p><ul class="three ate">${I2.w.map(x=>`<li><h3>${x[0]}</h3><p>${R.aud}${l=='fr'?' :':':'} ${x[1]}</p><ul class="ck">${x[2].map(y=>`<li>${y}</li>`).join('')}</ul></li>`).join('')}</ul><p class="lan"><span>${I2.price}</span><a class="go" href="${h('offers','#auto')}">${I2.priceC}</a></p></div></section>
<section class="sec mist" id="videos"><div class="w split t"><div><h2>${I2.vH}</h2><p class="lead">${I2.vP}</p></div><ul class="vids">${FI.videos.map(v=>`<li><span>${I2.vL[v[0]]}, ${v[3]}</span><h3 lang="${v[0]}" dir="ltr">${v[2]}</h3><a class="go" href="https://www.youtube.com/watch?v=${v[1]}" target="_blank" rel="noopener">${I2.vC}<span class="vh"> : ${v[2]} (${t.work.tab})</span></a></li>`).join('')}</ul></div></section>
<section class="sec dark"><div class="w split"><div><h2>${I2.pH}</h2><p class="lead">${I2.pP}</p></div><div class="row flat"><a class="btn" href="${h('work','#chaines')}">${I2.pC}</a></div></div></section>
<section class="sec"><div class="w split t"><h2>${I2.qH}</h2><div class="faq">${I2.qa.map(x=>`<details><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}</div></div></section>
${end(t,h,A)}`});
 const O=t.tools;
 add('tools',{...O,body:(h,A)=>`<section class="ph"><div class="w"><h1>${O.h1}</h1><p class="lead">${O.lead}</p></div></section>
<section class="sec mist"><div class="w">${X.map(k=>{const q=TOOL[k];return `<div class="tooldiv" id="${q}"><h2>${O[q].h}</h2><p class="lead">${O[q].p}</p>${tool(t,q)}</div>`}).join('')}</div></section>
${end(t,h,A)}`});
 const C=t.contact,I=(n,lab,h,c='')=>`<div class="lab ${c}"><label for="${n}">${lab}</label>${h}</div>`;
 add('contact',{...C,body:(h,A)=>`<section class="ph"><div class="w"><h1>${C.h1}</h1><p class="lead">${C.lead}</p></div></section>
<section class="sec"><div class="w ct"><dl><div data-mailbox hidden><dt>${C.mail}</dt><dd>${mail(t,h)}</dd></div><div><dt>${C.addr}</dt><dd dir="ltr"${l=='ar'?' class="ra"':''}>12 chemin Maurice Ferréol<br>69120 Vaulx-en-Velin, France</dd></div><div class="nx"><dt>${t.of.nH}</dt><dd>${steps(t,'nxl')}</dd></div></dl>
<form class="cform" id="cf" novalidate data-subj="${e(C.subj)}" data-ok="${e(C.ok)}" data-cp="${e(C.copied)}" data-eh="${e(C.errH)}" data-e1="${e(C.e1)}" data-e2="${e(C.e2)}" data-e3="${e(C.e3)}" data-e4="${e(C.e4)}">
${I('nom',C.name,'<input id="nom" name="nom" maxlength="100" autocomplete="name" required>')}${I('org',C.org,'<input id="org" name="org" maxlength="120" autocomplete="organization">')}
${I('email',C.email,'<input id="email" name="email" type="email" maxlength="160" autocomplete="email" dir="ltr" required>')}${I('dom',C.dom,`<select id="dom" name="dom" required><option value="">${C.pick}</option><optgroup label="${t.of.gO}">${t.of.serv.map(x=>`<option value="${x.s}" data-ph="${e(x.ph)}">${x.n}</option>`).join('')}${['cours','jeu','preuvalis'].map(k=>`<option value="${k}" data-ph="${e(t.of.prod[k].ph)}">${t.of.row[k][0]}</option>`).join('')}</optgroup><optgroup label="${t.of.gE}">${X.map(k=>`<option value="${k}">${t.exp[k].nav}</option>`).join('')}</optgroup><option value="formation">${C.formation}</option><option value="autre">${C.other}</option></select>`)}
${I('msg',C.msg,`<textarea id="msg" name="msg" maxlength="1500" placeholder="${e(C.ph)}" required></textarea>`,'full')}
<div class="row flat full"><button class="btn main" type="submit">${C.send}</button><button class="btn" type="button" id="cc">${C.cp}</button></div>
<p class="msg full" id="cs" role="status"></p><p class="fine full">${C.note}</p></form></div></section>`});
 add('legal',{...t.legal,body:h=>`<section class="ph"><div class="w"><h1>${t.legal.title}</h1></div></section><section class="sec"><div class="w lg">${t.legal.b.map(b=>`<div><h2>${b[0]}</h2><p>${b[1].replace('@MAIL@',mail(t,h))}</p></div>`).join('')}</div></section>`});
 return w;
}
const all=Object.assign({},...L.map(build));
const f=L[0];all['404.html']=page(f,'nf',{title:f.nf.title,desc:f.nf.p,body:h=>`<section class="ph"><div class="w"><h1>${f.nf.h1}</h1><p class="lead">${f.nf.p}</p><div class="row"><a class="btn main" href="${h('home')}">${f.nf.c}</a></div></div></section>`});
const day=new Date().toISOString().slice(0,10);
all['sitemap.xml']='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+L.flatMap(t=>PAGES.map(p=>`<url><loc>${url(t.code,p)}</loc><lastmod>${day}</lastmod>${L.map(k=>`<xhtml:link rel="alternate" hreflang="${k.code}" href="${url(k.code,p)}"/>`).join('')}</url>`)).join('\n')+W.filter(w=>w.page&&w.etat!='prep').map(w=>`\n<url><loc>${BASE}${w.page.replace('index.html','')}</loc><lastmod>${day}</lastmod></url>`).join('')+'\n</urlset>\n';
all['robots.txt']=`User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`;
all['site.webmanifest']=JSON.stringify({name:'Quantum Vibe Consulting',short_name:'Quantum Vibe',start_url:'./index.html',display:'browser',background_color:'#0b1b3a',theme_color:'#0b1b3a',icons:[{src:'assets/icone-192.png',sizes:'192x192',type:'image/png'},{src:'assets/icone-512.png',sizes:'512x512',type:'image/png'}]},null,1);
all['.nojekyll']='';
all['_headers']="/*\n  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n";
all['README.md']=`# Site Quantum Vibe Consulting

Site statique en quatre langues (français, anglais, espagnol, arabe), sans traceur.

- **Adresse e-mail affichée** : une seule ligne à modifier, dans \`contact.js\`.
- Les textes sont dans \`source/content/\`, un fichier par langue. Les réalisations (page et accueil) sont dans \`source/content/realisations.js\` : un bloc par projet, une image dans \`assets/projets/\`. Les offres et leurs prix sont dans \`source/content/offres.js\`. La page « Formation IA » est dans \`source/content/formation-ia.js\`, les textes des scènes 3D dans \`source/content/scenes.js\`. La mise en page est dans \`source/site.css\`, les interactions dans \`source/site.js\`.
- Reconstruire les pages : \`cd source && OUT=.. node build.js\` (Node.js, sans dépendance), puis publier. \`contact.js\` n'est jamais écrasé.
- Changer d'adresse web : \`BASE=https://exemple.fr/ OUT=.. node build.js\`.
- \`_headers\` contient des réglages de sécurité lus par Cloudflare Pages. GitHub Pages les ignore.
`;
fs.mkdirSync(OUT+'/assets',{recursive:true});
for(const[k,v]of Object.entries(all)){fs.mkdirSync(path.dirname(OUT+'/'+k),{recursive:true});fs.writeFileSync(OUT+'/'+k,v)}
if(!fs.existsSync(OUT+'/contact.js'))fs.copyFileSync(__dirname+'/contact.js',OUT+'/contact.js');
fs.copyFileSync(__dirname+'/site.js',OUT+'/assets/site.js');
fs.copyFileSync(__dirname+'/site.css',OUT+'/assets/site.css');
console.log(Object.keys(all).length,'fichiers');
