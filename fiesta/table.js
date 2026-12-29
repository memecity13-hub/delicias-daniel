(() => {
  "use strict";
  const cover = document.querySelector(".cover");
  const tray = document.querySelector(".dish-gallery");
  if (!cover || !tray) return;

  // The original links work even when the rotating gallery is unavailable.
  const cards = Array.from(tray.querySelectorAll("a.tile"));
  const track = tray.querySelector(".tilegrid");
  const controls = tray.querySelector(".spin-controls");
  const indicators = tray.querySelector(".turn-markers");
  const size = cards.length;
  let current = 0;
  const dots = cards.map((card,index)=>{
    const button = document.createElement("button");
    button.type = "button";
    button.addEventListener("click",()=>center(index));
    indicators.append(button);
    return button;
  });
  const wrap = n => (n % size + size) % size;
  function center(index) {
    current = wrap(index);
    cards.forEach((card,i)=>{
      const relative = wrap(i-current);
      const next = relative > size / 2 ? relative - size : relative;
      const old = Number(card.dataset.place);
      // Move the rear card to its other side without flying over the dishes.
      if (Math.abs(old-next)>2) {
        card.classList.add("passing");
        requestAnimationFrame(()=>requestAnimationFrame(()=>card.classList.remove("passing")));
      }
      card.dataset.place = String(next);
      dots[i].setAttribute("aria-pressed",String(i===current));
    });
  }
  const nameDots = () => cards.forEach((card,i)=>{
    dots[i].setAttribute("aria-label",card.textContent.trim());
  });
  nameDots();
  new MutationObserver(nameDots).observe(track,{subtree:true,childList:true,characterData:true});
  tray.querySelectorAll("[data-turn]").forEach(b=>{
    b.addEventListener("click",()=>center(current+Number(b.dataset.turn)));
  });
  tray.addEventListener("keydown",e=>{
    if (!["ArrowLeft","ArrowRight","Home","End"].includes(e.key) || e.metaKey || e.ctrlKey || e.altKey) return;
    e.preventDefault();
    center(e.key==="Home"?0:e.key==="End"?size-1:current+(e.key==="ArrowRight"?1:-1));
    if(e.target.closest(".tile")) cards[current].focus({preventScroll:true});
    if(e.target.closest(".turn-markers")) dots[current].focus({preventScroll:true});
  });
  cards.forEach((card,i)=>{
    card.addEventListener("focus",()=>{if(card.matches(":focus-visible")) center(i)});
    card.draggable = false;
    card.querySelector("img").draggable = false;
  });
  let pointer = null;
  let preventClick = false;
  track.addEventListener("pointerdown",event=>{
    preventClick = false;
    pointer = event.isPrimary && event.button===0 ? {id:event.pointerId,x:event.clientX,y:event.clientY} : null;
  });
  track.addEventListener("pointercancel",()=>{pointer=null});
  track.addEventListener("pointermove",ev=>{
    if(!pointer || ev.pointerId!==pointer.id) return;
    const dx = ev.clientX-pointer.x;
    if(Math.abs(dx)>12 && Math.abs(dx)>Math.abs(ev.clientY-pointer.y)*1.5){
      track.setPointerCapture(ev.pointerId);
    }
  });
  track.addEventListener("pointerup",event=>{
    if(!pointer || pointer.id!==event.pointerId)return;
    const distance=event.clientX-pointer.x;
    if(Math.abs(distance)>35 && Math.abs(event.clientY-pointer.y)<Math.abs(distance)*.7){
      preventClick=true;
      center(current+(distance<0?1:-1));
    }
    pointer=null;
  });
  track.addEventListener("click",e=>{
    if(preventClick && e.detail>0){ e.preventDefault();e.stopPropagation() }
    preventClick=false;
  },true);
  center(0);
  controls.hidden = false;
  tray.classList.add("dimensional");

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer3d = matchMedia("(hover: hover) and (pointer: fine)");
  // The photo, seal and reflections move at different depths.
  const variables = ["--dx","--dy","--px","--py","--ry","--rx","--shine"];
  const immersive = [cover,document.querySelector("#events .eventphoto"),...document.querySelectorAll(".k-photo")].filter(Boolean);
  for (const surface of immersive) {
    let frame = 0;
    function reset(){
      cancelAnimationFrame(frame);
      variables.forEach(prop=>surface.style.removeProperty(prop));
    }
    surface.addEventListener("pointermove",e=>{
      if(reduced.matches||!pointer3d.matches||e.pointerType==="touch")return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(()=>{
        const rect = surface.getBoundingClientRect();
        const x = Math.max(-1,Math.min(1,2*(e.clientX-rect.left)/rect.width-1));
        const y = Math.max(-1,Math.min(1,2*(e.clientY-rect.top)/rect.height-1));
        const values=[-8*x+"px",-5*y+"px",10*x+"px",7*y+"px",7*x+"deg",-6*y+"deg",50+45*x+"%"];
        variables.forEach((prop,i)=>surface.style.setProperty(prop,values[i]));
      });
    },{passive:true});
    surface.addEventListener("pointerleave",reset);
    reduced.addEventListener?.("change",reset);
  }
  if("IntersectionObserver" in window){
    const observer = new IntersectionObserver(([entry])=>cover.classList.toggle("in-view",entry.isIntersecting));
    observer.observe(cover);
  }
})();
