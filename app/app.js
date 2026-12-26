'use strict';
const $=s=>document.querySelector(s),page=$('#page'),modal=$('#modal'),panel=$('#panel');
const icons={Explore:'M3 10L12 3L21 10V21H15V14H9V21H3Z',Archives:'M3 4H21V9H3Z M5 9V21H19V9 M10 13H14',Journal:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',People:'M12 12A4 4 0 1 0 12 4A4 4 0 1 0 12 12 M4 21V19A5 5 0 0 1 9 14H15A5 5 0 0 1 20 19V21 M17 4A4 4 0 0 1 17 11 M21 15A4 4 0 0 1 23 19V21',Timeline:'M21 12A9 9 0 1 1 12 3A9 9 0 0 1 21 12M12 7V12L16 14',Saved:'M6 3H18V21L12 17L6 21Z',search:'M17 10A7 7 0 1 1 3 10A7 7 0 0 1 17 10M15 15L21 21',next:'M9 5L16 12L9 19',prev:'M15 5L8 12L15 19'};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[k]+'"/></svg>';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const base=new URL('../',location.href),url=p=>new URL(p,base).href;
const get=(key,init)=>{try{return JSON.parse(localStorage.getItem('nwal-'+key))??init}catch{return init}};
const save=(key,val)=>{try{localStorage.setItem('nwal-'+key,JSON.stringify(val));return true}catch{return false}};
let saved=get('saved',[]),slide=0,installer,toastTimer,filter='All',ready=false;
const names=['Explore','Archives','Journal','People','Timeline','Saved'];
$('#menu').innerHTML=names.map(n=>'<a href="#'+n.toLowerCase()+'">'+icon(n)+n+'</a>').join('');
$('#search').innerHTML=icon('search');
function notice(t){$('#notice').textContent=t;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#notice').textContent='',2600)}
function font(n){document.documentElement.style.fontSize=n+'px'}
font(get('font',17));
function popup(html,zoom=false){modal.className=zoom?'zoom':'';panel.innerHTML=html;modal.showModal();modal.scrollTop=0}
$('#close').onclick=()=>modal.close();
$('#size').onclick=()=>popup('<h2>Reading size</h2><div class="tools">'+[17,20,23].map((n,i)=>'<button data-font="'+n+'" aria-pressed="'+(get('font',17)===n)+'">'+['Standard','Large','Extra large'][i]+'</button>').join('')+'</div><p>Choose a comfortable size for reading the collection.</p><button class="cta" data-refresh>Refresh app</button><button class="cta" data-install>How to install</button>');
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installer=e});
function install(){if(installer){installer.prompt();installer=null;modal.close();return}
popup('<h2>Install Heritage</h2><p><b>iPhone or iPad</b><br>Open this page in Safari. Tap Share, then Add to Home Screen. Turn on Open as Web App if shown, then tap Add.</p><p><b>Android</b><br>Open this page in Chrome. Tap the three dots, then Add to Home screen or Install app.</p><p>On a computer, look for the install option in your browser menu.</p>')}
const records=new Map(),add=o=>records.set(o.id,o),all=()=>Array.from(records.values());
const towns=['Florence','Muscle Shoals','Sheffield','Tuscumbia','Belgreen','Red Bay','Decatur'];
const communityFile=t=>t==='Florence'?'journal.html#florence':slug(t)+'.html';
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
const txt=(el,s)=>el.querySelector(s)?.textContent.trim()||'';
const cover={id:'downtown',title:'Downtown Florence',type:'Photographs',town:'Florence',date:'Circa 1940s',img:'cover.webp',source:'index.html',html:'<figure><img src="cover.webp" alt="Pedestrians, storefronts and automobiles in downtown Florence"><figcaption>Downtown Florence, circa 1940s. Copy held by the Florence-Lauderdale Public Library. Photographer unknown.</figcaption></figure>'};add(cover);
const routes={'decatur.html#merger':'decatur','decatur.html#history':'decatur','decatur.html#new-decatur':'decatur','decatur.html#landmarks':'decatur','red-bay.html#history':'red-bay','red-bay.html#railroad':'red-bay','red-bay.html#trees':'red-bay','red-bay.html#hotel':'hotel-red-bay','journal.html#timeline':'timeline','journal.html#florence':'florence','architecture.html':'archives','journal.html':'journal','people.html':'people','journal.html#remembering-belgreen':'article-remembering-belgreen','documents.html':'archives','lost-landmarks.html':'archives'};
let timeline='',failures=[];
function clean(el,file){
 const copy=el.cloneNode(true);
 copy.querySelectorAll('script,style,iframe,object,embed,form,link,base,meta,svg,.regional-dates,button .enlarge').forEach(e=>e.remove());
 copy.querySelectorAll('*').forEach(e=>{for(const a of [...e.attributes])if(/^on|^style$|^id$|^srcset$|^srcdoc$/i.test(a.name))e.removeAttribute(a.name)});
 copy.querySelectorAll('a[href],img[src]').forEach(e=>{const k=e.tagName==='A'?'href':'src',v=e.getAttribute(k);if(k==='src'&&/^data:image\/(webp|jpeg|png);base64,/.test(v))return;
 const u=new URL(v.replace('https://thumb.wikimedia.org/','https://upload.wikimedia.org/'),url(file));if(['https:','mailto:'].includes(u.protocol)||u.origin===location.origin)e.setAttribute(k,u.href);else e.removeAttribute(k)});
 copy.querySelectorAll('button').forEach(b=>b.replaceWith(...b.childNodes));return copy.innerHTML
}
async function read(file){
 const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),12000);const res=await fetch(url(file),{signal:ctrl.signal,cache:'no-store'});clearTimeout(timer);if(!res.ok)throw Error(file);
 const doc=new DOMParser().parseFromString(await res.text(),'text/html');
 const image=e=>{const v=e.querySelector('img')?.getAttribute('src');return v?url(v).replace('https://thumb.wikimedia.org/','https://upload.wikimedia.org/'):''};
 if(file==='journal.html'||file==='people.html'){
 const people=file==='people.html';
 if(!people)timeline=clean(doc.querySelector('#timeline dl'),file);
 for(const el of doc.querySelectorAll('section.article[id]')){
 if(el.id==='timeline'||(!people&&txt(el,'.eyebrow')==='The People Who Made Us'))continue;
 const city=!people&&el.id==='florence',title=city?'Florence':txt(el,'h2'),id=city?'florence':'article-'+el.id;
 const img=image(el);if(!city)el.querySelector('h2')?.remove();
 add({id,title,img,type:city?'Communities':people?'People':'Journal',town:city?'Florence':el.dataset.town||'',source:file+'#'+el.id,html:clean(el,file)})}
 }else if(file==='documents.html'){
 const note=doc.querySelector('.doc-context');
 for(const el of doc.querySelectorAll('article.document'))add({id:el.id,title:txt(el,'h3'),date:txt(el,'.eyebrow'),type:'Documents',town:'Florence',source:file+'#'+el.id,img:image(el),html:clean(el,file)+(note?clean(note,file):'')})
 }else if(file==='architecture.html'||file==='lost-landmarks.html'){
 for(const el of doc.querySelectorAll('figure.gallery-card')){
 const title=txt(el,'h3'),town=txt(el.closest('section'),'h2'),id=el.id||slug(town+'-'+title),img=image(el);
 const date=txt(el,'.eyebrow').split('|').pop().trim();el.querySelector('h3')?.remove();
 add({id,title,img,town,date,type:file==='architecture.html'?'Architecture':'Lost landmarks',source:file+'#'+(el.id||el.closest('section').id),html:'<figure>'+clean(el,file)+'</figure>'})}
 }else{
 const id=file.split('.')[0],title=towns.find(t=>slug(t)===id),hero=doc.querySelector('.community-hero');
 const sections=[...doc.querySelectorAll('.reading section, .sources')];
 add({id,title,town:title,img:image(hero),type:'Communities',source:file,html:'<figure>'+clean(hero.querySelector('figure'),file)+'</figure>'+sections.map(e=>'<section>'+clean(e,file)+'</section>').join('')})
 }}
const byTown=t=>all().filter(o=>o.town===t&&o.type==='Architecture');
const pic=(src,alt='')=>src?'<img src="'+esc(src)+'" alt="'+esc(alt)+'">':'';
const head=(title,link='',label='View all')=>'<div class="head"><h2>'+esc(title)+'</h2>'+(link?'<a href="#'+link+'">'+label+'</a>':'')+'</div>';
const row=o=>'<a class="row" href="#'+o.id+'">'+pic(o.img)+'<span><span class="tag">'+esc([o.town||o.type,o.date].filter(Boolean).join(' | '))+'</span><span class="title">'+esc(o.title)+'</span></span>'+icon('next')+'</a>';
const list=arr=>arr.map(row).join('')||'<p class="muted">No matching records.</p>';
const book=o=>'<button class="save" aria-label="'+(saved.includes(o.id)?'Remove from saved':'Save to favorites')+'" aria-pressed="'+saved.includes(o.id)+'" data-save="'+o.id+'">'+icon('Saved')+'</button>';
function feature(){
 const options=[cover,records.get('sheffield-southern-railway-station'),records.get('tuscumbia-railway-depot'),records.get('forks-of-cypress')].filter(Boolean);
 slide=(slide+options.length)%options.length;const o=options[slide];
 return pic(o.img)+book(o)+'<span class="tag">Featured photograph</span><h1>'+esc(o.title)+'</h1><span>'+esc([o.town!=='Florence'?o.town:'',o.date].filter(Boolean).join(' | '))+'</span><div class="actions"><a class="cta" href="#'+o.id+'">View photo '+icon('next')+'</a>'+(options.length>1?'<button class="arrow" data-step="-1" aria-label="Previous photograph">'+icon('prev')+'</button><button class="arrow" data-step="1" aria-label="Next photograph">'+icon('next')+'</button>':'')+'</div>'
}
function home(){
 const cities=towns.map(t=>{const o=records.get(slug(t)),im=({Florence:byTown(t)[0]?.img,Sheffield:byTown(t)[0]?.img,Tuscumbia:records.get('tuscumbia-railway-depot')?.img,Belgreen:url('images/belgreen-first-day-kaleb-bray.webp')})[t];return '<a class="city" href="'+(o?'#'+o.id:url(communityFile(t)))+'">'+pic(im||o?.img)+t+'</a>'}).join('');
 return '<div class="hero">'+feature()+'</div>'+head('Explore by community')+'<div class="cities">'+cities+'</div>'+'<div class="homefoot"><a class="cta" href="../heritage-maps.html">Explore community heritage maps</a></div>'+head('The Heritage Journal','journal')+list(all().filter(o=>o.type==='Journal').reverse().slice(0,3))+head('The People Who Made Us','people')+list(all().filter(o=>o.type==='People').reverse().slice(0,3))+'<div class="homefoot"><a class="cta" href="#share">Share your story</a><button data-refresh>Refresh app</button><button data-install>Install app</button><a href="../">Visit website</a></div><p class="muted">Cover photograph courtesy of the Florence-Lauderdale Public Library. Photographer unknown.</p>'
}
function archive(){const types=['All','Photographs','Architecture','Documents','Lost landmarks'];return '<h1>Archives</h1><p><a class="cta" href="../heritage-maps.html">Community heritage maps</a> <a class="cta" href="../florence-from-above.html">Florence From Above</a></p><div class="tools">'+types.map(t=>'<button data-filter="'+t+'" aria-pressed="'+(filter===t)+'">'+t+'</button>').join('')+'</div>'+list(all().filter(o=>!['Journal','People','Communities'].includes(o.type)&&(filter==='All'||filter===o.type||filter==='Photographs'&&o.img&&o.type!=='Documents')))}
function render(){
 const k=location.hash.slice(1)||'explore',o=records.get(k);
 if(modal.open)modal.close();
 let tab=o?({Journal:'journal',People:'people',Communities:'explore'}[o.type]||'archives'):k;
 document.querySelectorAll('#menu a').forEach(a=>{if(a.hash==='#'+tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 let html='';
 if(k==='explore')html=home();
 else if(k==='share')html='<h1>Share your story</h1><p class="muted">Send a memory, letter or photograph to the project. Include the place, the approximate date and how you would like to be credited. Only share material you have permission to contribute.</p><p><a class="cta" href="../index.html#submit">Open the submission form</a></p><p class="muted"><a href="../policies.html#submissions">Read the submission policy</a></p>';
 else if(k==='archives')html=archive();
 else if(k==='journal')html='<h1>The Heritage Journal</h1>'+list(all().filter(r=>r.type==='Journal').reverse());
 else if(k==='people')html='<h1>The People Who Made Us</h1><p class="muted">First-person memories, family histories, and the stories of the people who shaped our communities.</p>'+list(all().filter(r=>r.type==='People').reverse())+'<p><a class="cta" href="#share">Share your story</a></p>';
 else if(k==='timeline')html='<h1>Regional timeline</h1>'+(timeline?'<dl class="timeline">'+timeline+'</dl>':'<a href="../journal.html#timeline">Open the website timeline</a>');
 else if(k==='saved')html='<h1>Saved</h1><p class="muted">Favorites are stored on this device.</p>'+(saved.length?list(saved.map(id=>records.get(id)).filter(Boolean)):'<p>Tap the bookmark on a photograph, story or community to save it here.</p><div class="tools"><a href="#explore">Explore the collection</a></div>');
 else if(k==='search')html='<h1>Search the collection</h1><input type="search" aria-label="Search the collection" placeholder="Try Sheffield or Weeden Heights"><div id="results"></div>';
 else if(o)html='<article class="reader"><div class="head"><a href="#'+tab+'">'+icon('prev')+' '+(tab==='explore'?'Explore':tab==='journal'?'Journal':tab==='people'?'People':'Archives')+'</a>'+book(o)+'</div><span class="tag">'+esc([o.type==='People'?'The People Who Made Us':o.type,o.town!==o.title?o.town:'',o.date].filter(Boolean).join(' | '))+'</span><h1>'+esc(o.title)+'</h1>'+(o.type==='Communities'?'<p><a class="cta" href="../heritage-maps.html#'+slug(o.title)+'">Explore '+esc(o.title)+' landmark map</a></p>':'')+o.html+'<div class="tools"><button data-share>Share</button><a class="website-source" href="'+url(o.source)+'">View on website</a></div>'+(o.type==='Communities'?head('Local photographs')+list(byTown(o.title))+'<a class="cta" href="#timeline">Regional timeline</a>':'')+'</article>';
 else html='<h1>Record unavailable</h1><a href="#explore">Return to Explore</a>';
 document.title=(o?.title||k[0].toUpperCase()+k.slice(1))+' | Northwest Alabama Heritage';
 page.innerHTML=(failures.length?'<p class="muted">Some collections could not load. <button data-retry>Try again</button></p>':'')+(k==='explore'?html:'<div class="narrow">'+html+'</div>');
 page.querySelectorAll('.reader a:not(.website-source),.timeline a').forEach(a=>{const u=new URL(a.href);if(u.origin!==location.origin)return;
 const dest=u.pathname.split('/').pop()+u.hash;const target=routes[dest]||(!u.hash?routes[dest.split('#')[0]]:null);if(target)a.href='#'+target});
 page.querySelectorAll('.reader a:has(img)').forEach(a=>a.replaceWith(...a.childNodes));
 page.querySelectorAll('.reader img').forEach(im=>{im.tabIndex=0;im.setAttribute('role','button');im.setAttribute('aria-label','Enlarge '+im.alt);im.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();im.click()}}});
 if(k==='search'){const input=page.querySelector('input');input.oninput=()=>{const terms=input.value.trim().toLowerCase().split(/\s+/);$('#results').innerHTML=list(all().filter(r=>terms.every(t=>r.key.includes(t))))};input.value=get('query','');input.oninput();input.addEventListener('input',()=>save('query',input.value));input.focus()}else page.focus({preventScroll:true});
 window.scrollTo(0,0)
}
document.addEventListener('error',e=>{const im=e.target;if(im.tagName==='IMG'&&im.isConnected){if(im.closest('.reader')){im.replaceWith(document.createTextNode(im.alt+' (image unavailable)'))}else im.remove()}},true);
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');
 if(e.target.matches('.reader img')){popup(pic(e.target.src,e.target.alt)+'<p>'+esc(e.target.alt)+'</p>',true);panel.querySelector('img').onclick=ev=>ev.target.classList.toggle('full');return}
 if(!b)return;const d=b.dataset;
 if(d.step){slide+=Number(d.step);$('.hero').innerHTML=feature();$('.hero [data-step="'+d.step+'"]').focus({preventScroll:true})}
 if(d.save){const id=d.save;const next=saved.includes(id)?saved.filter(x=>x!==id):[id,...saved];if(!save('saved',next))return notice('Device storage unavailable');saved=next;b.outerHTML=book(records.get(id));notice(saved.includes(id)?'Saved to favorites':'Removed from favorites')}
 if(d.font){font(d.font);save('font',Number(d.font));modal.close()}
 if(d.filter){filter=d.filter;render()}
 if('install' in d)install();
 if('retry' in d||'refresh' in d){if(!navigator.onLine)return notice('Connect to the internet to refresh');const next=new URL(location.href);next.searchParams.set('refresh',Date.now().toString());location.replace(next.href)}
 if('share' in d){try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else{await navigator.clipboard.writeText(location.href);notice('Link copied')}}catch(err){if(err.name!=='AbortError')popup('<h2>Share this link</h2><input readonly value="'+esc(location.href)+'">')}}
});
window.onhashchange=()=>{if(ready)render()};
async function start(){
 const files=['journal','people','architecture','documents','lost-landmarks',...towns.filter(t=>t!=='Florence').map(slug)];
 await Promise.all(files.map(f=>read(f+'.html').catch(()=>failures.push(f))));
 for(const o of all()){if(o.type==='Journal'||o.type==='People'||o.type==='Communities'||o.type==='Documents'||o.source.endsWith('#'+o.id))routes[o.source]=o.id;const temp=document.createElement('template');temp.innerHTML=o.html;o.key=[o.title,o.town,o.date,o.type,temp.content.textContent].join(' ').toLowerCase()}
 ready=true;render()
}
if('serviceWorker' in navigator){
 const registration=navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{notice('Offline reading unavailable');return null});
 const checkForUpdate=()=>{if(navigator.onLine)registration.then(r=>r?.update()).catch(()=>{})};
 checkForUpdate();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkForUpdate()});
 window.addEventListener('online',checkForUpdate);
}
start();
