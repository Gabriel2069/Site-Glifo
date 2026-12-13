import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
interface EditorialOptions {isPaused:()=>boolean;refresh:(callback:()=>void)=>void;}
/** One owner for each new scenic wrapper. Text/marks keep their existing owners. */
export function initEditorial({isPaused,refresh}:EditorialOptions){
 const clearing=document.querySelector('.editorial-passage');
 if(clearing)new IntersectionObserver(([entry])=>document.body.classList.toggle('on-light-scene',entry.isIntersecting),{rootMargin:'-45% 0px -45% 0px'}).observe(clearing);
 const animations:gsap.core.Animation[]=[];
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 if(!reduce.matches){
  const opening=document.querySelector('.impressao-campo');
  if(opening){
   const camera=gsap.timeline({scrollTrigger:{trigger:opening,start:'top top',end:'bottom top',scrub:.45}});
   camera.to('.cena-folha',{scale:1.42,yPercent:17,transformOrigin:'72% 51%',ease:'none'},0)
    .to('.impressao h1',{xPercent:-11,yPercent:-25,ease:'none'},0);
   animations.push(camera);
   animations.push(gsap.from('.gesto-amostra img',{y:18,opacity:0,rotate:-20,stagger:.18,duration:.44,ease:'power2.out',clearProps:'opacity,transform',scrollTrigger:{trigger:'.prova-de-gestos',start:'top 99%',once:true}}));
  }
  const exhibit=document.querySelector('.collection-panels');
  if(exhibit){
   const lift=gsap.timeline({scrollTrigger:{trigger:'.work-collection',start:'top 96%',end:'top 20%',scrub:.42}});
   lift.fromTo(exhibit,{clipPath:'inset(0 37% 0 37%)',rotationX:28,scale:.86,transformPerspective:1300},
    {clipPath:'inset(0 0% 0 0%)',rotationX:0,scale:1,duration:1,ease:'power2.out',clearProps:'transform,clipPath'},0);
   animations.push(lift);
  }
  document.querySelectorAll('.ensaio figure').forEach(frame=>{
   animations.push(gsap.fromTo(frame.querySelector('img'),{scale:1.24,yPercent:-6},{scale:1.04,yPercent:1,ease:'none',scrollTrigger:{trigger:frame,start:'top bottom',end:'bottom top',scrub:.45}}));
  });
  const fan=document.querySelector('.baralho-mesa');
  if(fan){
   const cards=Array.from(fan.querySelectorAll<HTMLElement>('.carta img'));
   const deal=gsap.timeline({scrollTrigger:{trigger:fan,start:'top 95%',once:true}});
   deal.from(fan,{yPercent:26,rotation:-12,scale:.75,duration:1.15,ease:'power3.out',clearProps:'transform'},0);
   cards.forEach(card=>{
    const position=Number(card.parentElement!.style.getPropertyValue('--lugar'));
    deal.fromTo(card,{xPercent:-position*12,yPercent:68,rotationZ:-position*6-18,opacity:0},
     {xPercent:0,yPercent:0,rotationZ:0,opacity:1,duration:1.05,ease:'power4.out',clearProps:'transform,opacity'},Math.abs(position)*.06);
   });
   animations.push(deal);
  }
  const covers=document.querySelectorAll('.indice-papeis img:not(.prova-identidade)');
  if(covers.length)animations.push(gsap.from(covers,{yPercent:35,rotationY:68,opacity:0,stagger:.18,duration:.85,ease:'power3.out',clearProps:'opacity,transform'}));
  // The case's cover is a landscape in its own right; art remains contained.
  const cover=document.querySelector<HTMLElement>('.case-study .case-opening>.case-project-visual');
  if(cover){
   cover.classList.add('scene-aperture');
   animations.push(gsap.fromTo(cover,{clipPath:'inset(0% 6% 0% 6%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:{trigger:cover,start:'top 92%',end:'top 20%',scrub:.7}}));
  }
  // The silver clearing arrives as a surface, its paragraphs stay whole.
  const passage=document.querySelector<HTMLElement>('.editorial-passage .signal-passage');
  if(passage)animations.push(gsap.fromTo(passage,{y:35},{y:0,ease:'none',scrollTrigger:{trigger:passage,start:'top bottom',end:'top 55%',scrub:.7}}));
  document.querySelectorAll<HTMLElement>('.identity-directory-art').forEach(plate=>{
   animations.push(gsap.fromTo(plate,{clipPath:'inset(5% 3% 5% 3%)',opacity:.5},{clipPath:'inset(0% 0% 0% 0%)',opacity:1,duration:1,ease:'power3.out',scrollTrigger:{trigger:plate,start:'top 94%',once:true},clearProps:'clipPath,opacity'}));
  });
 }
 refresh(()=>{if(isPaused()){animations.forEach(animation=>{animation.scrollTrigger?.disable(false);animation.revert();});}});
 ScrollTrigger.refresh();
}
