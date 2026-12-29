(() => {
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const request=$('#request'), field=n=>request.elements.namedItem(n);
const langs=['en','es','hy'];
let lang=0, shot=0, group=0, photo=0, requestId='', identity='';
const t=(...strings)=>strings[lang], selected=new Set();
const food=key=>{const [g,i]=key.split('.');return foodGroups[g].items[i]};
const buttons=$('#categories'), choices=$('#choices');
const photos=[
 [73,'Golden taquitos','Taquitos dorados','Ոսկեգույն տակիտոներ'],[72,'Fish ceviche','Ceviche de pescado','Ձկան սևիչե'],[74,'Enchiladas','Enchiladas','Էնչիլադաներ'],[85,'Fresh vegetables','Verduras frescas','Թարմ բանջարեղեն'],
 [70,'Mexican rice','Arroz mexicano','Մեքսիկական բրինձ'],[71,'Ceviche','Ceviche','Սևիչե'],[75,'Salsa roja','Salsa roja','Կարմիր սալսա'],[87,'Rolled taquitos','Taquitos enrollados','Տակիտոներ'],[89,'Trays of taquitos','Charolas de taquitos','Տակիտոներ սկուտեղներով'],[88,'Vegetable prep','Verduras cortadas','Բանջարեղեն'],[79,'Tomatoes','Tomates','Լոլիկներ'],[80,'Onion prep','Cebollas','Սոխ'],[90,'House sauces','Salsas de la casa','Սոուսներ'],[91,'Fresh salsa','Salsa fresca','Թարմ սալսա'],[92,'Red salsa','Salsa roja','Կարմիր սալսա']
];
const language=$('#language'), burger=$('#hamburger');
function toggle(trigger,open) {
 trigger.setAttribute('aria-expanded',String(open));
 if(trigger===language) $('#languages').hidden=!open;
 else $('#navlinks').classList.toggle('visible',open);
}
[language,burger].forEach(b=>b.onclick=()=>{
 const open=b.getAttribute('aria-expanded')==='false';
 toggle(b===language?burger:language,false);
 toggle(b,open);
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
 all('[data-pes]').forEach(el=>{if(!el.dataset.pen)el.dataset.pen=el.placeholder;el.placeholder=el.dataset['p'+l]});
 all('[data-locale]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.locale===l)));
 updateChosen(); serviceChange();validate();
}
all('[data-locale]').forEach(el=>el.onclick=()=>{
 setLanguage(el.dataset.locale);toggle(language,false);language.focus();
 const path=lang===0?'/':'/'+langs[lang]+'/';
 history.replaceState(null,'',path+location.search+location.hash);
 $('#prints-link').value='https://deliciasdaniel.com'+path+'#prints';
 try{localStorage.setItem('ddLang',el.dataset.locale)}catch{}
});
function showShot(n){
 shot=(n+3)%3;
 let frame=$('.scenes picture[data-slide-image="'+shot+'"]');
 if(!frame){
   frame=document.createElement('picture');frame.dataset.slideImage=String(shot);
   const name=['event-night','pupusas','celebration'][shot];
   frame.innerHTML='<source media="(max-width:740px)" srcset="/fiesta/'+name+'-sm.webp"><img src="/fiesta/'+name+'.webp" alt="">';
   $('.scenes').append(frame);
 }
 const img=frame.querySelector('img');
 const apply=()=>{
   if(Number(frame.dataset.slideImage)!==shot)return;
   all('.scenes picture').forEach(p=>p.classList.toggle('selected',p===frame));
   all('[data-shot]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.shot)===shot)));
 };
 if(img.complete&&img.naturalWidth)apply();else img.onload=apply;
}
$('.scenes picture').dataset.slideImage='0';
all('[data-slide]').forEach(b=>b.onclick=()=>showShot(shot+Number(b.dataset.slide)));
all('[data-shot]').forEach(b=>b.onclick=()=>showShot(Number(b.dataset.shot)));
function swipe(el,cb){
 let x,y;
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
  if(Math.abs(dx)>60&&Math.abs(dy)<Math.abs(dx)*.4)cb(dx>0?-1:1);
 },{passive:true});
}
swipe($('.cover'),d=>showShot(shot+d));swipe($('#bigphoto'),d=>showPhoto(photo+d));
all('[data-close]').forEach(el=>el.onclick=()=>el.closest('dialog').close());
all('dialog').forEach(d=>d.addEventListener('click',e=>{
 const r=d.getBoundingClientRect();
 if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();
}));
function showPhoto(n){
 photo=(n+photos.length)%photos.length;
 const [id,...caption]=photos[photo];
 $('#bigphoto').src='/media/kitchen-123'+id+'.webp';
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
function updateChosen(){
 $('#qty').textContent=selected.size?'('+selected.size+')':'';
 const chosen=$('#chosen');chosen.replaceChildren();
 for(const key of selected) {
  const name=food(key)[lang];
  const chip=document.createElement('button');chip.type='button';chip.textContent=name+' ×';
  chip.setAttribute('aria-label',t('Remove ','Quitar ','Հեռացնել ')+name);
  chip.onclick=()=>{selected.delete(key);updateChosen();(chosen.querySelector('button')||$('.picked button')).focus()};
  chosen.append(chip);
 }
 $('.cartlink').hidden=!selected.size;
 $('.cartlink').textContent=t('Review my menu','Revisar mi menú','Դիտել իմ մենյուն')+' ('+selected.size+')';
}
const search=$('#food-search'), groupSelect=$('#group-select'), mine=$('#mine');
const order=[0,1,5,4,6,2,3,7,8];
const fold=s=>s.normalize('NFD').replace(/\p{M}+/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const choicesList=all('[data-dish]').map(el=>{
 const key=el.dataset.dish,cb=el.querySelector('input');
 cb.onchange=()=>{
  if(cb.checked)selected.add(key);else selected.delete(key);
  updateChosen(); markSelected();
  if(mine.getAttribute('aria-pressed')==='true'){
   const next=checkboxAfter(el);
   if(!selected.size)chooseGroup(group);else render(false);
   (next||$('#picktitle')).focus({preventScroll:true});
  }
 };
 return {el,key,cb,index:Number(el.dataset.group),find:fold(food(key).join(' '))};
});
function checkboxAfter(el){
 const items=choicesList.filter(d=>!d.el.hidden);
 const pos=items.findIndex(d=>d.el===el);
 return (items[pos+1]||items[pos-1])?.cb;
}
function markSelected(){
 mine.hidden=!selected.size;
 search.placeholder=selected.size?t("Search","Buscar","Փնտրել"):search.dataset["p"+langs[lang]];
 $('#nchosen').textContent=String(selected.size);
 for(const b of buttons.children){
  const n=choicesList.filter(row=>row.index===Number(b.dataset.category)&&selected.has(row.key)).length;
  b.lastElementChild.textContent=n?String(n):'';
  b.lastElementChild.hidden=!n;
 }
}
function render(scroll=true){
 const term=fold(search.value),words=term.split(' ');
 const review=mine.getAttribute('aria-pressed')==='true';
 const active=term||review?-1:group;
 let count=0;
 for(const row of choicesList){
  const show=review?selected.has(row.key):term?words.every(w=>row.find.includes(w)):row.index===group;
  row.el.hidden=!show;
  row.cb.checked=selected.has(row.key);
  if(show)count++;
 }
 const g=foodGroups[group];
 $('#pickgroup').textContent=review?t('Your menu','Tu menú','Ձեր մենյուն'):term?
  (count?t('Matches','Resultados','Արդյունքներ')+' ('+count+')':t('No matches','Sin resultados','Արդյունք չկա')):g.title[lang];
 const note=review?t('Uncheck anything you’d like to remove.','Desmarca lo que quieras quitar.','Հեռացնելու համար հանեք նշումը։'):
  term?(count?'':t('Try “chicken” or “pollo”, or pick a category.','Prueba con “pollo” o “queso”, o elige una categoría.','Փնտրեք «հավ» կամ «պանիր» կամ ընտրեք բաժինը։')):g.note[lang];
 $('#groupnote').textContent=note;
 $('#groupnote').hidden=!note;
 for(const b of buttons.children)b.setAttribute('aria-pressed',String(Number(b.dataset.category)===active));
 groupSelect.value=String(active);
 markSelected();
 if(scroll)$('.pickarea').scrollTop=0;
}
function chooseGroup(i){
 group=i;search.value='';mine.setAttribute('aria-pressed','false');render();
}
function pick(i){
 buttons.replaceChildren();groupSelect.replaceChildren();
 let option=new Option(t('Choose a category','Elige una categoría','Ընտրեք բաժինը'),'-1');
 option.disabled=true;groupSelect.add(option);
 for(const n of order){
  const title=foodGroups[n].title[lang];
  const b=document.createElement('button'),name=document.createElement('span'),num=document.createElement('b');
  b.type='button';b.dataset.category=String(n);name.textContent=title;
  b.append(name,num);b.onclick=()=>chooseGroup(n);buttons.append(b);
  groupSelect.add(new Option(title,String(n)));
 }
 chooseGroup(i);$('#picker').showModal();
 $('#picktitle').setAttribute('tabindex','-1');
 $('#picktitle').focus({preventScroll:true});
 buttons.querySelector('[aria-pressed="true"]')?.scrollIntoView({block:'nearest'});
}
groupSelect.onchange=()=>{if(groupSelect.value!=='-1')chooseGroup(Number(groupSelect.value))};
search.oninput=()=>{mine.setAttribute('aria-pressed','false');render()};
mine.onclick=()=>{
 const on=mine.getAttribute('aria-pressed')==='true';
 search.value='';mine.setAttribute('aria-pressed',String(!on));render();
};


all('[data-pick]').forEach(el=>el.onclick=()=>pick(el.closest('form')?group:+el.dataset.pick));
$('#toquote').onclick=()=>{$('#picker').close();location.hash='quote';$('#quote').scrollIntoView();field('name').focus({preventScroll:true})};
all('[data-occasion]').forEach(el=>el.onclick=()=>{field('event').value=el.dataset.occasion});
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
}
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
 requestId ||= 'DD-'+laDate().replaceAll('-','')+'-'+Math.random().toString(36).slice(2,8).toUpperCase();
 const add=(eng,spa,value)=>{if(value)lines.push((es?spa:eng)+': '+value)};
 add('Request ID','Solicitud',requestId);add('Name','Nombre',val('name'));
 add('Event type','Evento',field('event').selectedOptions[0].textContent);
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
request.onsubmit=e=>{
 e.preventDefault();validate();if(!request.reportValidity())return;
 const body=buildDraft(), encoded=encodeURIComponent(body);
 $('#draft').textContent=body;$('#feedback').textContent='';
 const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const lengthy=encoded.length>1650;
 $('#sms').href='sms:+18186908693'+(lengthy?'':(ios?'&':'?')+'body='+encoded);
 if(lengthy)$('#feedback').textContent=t('Long message. Copy the text first, then paste it into your messaging app.','Mensaje largo. Copia el texto y pégalo en tu aplicación de mensajes.','Տեքստը երկար է։ Նախ պատճենեք և տեղադրեք հաղորդագրության հավելվածում։');
 $('#review').showModal();$('#review').scrollTop=0;
};
$('#copy').onclick=async()=>{
 try{
  await navigator.clipboard.writeText($('#draft').textContent);
  $('#feedback').textContent=t('Request copied.','Solicitud copiada.','Հարցումը պատճենված է։');
 }catch{
  const range=document.createRange();range.selectNodeContents($('#draft'));
  const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
  $('#feedback').textContent=t('Use Copy on the selected text.','Copia el texto seleccionado.','Պատճենեք ընտրված տեքստը։');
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
if(qs.get('dish')==='tacos'||qs.get('dish')==='pupusas'){
 pick(qs.get('dish')==='tacos'?0:1);
 history.replaceState(null,'',location.pathname+'#menu');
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
