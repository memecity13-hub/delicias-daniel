(() => {
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const request=$('#request'), field=n=>request.elements.namedItem(n);
const langs=['en','es','hy'];
let lang=0, photo=0, requestId='', identity='';
const t=(...strings)=>strings[lang], selected=new Set();
const photos=[
 ["/media/on-site-taco-grill.webp", "At the taco grill", "Taquiza a la plancha", "Տակոյի միսը գրիլի վրա"],
 ["/media/taquiza-tortillas.webp", "Warm tortillas", "Tortillas al comal", "Տաք տորտիլյաներ"],
 [73,'Golden taquitos','Taquitos dorados','Ոսկեգույն տակիտոներ'],[72,'Fish ceviche','Ceviche de pescado','Ձկան սևիչե'],[74,'Enchiladas','Enchiladas','Էնչիլադաներ'],[85,'Fresh vegetables','Verduras frescas','Թարմ բանջարեղեն'],
 [70,'Mexican rice','Arroz mexicano','Մեքսիկական բրինձ'],[71,'Ceviche','Ceviche','Սևիչե'],[75,'Salsa roja','Salsa roja','Կարմիր սալսա'],[87,'Rolled taquitos','Taquitos enrollados','Տակիտոներ'],[89,'Trays of taquitos','Charolas de taquitos','Տակիտոներ սկուտեղներով'],[88,'Vegetable prep','Verduras cortadas','Բանջարեղեն'],[79,'Tomatoes','Tomates','Լոլիկներ'],[80,'Onion prep','Cebollas','Սոխ'],[90,'House sauces','Salsas de la casa','Սոուսներ'],[91,'Fresh salsa','Salsa fresca','Թարմ սալսա'],[92,'Red salsa','Salsa roja','Կարմիր սալսա']
];
const language=$('#language'), burger=$('#hamburger');
function toggle(trigger,open) {
 trigger.setAttribute('aria-expanded',String(open));
 if(trigger===language) $('#languages').hidden=!open;
 else $('#navlinks').classList.toggle('visible',open);
}
[language,burger].forEach(b=>b.onclick=e=>{
 const open=b.getAttribute('aria-expanded')==='false';
 toggle(b===language?burger:language,false);
 toggle(b,open);
 if(open&&b===burger&&e.detail===0)$('#navlinks a').focus({preventScroll:true});
});
document.addEventListener('click',e=>{
 if(!e.target.closest('.languages'))toggle(language,false);
 if(!e.target.closest('#hamburger'))toggle(burger,false);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')for(const el of [language,burger])if(el.getAttribute('aria-expanded')==='true'){toggle(el,false);el.focus()}
 if($('#album').open && ['ArrowLeft','ArrowRight'].includes(e.key))showPhoto(photo+(e.key==='ArrowLeft'?-1:1));
});
function setLanguage(l) {
 if(!langs.includes(l))return;
 lang=langs.indexOf(l);
 document.documentElement.lang=l;
 $('#lang-code').textContent=['EN','ES','ՀԱՅ'][lang];
 document.title={"en": "Taco & Pupusa Catering for Los Angeles Events | Delicias Daniel", "es": "Taquizas y pupusas para fiestas en Los Ángeles | Delicias Daniel", "hy": "Տակո և պուպուսա միջոցառումների համար Լոս Անջելեսում | Delicias Daniel"}[l];
 all('[data-es]').forEach(el=>{if(!el.dataset.en)el.dataset.en=el.textContent;el.textContent=el.dataset[l]});
 all('[data-aes]').forEach(el=>{if(!el.dataset.aen)el.dataset.aen=el.getAttribute('aria-label');el.setAttribute('aria-label',el.dataset['a'+l])});
 all('[data-alt-en]').forEach(el=>{el.alt=el.getAttribute('data-alt-'+l)});
 all('[data-pes]').forEach(el=>{if(!el.dataset.pen)el.dataset.pen=el.placeholder;el.placeholder=el.dataset['p'+l]});
 all('[data-locale]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.locale===l)));
 updateChosen(); serviceChange();validate();
}
all('[data-locale],.lang-pages a').forEach(el=>el.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();
 const next=el.dataset.locale||el.hreflang;
 setLanguage(next);toggle(language,false);if(el.dataset.locale)language.focus({preventScroll:true});
 const path=lang===0?'/':'/'+langs[lang]+'/';
 try{history.replaceState(null,'',path+location.search+location.hash)}catch{}
 $('#prints-link').value='https://deliciasdaniel.com'+path+'#prints';
 try{localStorage.setItem('ddLang',next)}catch{}
});
function swipe(el,cb){
 let x,y;
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
  if(Math.abs(dx)>60&&Math.abs(dy)<Math.abs(dx)*.4)cb(dx>0?-1:1);
 },{passive:true});
}
// The photos travel in both directions, with one dwell at each end.
function setupTour(root){
 const strip=root.querySelector('.scenes');
 const controls=root.querySelector('.carousel');
 const toggle=controls.querySelector('[data-rotation]');
 const buttons=Array.from(controls.querySelectorAll('[data-shot]'));
 const names=['patio','pupusas','celebration','event-night','comal'];
 const last=names.length-1;
 const frames=[strip.querySelector('picture')];
 frames[0].dataset.slideImage='0';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const dwell=4600;
 let current=0, target=0, direction=1, timer=0, generation=0;
 let paused=reduced.matches, visible=!('IntersectionObserver' in window);
 let progress;
 const failed=new Set();
 const active=()=>!paused && visible && !document.hidden && !document.querySelector('dialog[open]');
 function photo(i){
   if(!frames[i]){
     const el=document.createElement('picture');
     el.dataset.slideImage=String(i);
     const path='/fiesta/'+names[i];
     el.innerHTML='<source media="(max-width:740px)" srcset="'+path+'-sm.webp"><img decoding="async" fetchpriority="low" src="'+path+'.webp" alt="">';
     strip.append(el);
     frames[i]=el;
   }
   return frames[i];
 }
 function next(){
   let i=current;
   for(let n=0;n<2*last;n++){
     if(i===last)direction=-1;
     if(i===0)direction=1;
     i+=direction;
     if(i!==current&&!failed.has(i))return i;
   }
   return current;
 }
 function cancel(){
   clearTimeout(timer);
   progress?.cancel();
 }
 function schedule(){
   cancel();
   if(!active())return;
   const i=next();
   if(i===current)return;
   photo(i);
   if(!reduced.matches){
     progress=toggle.querySelector('.elapsed')?.animate?.(
       [{strokeDashoffset:100},{strokeDashoffset:0}],{duration:dwell,easing:'linear',fill:'forwards'});
   }
   timer=setTimeout(()=>{if(active())show(i,direction,true)},dwell);
 }
 function show(i,step,automatic=false){
   cancel();
   const ticket=++generation;
   target=i;
   if(i===current){schedule();return}
   const incoming=photo(i);
   const img=incoming.querySelector('img');
   function finish(){
     if(ticket!==generation)return;
     if(automatic&&!active()){target=current;return}
     if(!img.naturalWidth){
       failed.add(i);
       target=current;
       schedule();
       return;
     }
     failed.delete(i);
     for(const el of frames){
       if(!el)continue;
       el.classList.remove('entering','leaving','selected');
     }
     const outgoing=frames[current];
     strip.dataset.travel=step>0?'left':'right';
     if(!reduced.matches)outgoing.classList.add('leaving');
     incoming.classList.add('selected');
     if(!reduced.matches)incoming.classList.add('entering');
     current=i;
     direction=step;
     buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===current)));
     schedule();
   }
   if(img.complete){finish();return}
   img.onload=img.onerror=finish;
   // A stalled request must never leave a blank image or stop the loop.
   timer=setTimeout(()=>{
     if(ticket!==generation)return;
     generation++; failed.add(i); target=current; schedule();
   },8000);
 }
 function stepBy(delta){show((target+delta+names.length)%names.length,delta)}
 function setPaused(value){
   paused=value;
   toggle.dataset.paused=String(value);
   const labels=value
     ? {en:'Play slideshow',es:'Reproducir fotos',hy:'Սկսել սահիկաշարը'}
     : {en:'Pause slideshow',es:'Pausar fotos',hy:'Դադարեցնել սահիկաշարը'};
   for(const key of Object.keys(labels))toggle.dataset['a'+key]=labels[key];
   toggle.setAttribute('aria-label',labels[document.documentElement.lang]||labels.en);
   schedule();
 }
 toggle.addEventListener('click',()=>setPaused(!paused));
 buttons.forEach((b,i)=>b.addEventListener('click',()=>show(i,i>current?1:-1)));
 controls.querySelectorAll('[data-slide]').forEach(b=>b.addEventListener('click',()=>stepBy(+b.dataset.slide)));
 controls.addEventListener('keydown',e=>{
   if(!['ArrowRight','ArrowLeft'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return;
   e.preventDefault();
   stepBy(e.key==='ArrowRight'?1:-1);
   if(e.target.hasAttribute('data-shot'))buttons[target].focus({preventScroll:true});
 });
 controls.addEventListener('focusin',e=>{
   if(e.target!==toggle && e.target.matches(':focus-visible') && !paused)setPaused(true);
 });
 swipe(root,stepBy);
 document.addEventListener('visibilitychange',schedule);
 document.querySelectorAll('dialog').forEach(d=>d.addEventListener('toggle',schedule));
 reduced.addEventListener?.('change',e=>{if(e.matches)setPaused(true)});
 if('IntersectionObserver' in window){
   new IntersectionObserver(([entry])=>{
     visible=entry.isIntersecting;
     schedule();
   }).observe(strip);
 }
 setPaused(paused);
 toggle.hidden=false;
}
setupTour(document.querySelector('.cover'));
swipe($('#bigphoto'),d=>showPhoto(photo+d));
all('[data-close]').forEach(el=>el.onclick=()=>el.closest('dialog').close());
all('dialog').forEach(d=>d.addEventListener('click',e=>{
 const r=d.getBoundingClientRect();
 if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
}));
function showPhoto(n){
 photo=(n+photos.length)%photos.length;
 const [id,...caption]=photos[photo];
 $('#bigphoto').src=typeof id==='string'?id:'/media/kitchen-123'+id+'.webp';
 $('#bigphoto').alt=t(...caption);
 $('#caption').textContent=t(...caption)+'   ·   '+(photo+1)+' / '+photos.length;
 if(!$('#album').open)$('#album').showModal();
}
all('[data-photo]').forEach(el=>el.onclick=()=>showPhoto(+el.dataset.photo));
$('#backphoto').onclick=()=>showPhoto(photo-1);
$('#nextphoto').onclick=()=>showPhoto(photo+1);
$('#watch').onclick=()=>{
 const player=$('#player');
 $('#videotitle').textContent=t('Making fish ceviche','Ceviche de pescado','Ձկան սևիչե');
 player.poster='https://deliciasdaniel.com/media/delicias-ceviche-still.webp';
 player.src=$('#watch').dataset.movie;
 $('#video').showModal();
 player.play().catch(()=>{});
};
$('#video').addEventListener('close',()=>{$('#player').pause()});
// Read the rendered dish labels. Menu browsing and quote preparation do not
// depend on a second catalog download, a popup or the HTML dialog API.
const catalog=$('#full-menu'), search=$('#food-search'), mine=$('#mine');
const sections=all('#courses > details');
const labels=all('#courses [data-dish]');
const normalizeTerm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[-,./&()]+/g,' ').replace(/\s+/g,' ').trim();
const dishes=new Map(labels.map(el=>{
 const label=el.querySelector('span'),cb=el.querySelector('input');
 const names=[label.dataset.en||label.textContent,label.dataset.es,label.dataset.hy];
 return [el.dataset.dish,{el,cb,names,words:normalizeTerm(names.join(' '))}];
}));
const food=key=>dishes.get(key).names;
const vocabulary=new Set([...dishes.values()].flatMap(d=>d.words.split(' ')));
let reviewOnly=false, previousOpen=null;
function filterMenu(){
 const term=normalizeTerm(search.value),words=term.split(' ');
 const filtering=!!term||reviewOnly;
 if(filtering&&!previousOpen)previousOpen=sections.map(d=>d.open);
 let n=0;
 for(const [key,d] of dishes){
   const visible=reviewOnly?selected.has(key):!term||words.every(w=>vocabulary.has(w)?(' '+d.words+' ').includes(' '+w+' '):d.words.includes(w));
   d.el.hidden=!visible;
   d.cb.checked=selected.has(key);
   if(visible)n++;
 }
 sections.forEach((d,i)=>{
   const checks=[...d.querySelectorAll('label[data-dish]')];
   const count=checks.filter(l=>selected.has(l.dataset.dish)).length;
   const mark=d.querySelector('b');
   mark.textContent=count?String(count):'';mark.hidden=!count;
   d.hidden=!checks.some(l=>!l.hidden);
   if(filtering)d.open=!d.hidden;
   else if(previousOpen)d.open=previousOpen[i];
 });
 if(!filtering)previousOpen=null;
 mine.setAttribute('aria-pressed',String(reviewOnly));
 mine.hidden=!selected.size;
 search.placeholder=selected.size?t("Search","Buscar","Փնտրել"):search.dataset["p"+langs[lang]];
 $('#nchosen').textContent=String(selected.size);
 $('#menu-no-results').hidden=!!n;
 $('#menu-results').textContent=term?t('Matches','Resultados','Արդյունքներ')+' · '+n:'';
}
function updateChosen(){
 if(!selected.size)reviewOnly=false;
 $('#qty').textContent=selected.size?'('+selected.size+')':'';
 all('[data-menu-count]').forEach(el=>{
  el.hidden=!selected.size;
  el.textContent=selected.size||'';
 });
 const summary=$('.picks-summary');
 if(summary)summary.hidden=!selected.size;
 const chosen=$('#chosen');chosen.textContent='';
 for(const key of selected) {
  const name=food(key)[lang];
  const chip=document.createElement('button');chip.type='button';chip.textContent=name+' ×';
  chip.setAttribute('aria-label',t('Remove ','Quitar ','Հեռացնել ')+name);
  chip.onclick=()=>{selected.delete(key);updateChosen();(chosen.querySelector('button')||$('.picked a')).focus({preventScroll:true})};
  chosen.append(chip);
 }
 $('.cartlink').hidden=!selected.size;
 $('.cartlink').textContent=t('Review my menu','Revisar mi menú','Դիտել իմ մենյուն')+' ('+selected.size+')';
 filterMenu();refreshDraft();
}
function revealMenu(category,fromForm=false){
 const review=category==='mine'&&selected.size;
 reviewOnly=!!review;search.value='';previousOpen=null;
 sections.forEach(d=>{d.open=d.dataset.section===category});
 catalog.classList.add('browsing');
 $('#toquote').href=fromForm?'#my-dishes':'#request';
 $('#toquote .from-builder').hidden=fromForm;
 $('#toquote .from-form').hidden=!fromForm;
 $('#leave-menu').href=fromForm?'#my-dishes':'#menu';
 filterMenu();
}
function moveTo(el){
 el.focus({preventScroll:true});
 el.scrollIntoView({block:'start',behavior:'instant'});
}
function routeMenu(category,fromForm){
 revealMenu(category,fromForm);
 if(location.hash!=='#full-menu'){
  try{history.pushState(null,'','#full-menu')}catch{location.hash='full-menu'}
 }
 const active=sections.find(s=>s.dataset.section===category);
 moveTo(active?active.querySelector('summary'):catalog);
}
all('a[href="#full-menu"]').forEach(link=>{
 link.addEventListener('click',e=>{
   if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   toggle(burger,false);
   routeMenu(link.dataset.pick||'all',!!link.closest('form'));
   e.preventDefault();
 });
});
for(const [key,d] of dishes){
 d.cb.onchange=()=>{
  if(d.cb.checked)selected.add(key);else selected.delete(key);
  updateChosen();
  if(d.el.hidden||!d.el.closest('details').open)(selected.size?mine:$('#picktitle')).focus({preventScroll:true});
 };
}
mine.onclick=()=>{reviewOnly=!reviewOnly;search.value='';filterMenu()};
search.oninput=()=>{reviewOnly=false;filterMenu()};
$('#clear-search').onclick=()=>{reviewOnly=false;search.value='';filterMenu();search.focus()};
$('#leave-menu').onclick=()=>catalog.classList.remove('browsing');
window.addEventListener('hashchange',()=>{
 if(location.hash==='#full-menu'&&!catalog.classList.contains('browsing'))revealMenu('all',false);
});
all('[data-occasion]').forEach(el=>el.onclick=()=>{field('event').value=el.dataset.occasion;field('event').dispatchEvent(new Event('change',{bubbles:true}))});


let flexibleEnd=field('end').value;
function serviceChange(){
 const value=field('service').value, fixed=/^[2345]h$/.test(value);
 const start=field('start').value,end=field('end');
 if(fixed){
   if(!end.readOnly)flexibleEnd=end.value;
   end.readOnly=true;
   if(start){
     const [h,m]=start.split(':');
     end.value=String((Number(h)+Number(value[0]))%24).padStart(2,'0')+':'+m;
   }else end.value='';
 }else if(end.readOnly){
   end.readOnly=false;
   end.value=flexibleEnd;
 }
 const nextDay=start&&end.value&&end.value<start;
 const timing=fixed?t('Choose a start time and we’ll calculate the end time.','Elige la hora de inicio y calcularemos la de salida.','Ընտրեք սկիզբը, և մենք կհաշվենք ավարտի ժամը։'):
  t('Times are optional. An earlier end time means the next day.','Las horas son opcionales. Si el fin es más temprano, será al día siguiente.','Ժամերը պարտադիր չեն։ Ավելի վաղ ավարտի ժամը նշանակում է հաջորդ օր։');
 $('#timing').textContent=t('Los Angeles time. ','Hora de Los Ángeles. ','Լոս Անջելեսի ժամանակով։ ')+(nextDay?t('Your service ends the next day.','El servicio termina al día siguiente.','Սպասարկումն ավարտվում է հաջորդ օրը։'):timing);
 validate();
 const pick=$('#duration-pick');
 if(pick){
  pick.hidden=false;
  const label=field('service').selectedOptions[0].textContent;
  all('[data-hours]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.hours===value)));
  $('#slot-help').textContent=value?label+' · '+t('Added to your quote request','En tu solicitud de cotización','Ավելացվել է գնառաջարկի հարցմանը'):
    t('Choose a duration to include in your quote request.','Elige la duración para incluirla en tu solicitud.','Ընտրեք տևողությունը՝ գնառաջարկի հարցմանը ավելացնելու համար։');
 }
}
all('[data-hours]').forEach(el=>el.addEventListener('click',()=>{
 const service=field('service');
 service.value=service.value===el.dataset.hours?'':el.dataset.hours;
 service.dispatchEvent(new Event('change',{bubbles:true}));
}));
for(const name of ['start','end','service']){
 field(name).addEventListener('input',serviceChange);
 field(name).addEventListener('change',serviceChange);
}
window.addEventListener('pageshow',serviceChange);
function laDate(){
 const d=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 return ['year','month','day'].map(k=>d.find(part=>part.type===k).value).join('-');
}
function validate() {
 field('date').min=laDate();
 for(const k of ['name','location'])field(k).setCustomValidity(field(k).value&&!field(k).value.trim()?t('Enter a value.','Completa este campo.','Լրացրեք դաշտը։'):'');
 const same=field('start').value===field('end').value;
 field('end').setCustomValidity(!field('end').disabled&&field('end').value&&same?t('Choose a different end time.','Elige otra hora de fin.','Ընտրեք ավարտի այլ ժամ։'):'');
}
request.addEventListener('input',validate);
function buildDraft(){
 const val=k=>field(k).value.trim().replace(/\s+/g,' ');
 const es=lang===1;
 // Keep field labels readable by the existing staff intake parser in every locale.
 const lines=[t('DELICIAS DANIEL CATERING REQUEST','SOLICITUD DE CATERING • DELICIAS DANIEL','ՔԵՅԹՐԻՆԳԻ ՀԱՐՑՈՒՄ • DELICIAS DANIEL')];
 const key=JSON.stringify([val("name"),val("date"),val("event"),val("location")]);
 if(identity!==key)requestId="";
 identity=key;
 if(!requestId)requestId='DD-'+laDate().replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const add=(eng,spa,value)=>{if(value)lines.push((es?spa:eng)+': '+value)};
 add('Request ID','Solicitud',requestId);add('Name','Nombre',val('name'));
 if(val('event'))add('Event type','Evento',field('event').selectedOptions[0].textContent);
 add('Date','Fecha',val('date'));add('Guests','Invitados',val('guests'));add('Location','Ciudad',val('location'));
 const service=field('service').selectedOptions[0];
 add('Service','Servicio',t('On-site cooking — ','Cocina en el evento — ','On-site cooking — ')+(lang===2?service.dataset.en:service.textContent));
 const from=val('start'), to=val('end');
 if(from)add('Time','Hora',from);
 const menu=[...selected].map(key=>food(key)[lang]);
 add('Menu','Menú',menu.join(', ')||t('Please suggest a menu','Agradecería sugerencias','Խնդրում եմ առաջարկել մենյու'));
 const ends=to?t('End ','Fin ','Ավարտ ')+to+(from&&to<from?t(' next day',' del día siguiente',' հաջորդ օրը'):''):'';
 add('Details','Detalles',[lang===2?service.textContent:'',ends,val('details')].filter(Boolean).join(' · '));
 lines.push('',t('Can you confirm availability and quote a flat rate for our group, hours and menu?','¿Tienen la fecha disponible? ¿Cuál sería la tarifa fija según nuestros invitados, horario y menú?','Խնդրում եմ հաստատել հասանելիությունը և նշել գինը՝ ըստ հյուրերի թվի, ժամերի ու մենյուի։'));
 return lines.join('\n');
}
// Never send inquiry data to the static host or report a booking on launch.
// A normal SMS link, opened within the original tap, handles the OS handoff.
const sms=$('#sms'), preview=$('#message-preview'), draft=$('#draft'), feedback=$('#feedback');
const targetNumber='+18186908693';
function smsLink(body){
 const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 return 'sms:'+targetNumber+(ios?'&':'?')+'body='+encodeURIComponent(body);
}
function refreshDraft(){
 if(!preview.open&&!field('name').value) {
  sms.setAttribute('href','sms:'+targetNumber);
  feedback.textContent='';draft.textContent='';$('#long-text').hidden=true;
  return;
 }
 const body=buildDraft();
 if(draft.textContent!==body){feedback.textContent='';draft.textContent=body}
 sms.href=smsLink(body);
 $('#long-text').hidden=sms.href.length<1600;
}
function prepareText(){
 serviceChange();validate();
 if(!request.reportValidity())return false;
 refreshDraft();
 return true;
}
sms.addEventListener('click',e=>{
 if(!prepareText()){e.preventDefault();return}
 preview.open=true;
});
request.addEventListener('submit',e=>{
 e.preventDefault();
 if(prepareText())sms.click();
});
request.addEventListener('input',refreshDraft);
request.addEventListener('change',refreshDraft);
preview.addEventListener('toggle',refreshDraft);
$('#copy').onclick=async()=>{
 if(!prepareText())return;
 const body=draft.textContent;
 try{
  await navigator.clipboard.writeText(body);
  feedback.textContent=t('Copied. Paste into a text to (818) 690-8693.','Listo. Pega el mensaje en un SMS al (818) 690-8693.','Պատճենված է։ Ուղարկեք այն (818) 690-8693 համարին։');
 }catch{
  preview.open=true;
  const range=document.createRange();range.selectNodeContents(draft);
  const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
  feedback.textContent=t('Copy the selected text and paste it into Messages.','Copia el texto seleccionado y pégalo en Mensajes.','Պատճենեք ընտրված տեքստը և տեղադրեք հաղորդագրության մեջ։');
 }
};


const saved=document.documentElement.lang;
try{localStorage.setItem('ddLang',saved)}catch{}
const qs=new URLSearchParams(location.search);
const startArea=qs.get('area');
if(['Van Nuys','Burbank','Reseda','Sherman Oaks','North Hollywood'].includes(startArea)&&!field('location').value)field('location').value=startArea;
const types=new Map([['birthday','3'],['wedding','1'],['quinceanera','2'],['anniversary','9'],['corporate','4'],['party','5']]);
if(types.has(qs.get('event')))field('event').value=types.get(qs.get('event'));
setLanguage(langs.includes(saved)?saved:'en');
for(const d of dishes.values())if(d.cb.checked)selected.add(d.el.dataset.dish);
updateChosen();
document.documentElement.classList.add('planner-ready');
if(qs.get('dish')==='tacos'||qs.get('dish')==='pupusas'){
 const id=qs.get('dish')==='tacos'?'0':'1';
 revealMenu(id);
 try{history.replaceState(null,'',location.pathname+'#full-menu')}catch{}
 requestAnimationFrame(()=>moveTo(sections.find(d=>d.dataset.section===id).querySelector('summary')));
}else if(location.hash==='#full-menu'){
 revealMenu('all');
 requestAnimationFrame(()=>moveTo(catalog));
}
})();


;(() => {
 'use strict';
 const root = document.getElementById('prints');
 if (!root) return;
 const $ = s => root.querySelector(s);
 const previews = [...root.querySelectorAll('.print-item')];
 const dialog = $('#prints-view'), scroll = $('#prints-scroll'), zoom = $('#prints-zoom');
 const caption = $('#prints-caption'), counter = $('.prints-controls span');
 let index = 0;
 const scale = (el, width) => el.style.setProperty('--fit', width / Number(el.dataset.width));
 function fit() {
   const sheet = scroll.firstElementChild;
   if (!dialog.open || !sheet) return;
   const maxHeight = Number.parseFloat(getComputedStyle(scroll).maxHeight);
   const height = sheet.classList.contains('print-flyer') ? 1410 : 600;
   const natural = Number(sheet.dataset.width);
   const magnified = sheet.classList.contains('zoomed');
   const width = magnified ? natural : Math.min(scroll.clientWidth, natural * maxHeight / height);
   sheet.style.width = width + 'px';
   scale(sheet, sheet.getBoundingClientRect().width);
   if (!magnified) scroll.scrollTo(0, 0);
 }
 const observer = 'ResizeObserver' in window && new ResizeObserver(entries => {
   for (const e of entries) {
     if (e.target === scroll) fit();
     else scale(e.target, e.contentRect.width);
   }
 });
 const sizePreviews = () => previews.forEach(button => {
   const piece = button.firstElementChild;
   scale(piece, parseFloat(getComputedStyle(piece).width));
   if (observer) observer.observe(piece);
 });
 sizePreviews();
 if (observer) observer.observe(scroll);
 else window.addEventListener('resize', sizePreviews);
 window.addEventListener('resize', fit);
 function show(i) {
   index = (i + previews.length) % previews.length;
   const button = previews[index];
   const piece = button.firstElementChild.cloneNode(true);
   piece.firstElementChild.loading = 'eager';
   const title = button.getAttribute('aria-label');
   piece.firstElementChild.alt = 'Delicias Daniel Catering • ' + title + ' • (818) 690-8693';
   caption.textContent = title;
   counter.textContent = (index + 1) + ' / ' + previews.length;
   zoom.setAttribute('aria-pressed','false');
   scroll.replaceChildren(piece);
   if (!dialog.open) dialog.showModal();
   fit();
 }
 previews.forEach((button,i) => button.addEventListener('click', () => show(i)));
 $('#prints-close').addEventListener('click', () => dialog.close());
 dialog.addEventListener('close', () => scroll.replaceChildren());
 $('.prints-controls button:first-child').addEventListener('click', () => show(index - 1));
 $('.prints-controls button:last-child').addEventListener('click', () => show(index + 1));
 dialog.addEventListener('keydown', e => {
   if (zoom.getAttribute('aria-pressed') === 'true') return;
   if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
     e.preventDefault();
     show(index + (e.key === 'ArrowLeft' ? -1 : 1));
   }
 });
 zoom.addEventListener('click', () => {
   const active = scroll.firstElementChild.classList.toggle('zoomed');
   zoom.setAttribute('aria-pressed',String(active));
   fit();
   if (active) scroll.scrollLeft = (scroll.scrollWidth - scroll.clientWidth) / 2;
 });
 scroll.addEventListener('click', () => {
   if (zoom.getAttribute('aria-pressed') === 'true') zoom.click();
 });
 const message = $('#prints-status'), fallback = $('#prints-link');
 const t = (en,es,hy) => ({ en,es,hy }[document.documentElement.lang] || en);
 $('#prints-share').addEventListener('click', async () => {
   message.textContent = '';
   fallback.hidden = true;
   const url = fallback.value;
   if (navigator.share) {
     try {
       await navigator.share({ title:'Delicias Daniel Catering', text:'Delicias Daniel Catering • (818) 690-8693', url });
       return;
     } catch (error) {
       if (error.name === 'AbortError') return;
     }
   }
   try {
     await navigator.clipboard.writeText(url);
     message.textContent = t('Card link copied.','Enlace de la tarjeta copiado.','Այցեքարտի հղումը պատճենված է։');
   } catch {
     message.textContent = t('Copy this link to share our card.','Copia el enlace para compartir nuestra tarjeta.','Պատճենեք հղումը՝ մեր այցեքարտը տարածելու համար։');
     fallback.hidden = false;
     fallback.select();
   }
 });
})();

;(() => {
  const video = document.getElementById('abarcalyst-video');
  if (!video) return;
  const container = video.closest('.ab-video');
  const controls = container.querySelector('.ab-controls');
  const play = document.getElementById('abarcalyst-play');
  const sound = document.getElementById('abarcalyst-sound');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;
  let userPaused = false;
  let failed = false;
  video.muted = true;
  video.controls = false;
  controls.hidden = false;
  function sync() {
    controls.classList.toggle('playing', !video.paused);
    controls.classList.toggle('audible', !video.muted && video.volume > 0);
  }
  function start() {
    if (failed) return;
    if (!video.hasAttribute('src')) video.src = video.dataset.movie;
    video.play().catch(sync);
  }
  function visiblePlayback() {
    if (!inView || document.hidden) {
      video.pause();
      video.muted = true;
      return;
    }
    if (!userPaused && !reduce.matches && !navigator.connection?.saveData) start();
  }
  play.onclick = () => {
    userPaused = !video.paused;
    if (userPaused) video.pause();
    else start();
  };
  sound.onclick = () => {
    if (!video.volume) video.volume = 1;
    video.muted = !video.muted;
    if (!video.muted && video.paused && !userPaused) start();
  };
  ['play', 'pause', 'volumechange'].forEach(name => video.addEventListener(name, sync));
  video.addEventListener('error', () => {
    if (failed) return;
    failed = true;
    controls.hidden = true;
    const fallback = document.createElement('a');
    fallback.className = 'ab-source';
    fallback.href = video.dataset.movie;
    fallback.textContent = 'ABARCALYST · MP4';
    container.append(fallback);
  });
  document.addEventListener('visibilitychange', visiblePlayback);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const last = entries[entries.length - 1];
      inView = last.isIntersecting && last.intersectionRatio >= 0.12;
      visiblePlayback();
    }, { threshold: [0, 0.12] });
    observer.observe(video);
  } else {
    const check = () => {
      const rect = video.getBoundingClientRect();
      const onscreen = rect.bottom > 0 && rect.top < innerHeight;
      if (onscreen !== inView) { inView = onscreen; visiblePlayback(); }
    };
    window.addEventListener('scroll', check, {passive:true});
    window.addEventListener('resize', check);
    check();
  }
  sync();
})();
