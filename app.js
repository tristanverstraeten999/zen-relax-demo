/* Zen and Relax — gedeelde JS: zachte page-transition + reveals + ademlabel */
(function(){
  // soft veil transition
  const v=document.createElement("div"); v.className="veil"; v.innerHTML='<div class="vmark">even ademen…</div>';
  document.body.appendChild(v);
  v.style.opacity="1"; v.classList.add("show");
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ v.style.opacity="0"; v.classList.remove("show"); }));
  function go(href){ v.style.opacity="1"; v.classList.add("show"); setTimeout(()=>{location.href=href;},520); }
  document.addEventListener("click",function(e){
    const a=e.target.closest("a"); if(!a) return;
    const h=a.getAttribute("href"); if(!h) return;
    if(h[0]==="#"||h.startsWith("http")||h.startsWith("tel:")||h.startsWith("mailto:")||a.target==="_blank") return;
    if(/\.html$/.test(h)){ e.preventDefault(); go(h); }
  });

  // reveals
  const io=new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target);} }),{threshold:.14});
  document.querySelectorAll(".rv").forEach(e=>io.observe(e));

  // ademlabel synchroon met de orb (8s: 4s in, 4s uit) — meertalig via i18n
  const bl=document.getElementById("breathLabel");
  if(bl){ let i=0;
    const ph=()=>(window.__zrBreath&&window.__zrBreath())||["Adem in…","Adem uit…"];
    bl.textContent=ph()[0];
    setInterval(()=>{ i=1-i; bl.style.opacity="0"; setTimeout(()=>{ bl.textContent=ph()[i]; bl.style.opacity="1"; },800); },4000);
  }
})();
