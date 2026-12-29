(() => {
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const request=$('#request'), field=n=>request.elements.namedItem(n);
const langs=['en','es','hy'];
let lang=0, shot=0, group=0, photo=0, requestId='', identity='';
const t=(...strings)=>strings[lang], selected=new Set();
const food=key=>{const [g,i]=key.split('.');return foodGroups[g].items[i]};
const buttons=$('#categories'), choices=$('#choices');
const labels = [
 ['40 tacos, half trays of rice and beans, chips, red and green salsa, limes and a gallon of agua fresca.','40 tacos, media charola de arroz y otra de frijoles, totopos, salsa roja y verde, limones y un galón de agua fresca.','40 տակո, կեսական սկուտեղ բրինձ և լոբի, չիպսեր, երկու սալսա, լայմ և մեկ գալոն զովացուցիչ ըմպելիք։'],
 ['40 pupusas, half trays of rice and beans, curtido, salsa roja and a gallon of agua fresca.','40 pupusas, media charola de arroz y otra de frijoles, curtido, salsa roja y un galón de agua fresca.','40 պուպուսա, կեսական սկուտեղ բրինձ և լոբի, կուրտիդո, կարմիր սալսա և մեկ գալոն զովացուցիչ ըմպելիք։'],
 ['20 hamburgers or cheeseburgers, a tray of fries, condiments and a gallon of lemonade.','20 hamburguesas con o sin queso, una charola de papas fritas, condimentos y un galón de limonada.','20 համբուրգեր կամ չիզբուրգեր, մեկ սկուտեղ ֆրի, համեմունքներ և մեկ գալոն լիմոնադ։'],
 ['20 junior hamburgers, a tray of fries, condiments and a gallon of lemonade.','20 hamburguesas infantiles, una charola de papas fritas, condimentos y un galón de limonada.','20 փոքր համբուրգեր, մեկ սկուտեղ ֆրի, համեմունքներ և մեկ գալոն լիմոնադ։']
];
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
 document.title=t('Taco & Pupusa Catering in Los Angeles','Taquizas y pupusas para eventos en Los Ángeles','Տակո և պուպուսա Լոս Անջելեսում')+' | Delicias Daniel Catering';
 all('[data-es]').forEach(el=>{if(!el.dataset.en)el.dataset.en=el.textContent;el.textContent=el.dataset[l]});
 all('[data-aes]').forEach(el=>{if(!el.dataset.aen)el.dataset.aen=el.getAttribute('aria-label');el.setAttribute('aria-label',el.dataset['a'+l])});
 all('[data-pes]').forEach(el=>{if(!el.dataset.pen)el.dataset.pen=el.placeholder;el.placeholder=el.dataset['p'+l]});
 all('[data-locale]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.locale===l)));
 updateChosen(); serviceChange();validate();
}
all('[data-locale]').forEach(el=>el.onclick=()=>{
 setLanguage(el.dataset.locale);toggle(language,false);language.focus();
 try{localStorage.setItem('ddLang',el.dataset.locale)}catch{}
});
function showShot(n){
 shot=(n+3)%3;
 let frame=$('.scenes picture[data-slide-image="'+shot+'"]');
 if(!frame){
   frame=document.createElement('picture');frame.dataset.slideImage=String(shot);
   const name=['hero','pupusas','celebration'][shot];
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
function video(ad) {
 const player=$('#player'), prefix='https://deliciasdaniel.com/media/';
 $('#partnerlinks').hidden=!ad;
 $('#videotitle').textContent=ad?'ABARCALYST':t('Making fish ceviche','Ceviche de pescado','Ձկան սևիչե');
 player.poster=prefix+(ad?'abarcalyst-commercial-poster.webp':'delicias-ceviche-still.webp');
 player.src=ad?prefix+'abarcalyst-commercial-1080p.mp4':$('#watch').dataset.movie;
 $('#video').showModal();
 player.play().catch(()=>{});
}
$('#video').addEventListener('close',()=>{$('#player').pause()});
$('.partner').onclick=()=>video(true);
$('#watch').onclick=()=>video(false);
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
function chooseGroup(i){
 group=i;const data=foodGroups[i];
 $('#groupnote').textContent=data.note[lang];choices.replaceChildren();choices.classList.toggle('bundles',i===6);
 [...buttons.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
 data.items.forEach((item,j)=>{
  const label=document.createElement('label'),cb=document.createElement('input'),name=document.createElement('span');
  const key=i+'.'+j;
  cb.type='checkbox';cb.checked=selected.has(key);
  cb.onchange=()=>{if(cb.checked)selected.add(key);else selected.delete(key);updateChosen()};
  name.textContent=item[lang];
  if(i===6){const info=document.createElement('small');info.textContent=labels[j][lang];name.append(info)}
  label.append(cb,name);choices.append(label);
 });
 $('.pickarea').scrollTop=0;
}
function pick(i){
 buttons.replaceChildren();
 foodGroups.forEach((g,n)=>{
  const b=document.createElement('button');b.type='button';b.textContent=g.title[lang];b.onclick=()=>chooseGroup(n);buttons.append(b)
 });
 chooseGroup(i);$('#picker').showModal();
 buttons.children[i].focus({preventScroll:true});
 buttons.children[i].scrollIntoView({block:'nearest'});
}
all('[data-pick]').forEach(el=>el.onclick=()=>pick(el.closest('form')?group:+el.dataset.pick));
$('#toquote').onclick=()=>{$('#picker').close();location.hash='quote';$('#quote').scrollIntoView();field('name').focus({preventScroll:true})};
all('[data-occasion]').forEach(el=>el.onclick=()=>{field('event').value=el.dataset.occasion});
$('#staffed').onclick=()=>{field('service').value='0';serviceChange()};
function serviceChange(){
 const s=+field('service').value, windowed=s===0||s===1;
 $('#endwrap').hidden=!windowed;field('end').disabled=!windowed;
 $('#startlabel').textContent=windowed?t('Service starts','Inicio del servicio','Սկիզբ'):s===2?t('Pickup time','Hora de recogida','Վերցնելու ժամ'):s===3?t('Delivery time','Hora de entrega','Առաքման ժամ'):t('Preferred time','Hora preferida','Նախընտրելի ժամ');
 $('#timing').hidden=!windowed;
}
field('service').onchange=()=>{serviceChange();validate()};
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
 add('Service','Servicio',lang===2?service.dataset.en:service.textContent);
 const from=val('start'), to=field('end').disabled?'':val('end');
 if(from)add('Time','Hora',from);
 const menu=[...selected].map(key=>food(key)[lang]);
 add('Menu','Menú',menu.join(', ')||t('Please suggest a menu','Agradecería sugerencias','Խնդրում եմ առաջարկել մենյու'));
 const ends=to?t('End ','Fin ','Ավարտ ')+to+(from&&to<from?t(' next day',' del día siguiente',' հաջորդ օրը'):''):'';
 add('Details','Detalles',[lang===2?service.textContent:'',ends,val('details')].filter(Boolean).join(' · '));
 lines.push('',t('Please confirm availability and send a quote.','Por favor, confirmen disponibilidad y envíen una cotización.','Խնդրում եմ հաստատել հասանելիությունը և ուղարկել գնառաջարկ։'));
 return lines.join('\n');
}
request.onsubmit=e=>{
 e.preventDefault();validate();if(!request.reportValidity())return;
 const body=buildDraft(), encoded=encodeURIComponent(body);
 $('#draft').textContent=body;$('#feedback').textContent='';
 const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 $('#sms').href='sms:+18186908693'+(ios?'&':'?')+'body='+encoded;
 $('#email').href='mailto:deliciasdanielcatering@gmail.com?subject='+encodeURIComponent('DD REQUEST '+requestId)+'&body='+encoded;
 const lengthy=encoded.length>1650;
 $('.messagebox .duo').hidden=lengthy;
 if(lengthy)$('#feedback').textContent=t('This message is long. Copy it above and paste it into an email to ','Este mensaje es largo. Cópialo y pégalo en un correo a ','Պատճենեք երկար հաղորդագրությունը և էլ․ փոստով ուղարկեք ')+ 'deliciasdanielcatering@gmail.com';
 $('#review').showModal();$('#review').scrollTop=0;
};
$('#copy').onclick=async()=>{
 try{
  await navigator.clipboard.writeText($('#draft').textContent);
  $('#feedback').textContent=t('Request copied.','Solicitud copiada.','Հարցումը պատճենված է։')+($('.messagebox .duo').hidden?' · deliciasdanielcatering@gmail.com':'');
 }catch{
  const range=document.createRange();range.selectNodeContents($('#draft'));
  const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
  $('#feedback').textContent=t('Use Copy on the selected text.','Copia el texto seleccionado.','Պատճենեք ընտրված տեքստը։');
 }
};
let saved;try{saved=localStorage.getItem('ddLang')}catch{}
const qs=new URLSearchParams(location.search);
const startArea=qs.get('area');
if(['Van Nuys','Burbank','Reseda','Sherman Oaks','North Hollywood'].includes(startArea)&&!field('location').value)field('location').value=startArea;
if(qs.get('event')==='birthday')field('event').value='3';
setLanguage(langs.includes(saved)?saved:'en');
if(qs.get('dish')==='tacos'||qs.get('dish')==='pupusas'){
 pick(qs.get('dish')==='tacos'?0:1);
 history.replaceState(null,'',location.pathname+'#menu');
}
})();
