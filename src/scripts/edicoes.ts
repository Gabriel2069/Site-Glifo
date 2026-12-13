import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// The menu previews are decorative. Keyboard and pointer choose the same print.
const prints=document.querySelectorAll('.menu-vista');
document.querySelectorAll<HTMLElement>('[data-vista-menu]').forEach((link,i)=>{
 const select=()=>prints.forEach((print,j)=>print.classList.toggle('atual',i===j));
 link.addEventListener('pointerenter',select);
 link.addEventListener('focus',select);
});

// Each book owns its own index, including the two in the paired document.
document.querySelectorAll<HTMLElement>('.identity-board').forEach(book=>{
 const nav=book.querySelector<HTMLElement>('.identity-local-nav')!;
 const links=Array.from(nav.querySelectorAll('a'));
 const pages=links.map(link=>document.getElementById(link.hash.slice(1))!);
 let active=-1;
 const update=()=>{
  let next=0;
  for(let i=0;i<pages.length;i++)if(pages[i].getBoundingClientRect().top<innerHeight*.38)next=i;
  if(next===active)return;
  active=next;
  links.forEach((link,i)=>{
   if(active===i)link.setAttribute('aria-current','location');
   else link.removeAttribute('aria-current');
  });
  const choice=links[active];
  nav.scrollLeft=choice.offsetLeft+(choice.offsetWidth-nav.clientWidth)/2;
 };
 const tracker=new IntersectionObserver(update,{rootMargin:'-35% 0px -60% 0px'});
 pages.forEach(page=>tracker.observe(page));
 window.addEventListener('resize',update);
 update();
});

const motion=gsap.matchMedia();
motion.add('(prefers-reduced-motion: no-preference)',()=>{
 const seal=document.querySelector('.astrolabio');
 if(seal){
  gsap.fromTo(seal,{rotation:-38,scale:1.13},{rotation:48,scale:.95,ease:'none',
   scrollTrigger:{trigger:'#glifo',start:'top bottom',end:'bottom top',scrub:.55}});
  const strips=gsap.timeline({scrollTrigger:{trigger:'.tipos-moveis',start:'top 100%',end:'bottom 52%',scrub:.45}});
  strips.from('.tira-figura',{xPercent:-100,rotation:-13,ease:'power2.out'},0)
   .from('.tira-sinal',{xPercent:100,rotation:15,ease:'power2.out'},0);
 }
 // Printed sheets move independently of the surface that follows the pointer.
 document.querySelectorAll<HTMLElement>('.estampa,.ensaio-papeis,.ofertas-papeis,.maço,.indice-dupla').forEach(frame=>{
  const parts=frame.querySelectorAll<HTMLElement>('.estampa-planos img,.ensaio-papeis>img,.ofertas-papeis>img,.maço button img,.indice-dupla>div,.indice-dupla>figure');
  const rise=gsap.timeline({scrollTrigger:{trigger:frame,start:'top 101%',end:'center 62%',scrub:.48}});
  parts.forEach((part,i)=>{
   rise.fromTo(part,{xPercent:i%2?26:-18,yPercent:i%2?33:16,rotationY:i%2?38:-26,scale:.84},
    {xPercent:0,yPercent:0,rotationY:0,scale:1,duration:1,ease:'power2.out',clearProps:'transform'},i*.12);
  });
 });
 document.querySelectorAll<HTMLElement>('.acervo-vivo .numero-acervo').forEach(number=>{
  gsap.fromTo(number,{yPercent:25},{yPercent:-23,ease:'none',scrollTrigger:{trigger:number.parentElement,start:'top bottom',end:'bottom top',scrub:.45}});
 });
 document.querySelectorAll<HTMLElement>('.identity-board').forEach(book=>{
  const bands=book.querySelectorAll('.abas i');
  gsap.from(bands,{scaleY:0,transformOrigin:'bottom',stagger:.055,duration:1.05,ease:'power4.out',scrollTrigger:{trigger:book,start:'top 93%',once:true}});
  book.querySelectorAll<HTMLElement>('.identity-color-grid,.identity-mosaic,.identity-mark-grid,.identity-material-grid').forEach(group=>{
   const items=Array.from(group.children);
   items.forEach((item,i)=>gsap.from(item,{y:52,rotationX:-14,transformPerspective:1000,opacity:.3,delay:i%2*.085,duration:.83,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:item,start:'top 96%',once:true}}));
  });
 });
 const footer=document.querySelector('.footer-print');
 if(footer){
  gsap.from(footer.querySelector('.footer-cut'),{xPercent:43,rotation:9,scrollTrigger:{trigger:footer,start:'top 100%',end:'top 69%',scrub:.5}});
 }
});

motion.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)',()=>{
 const listeners=new AbortController();
 document.querySelectorAll<HTMLElement>('.estampa,.acervo-vivo .identity-index-item,.identity-cover').forEach(frame=>{
  const target=frame.querySelector<HTMLElement>('.estampa-planos,.indice-dupla,.identity-cover-art')!;
  const pitch=gsap.quickTo(target,'rotationX',{duration:.62,ease:'power3.out'});
  const yaw=gsap.quickTo(target,'rotationY',{duration:.62,ease:'power3.out'});
  frame.addEventListener('pointermove',event=>{
   const r=frame.getBoundingClientRect();
   pitch((.5-(event.clientY-r.top)/r.height)*13);
   yaw(((event.clientX-r.left)/r.width-.5)*20);
  },{signal:listeners.signal});
  frame.addEventListener('pointerleave',()=>{pitch(0);yaw(0)},{signal:listeners.signal});
 });
 return ()=>listeners.abort();
});
