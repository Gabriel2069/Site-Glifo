import gsap from 'gsap';

// A single pass through the cut-out signature. Any intentional input takes
// precedence, including a deep link, restored scroll or keyboard navigation.
export function openPortfolio(stage:HTMLElement) {
 const root=document.documentElement;
 const cover=stage.querySelector<HTMLElement>('.frontispicio');
 if(!cover||!root.classList.contains('abrir-portfolio'))return;
 const cut=cover.querySelector('.recorte')!;
 const sheets=Array.from(cover.querySelectorAll('img'));
 const info=stage.querySelectorAll('h1,.impressao-rodape,.prova-seletor,.impressao-indice,.matriz-examinar');
 const controller=new AbortController();
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const sequence=gsap.timeline({onComplete:finish});
 function finish(){
  controller.abort();
  const skipped=sequence.progress()<1;
  sequence.kill();
  gsap.set(info,{clearProps:"opacity"});
  root.classList.remove('abrir-portfolio');
  cover?.remove();
  if(skipped)stage.dispatchEvent(new Event('glifo:skip'));
 }
 const opts={signal:controller.signal,passive:true};
 for(const event of ['keydown','pointerdown','pagehide','wheel','touchmove'])window.addEventListener(event,finish,opts);
 window.addEventListener('scroll',()=>{if(scrollY>8)finish()},opts);
 media.addEventListener('change',finish,opts);
 const width=stage.clientWidth,height=stage.clientHeight;
 if(scrollY>8||!width||media.matches){finish();return}
 const narrow=width<=760;
 const orbit={angle:-1.25,radius:.02};
 const pieces=sheets.map((sheet,i)=>{
  const angle=i*Math.PI*2/sheets.length;
  const tilt=[-11,9,-17,14,16,-12][i%6];
  gsap.set(sheet,{xPercent:-50,yPercent:-50,force3D:true});
  const move=gsap.quickSetter(sheet,'css');
  const show=()=>{
   if(!controller.signal.aborted)gsap.to(sheet,{opacity:1,duration:.19});
  };
  sheet.decode().then(show,()=>{});
  return ()=>{
   const a=angle+orbit.angle;
   const r=orbit.radius*(i%2?1.045:.97);
   const x=Math.cos(a)*width*(narrow?.50:.378);
   const y=Math.sin(a)*height*(narrow?.38:.401);
   move({x:x*r,y:(y-.12*x)*r,rotation:tilt+orbit.angle*40,
    rotationY:Math.cos(a)*26+orbit.angle*46,rotationX:Math.sin(a)*19,
    scale:Math.min(2.2,.08+.92*r)*(1+.14*Math.sin(a+1))});
  };
 });
 sequence.eventCallback('onUpdate',()=>pieces.forEach(place=>place()));
 sequence.fromTo(info,{opacity:0},{opacity:1,duration:.24,stagger:.027},2.32);
 sequence.fromTo(cut,{scale:1.6},{scale:1,duration:1.1,ease:'power3.out'},0)
  .to(orbit,{angle:-.09,radius:1,duration:1.15,ease:'power3.out'},0)
  .to(orbit,{angle:.19,radius:1.03,duration:.54,ease:'sine.inOut'},1.15)
  .to(orbit,{angle:.72,radius:3.2,duration:.75,ease:'power3.in'},1.69)
  .to(cut,{scale:5,rotation:-9,ease:'power3.in',duration:.88},1.62)
  .to(cut,{opacity:0,duration:.29,ease:'power1.inOut'},2.21);
 return finish;
}
