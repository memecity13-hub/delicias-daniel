(() => {
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const langs=['en','es','hy'];let lang=0;const language=$('#language'), burger=$('#hamburger');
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

});
const originalTitle=document.title;
function setLanguage(l) {
 if(!langs.includes(l))return;
 lang=langs.indexOf(l);
 document.documentElement.lang=l;
 all('a[href]').forEach(link=>{
   const path=link.dataset.homePath||link.getAttribute('href');
   if(!/^\/(?:[?#]|$)/.test(path))return;
   link.dataset.homePath=path;
   link.setAttribute('href',(l==='en'?'/':'/'+l+'/')+path.slice(1));
 });
 $('#lang-code').textContent=['EN','ES','ՀԱՅ'][lang];

 all('[data-es]').forEach(el=>{if(!el.dataset.en)el.dataset.en=el.textContent;el.textContent=el.dataset[l]});
 all('[data-aes]').forEach(el=>{if(!el.dataset.aen)el.dataset.aen=el.getAttribute('aria-label');el.setAttribute('aria-label',el.dataset['a'+l])});
 all('[data-image-es]').forEach(el=>{
  if(!el.dataset.imageEn)el.dataset.imageEn=el.alt;
  el.alt=[el.dataset.imageEn,el.dataset.imageEs,el.dataset.imageHy][lang];
 });
 document.title=l==='en'?originalTitle:$('main h1').textContent+' | Delicias Daniel Catering';
 all('[data-locale]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.locale===l)));
 
}
all('[data-locale]').forEach(el=>el.onclick=()=>{
 setLanguage(el.dataset.locale);toggle(language,false);language.focus();
 try{localStorage.setItem('ddLang',el.dataset.locale)}catch{}
});

let preferred;
try{preferred=localStorage.getItem('ddLang')}catch{}
setLanguage(langs.includes(preferred)?preferred:'en');
})();
