(function(){
"use strict";
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var hasGsap=typeof gsap!=='undefined';
if(!hasGsap||reduced){document.documentElement.classList.add('no-anim');}
/* loader */
var loader=document.getElementById('loader'),pct=document.getElementById('lpct');
var seen=false;try{seen=sessionStorage.getItem('elin-loaded')==='1';}catch(e){}
function killLoader(){if(loader){loader.classList.add('done');setTimeout(function(){loader.remove();},1100);}heroIn();}
if(loader&&seen){loader.remove();loader=null;}
else if(loader){var n=0;var iv=setInterval(function(){n=Math.min(100,n+Math.ceil(Math.random()*14));if(pct)pct.textContent=(n<10?'00':n<100?'0':'')+n;if(n>=100){clearInterval(iv);try{sessionStorage.setItem('elin-loaded','1');}catch(e){}setTimeout(killLoader,220);}},130);
setTimeout(function(){clearInterval(iv);killLoader();},3200);}
/* lenis + gsap */
var lenis=null;
if(hasGsap&&typeof ScrollTrigger!=='undefined'){gsap.registerPlugin(ScrollTrigger);}
if(typeof Lenis!=='undefined'&&!reduced){lenis=new Lenis({lerp:.09,smoothWheel:true});
 if(hasGsap){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000);});gsap.ticker.lagSmoothing(0);}
 else{function raf(t){lenis.raf(t);requestAnimationFrame(raf);}requestAnimationFrame(raf);}}
/* header */
var header=document.querySelector('header');
var hasHero=!!document.querySelector('.hero-frame');
function onScroll(){if(header)header.classList.toggle('solid',!hasHero||window.scrollY>window.innerHeight*.72);}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
/* menu + clock */
var menu=document.getElementById('menu');
function clock(){var el=document.getElementById('dubaiClock');if(!el)return;try{el.textContent='Dubai — '+new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Dubai',hour:'2-digit',minute:'2-digit',second:'2-digit'});}catch(e){}}
clock();setInterval(clock,1000);
var burger=document.getElementById('burger'),mclose=document.getElementById('menuClose');
if(burger)burger.addEventListener('click',function(){menu.classList.add('open');if(lenis)lenis.stop();});
if(mclose)mclose.addEventListener('click',function(){menu.classList.remove('open');if(lenis)lenis.start();});
/* curtain transitions */
var curtain=document.getElementById('curtain');
document.querySelectorAll('a[data-curtain]').forEach(function(a){
 a.addEventListener('click',function(ev){var href=a.getAttribute('href');
  if(!href||href.charAt(0)==='#'||reduced||!hasGsap)return;ev.preventDefault();
  if(menu)menu.classList.remove('open');
  gsap.timeline().set(curtain,{yPercent:101}).to(curtain,{yPercent:0,duration:.65,ease:'power4.inOut'})
   .add(function(){window.location.href=href;});});});
/* hero slideshow */
var slides=document.querySelectorAll('.hero-slide'),prog=document.getElementById('heroProg'),cur=0;
if(slides.length>1&&!reduced){setInterval(function(){slides[cur].classList.remove('on');cur=(cur+1)%slides.length;slides[cur].classList.add('on');if(prog)prog.textContent='0'+(cur+1)+' / 0'+slides.length;},5200);}
function heroIn(){if(!hasGsap||reduced)return;
 gsap.to('.hero-copy .line-mask>span',{y:0,duration:1.25,ease:'expo.out',stagger:.13,delay:.1});
 gsap.fromTo('.hero-copy .fade-in',{opacity:0,y:24},{opacity:1,y:0,duration:1,ease:'expo.out',stagger:.12,delay:.55});}
if(!loader)heroIn();
/* scroll animations */
if(hasGsap&&!reduced){
 gsap.utils.toArray('.reveal').forEach(function(el){
  gsap.to(el,{opacity:1,y:0,duration:1.05,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}});});
 gsap.utils.toArray('.clip-reveal').forEach(function(el){
  gsap.to(el,{clipPath:'inset(0 0 0% 0)',duration:1.3,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 86%'}});});
 gsap.utils.toArray('.parallax img').forEach(function(img){
  gsap.fromTo(img,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:true}});});
 /* word reveal scrub */
 document.querySelectorAll('.word-reveal').forEach(function(el){
  var words=el.querySelectorAll('.w');if(!words.length)return;
  gsap.to(words,{opacity:1,stagger:.06,ease:'none',scrollTrigger:{trigger:el,start:'top 82%',end:'bottom 45%',scrub:true}});});
 /* counters */
 document.querySelectorAll('[data-count]').forEach(function(el){
  var end=parseFloat(el.getAttribute('data-count')),dec=el.getAttribute('data-dec')?1:0,obj={v:0};
  gsap.to(obj,{v:end,duration:1.8,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%',once:true},
   onUpdate:function(){el.textContent=obj.v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,',');}});});
 /* pinned expand signature */
 var pin=document.querySelector('.pin-scene');
 if(pin){var img=pin.querySelector('.pin-img'),title=pin.querySelector('.pin-title'),corners=pin.querySelectorAll('.corner');
  gsap.timeline({scrollTrigger:{trigger:pin,start:'top top',end:'+=140%',scrub:true,pin:true,anticipatePin:1}})
   .to(corners,{opacity:0,y:-18,stagger:.05,ease:'none'},0)
   .to(img,{width:'100vw',height:'100svh',ease:'none'},0)
   .fromTo(title,{opacity:0,y:60},{opacity:1,y:0,ease:'none'},.45);}
}
/* offerings hover preview */
var prev=document.getElementById('hoverPrev');
if(prev&&window.matchMedia('(hover:hover)').matches){
 var pimg=prev.querySelector('img'),px=0,py=0,tx=0,ty=0;
 window.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;});
 (function loop(){px+=(tx-px)*.1;py+=(ty-py)*.1;prev.style.left=(px-125)+'px';prev.style.top=(py-165)+'px';requestAnimationFrame(loop);})();
 document.querySelectorAll('.offer-row[data-img]').forEach(function(row){
  row.addEventListener('mouseenter',function(){pimg.src=row.getAttribute('data-img');prev.classList.add('on');});
  row.addEventListener('mouseleave',function(){prev.classList.remove('on');});});}
/* cursor */
var cursor=document.getElementById('cursor');
if(cursor&&window.matchMedia('(hover:hover)').matches){
 var cx=innerWidth/2,cy=innerHeight/2,gx=cx,gy=cy;
 window.addEventListener('mousemove',function(e){gx=e.clientX;gy=e.clientY;});
 (function cl(){cx+=(gx-cx)*.2;cy+=(gy-cy)*.2;cursor.style.left=cx+'px';cursor.style.top=cy+'px';requestAnimationFrame(cl);})();
 document.querySelectorAll('[data-view]').forEach(function(el){
  el.addEventListener('mouseenter',function(){cursor.classList.add('view');});
  el.addEventListener('mouseleave',function(){cursor.classList.remove('view');});});}
/* faq */
document.querySelectorAll('.faq-item button').forEach(function(btn){
 btn.addEventListener('click',function(){var item=btn.parentElement,a=item.querySelector('.faq-a'),open=item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(function(o){o.classList.remove('open');o.querySelector('.faq-a').style.maxHeight='0px';});
  if(!open){item.classList.add('open');a.style.maxHeight=a.scrollHeight+'px';}});});
/* inquiry chips -> whatsapp */
var waBtn=document.getElementById('waSend'),picked='Premium PPF';
document.querySelectorAll('.chip').forEach(function(chip){
 chip.addEventListener('click',function(){document.querySelectorAll('.chip').forEach(function(c){c.classList.remove('on');});
  chip.classList.add('on');picked=chip.getAttribute('data-service');updateWa();});});
function updateWa(){if(!waBtn)return;var car=(document.getElementById('carInput')||{}).value||'';
 var msg='Hello Elin Shine, I would like a quote for '+picked+(car?' for my '+car:'')+'.';
 waBtn.href='https://wa.me/message/6GA5HERQRCBJC1?text='+encodeURIComponent(msg);}
window.__elin={gsap:hasGsap,scrollTrigger:typeof ScrollTrigger!=='undefined',lenis:!!lenis};
var carInput=document.getElementById('carInput');if(carInput)carInput.addEventListener('input',updateWa);updateWa();
})();

/* v2: video life, hover video preview, BA slider, filmstrip scrub */
(function(){
"use strict";
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var vids=document.querySelectorAll('video');
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting){e.target.play&&e.target.play().catch(function(){});}
  else if(!e.target.closest('.hero-frame')){e.target.pause&&e.target.pause();}
 });},{threshold:.12});
 vids.forEach(function(v){io.observe(v);});
}else{vids.forEach(function(v){v.play&&v.play().catch(function(){});});}
var prev=document.getElementById('hoverPrev');
if(prev&&window.matchMedia('(hover:hover)').matches){
 var pv=prev.querySelector('video');
 document.querySelectorAll('.offer-row[data-vid]').forEach(function(row){
  row.addEventListener('mouseenter',function(){
   if(pv){var src=row.getAttribute('data-vid');
    if(pv.getAttribute('src')!==src){pv.setAttribute('src',src);pv.load();}
    pv.play().catch(function(){});}
   prev.classList.add('on');});
  row.addEventListener('mouseleave',function(){prev.classList.remove('on');if(pv)pv.pause();});});}
document.querySelectorAll('.ba').forEach(function(ba){
 function set(x){var r=ba.getBoundingClientRect();
  var p=Math.max(4,Math.min(96,(x-r.left)/r.width*100));ba.style.setProperty('--x',p+'%');}
 var drag=false;
 ba.addEventListener('pointerdown',function(e){drag=true;ba.setPointerCapture(e.pointerId);set(e.clientX);});
 ba.addEventListener('pointermove',function(e){if(drag)set(e.clientX);});
 ba.addEventListener('pointerup',function(){drag=false;});
 if(typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined'&&!reduced){
  var o={x:18};gsap.to(o,{x:72,duration:1.6,ease:'expo.inOut',
   scrollTrigger:{trigger:ba,start:'top 72%',once:true},
   onUpdate:function(){ba.style.setProperty('--x',o.x+'%');}});}});
if(typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined'&&!reduced){
 document.querySelectorAll('.filmstrip .ftrack').forEach(function(track){
  gsap.to(track,{x:function(){return -(track.scrollWidth-innerWidth+80);},ease:'none',
   scrollTrigger:{trigger:track.parentElement,start:'top bottom',end:'bottom top',scrub:1,invalidateOnRefresh:true}});});
 document.querySelectorAll('.media-band video').forEach(function(v){
  gsap.fromTo(v,{yPercent:-7},{yPercent:7,ease:'none',
   scrollTrigger:{trigger:v.parentElement,start:'top bottom',end:'bottom top',scrub:true}});});
 document.querySelectorAll('.parallax video,.parallax img').forEach(function(m){
  gsap.fromTo(m,{yPercent:-5},{yPercent:5,ease:'none',
   scrollTrigger:{trigger:m.parentElement,start:'top bottom',end:'bottom top',scrub:true}});});}
})();
