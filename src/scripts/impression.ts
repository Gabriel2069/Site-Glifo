import gsap from 'gsap';
import {openPortfolio} from './frontispicio';

export function initImpression() {
 const field=document.querySelector<HTMLElement>('.impressao-campo');
 if(!field)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const precise=matchMedia('(hover: hover) and (pointer: fine)');
 const views=field.querySelectorAll<HTMLButtonElement>('[data-vista]');
 const sheets=Array.from(field.querySelectorAll<HTMLElement>('[data-folha]'));
 const images=sheets.map(sheet=>sheet.querySelector('img')!);
 const stage=field;
 const intro=openPortfolio(stage);
 const foil=stage.querySelector('.vinco')!;
 const gleam=stage.querySelector('.reflexo')!;
 const title=stage.querySelector('h1')!;
 const frames=Array.from(views);
 const lines=['O sentido de um traço.','A força de um sinal.','A forma de uma ideia.','A marca de um gesto.'];
 function lettering(i:number){
  const words=title.querySelectorAll('.reveal-word');
  if(!words.length)return;
  const names=lines[i].split(' ');
  words.forEach((word,j)=>{word.textContent=names[j]});
  title.setAttribute('aria-label',lines[i]);
 }
 const axis=field.querySelector<HTMLElement>('.eixo')!;
 const pivot=field.querySelector<HTMLElement>('.instrumento')!;
 const rings=axis.querySelectorAll('.aro img');
 async function ready(sheet:HTMLElement){
  try {
   await Promise.all(Array.from(sheet.querySelectorAll('img'),image=>image.decode()));
   return true;
  }catch{
   return false;
  }
 }
 let visible=false;
 let firstReady=false;
 let scene:gsap.core.Timeline;
 let transition:gsap.core.Timeline|undefined;
 let pending=0;
 let waitingForImage=false;
 let index=0;

 function syncSequence(){
  const quiet=reduced.matches||document.documentElement.classList.contains('motion-paused');
  const examining=Boolean(stage.querySelector('.matriz-examinar:focus-visible')||document.querySelector('dialog[open]'));
  if(quiet){
   transition?.progress(1);
   if(index===0 && scene.duration()>0)scene.time(3.95,true);
   gsap.set(gleam,{opacity:0});
   gsap.set(pivot,{rotationX:0,rotationY:0,overwrite:true});
  }
  const running=(firstReady||index!==0)&&visible&&!document.hidden&&!quiet&&!examining&&!waitingForImage;
  scene.paused(!running);
  if(transition&&!quiet)transition.paused(!visible||document.hidden||examining);
 }
 function compose(next:number,animate:boolean){
  const from=sheets[index], to=sheets[next];
  scene?.kill();
  transition?.progress(1).kill();
  stage.classList.remove('com-lupa');
  index=next;
  stage.dataset.prova=to.dataset.folha;
  frames.forEach((button,i)=>button.setAttribute('aria-pressed',String(index===i)));
  const meter=frames[next].querySelector('.tempo-cena');
  const camera=images[next];
  const lead=!animate&&intro?1.97:0;
  const duration=next===0?lead+5.65:4.75;
  scene=gsap.timeline({paused:true,defaults:{duration,ease:'none'},onComplete:()=>select((index+1)%frames.length,true)});
  scene.fromTo(meter,{scaleX:0},{scaleX:1});
  if(!reduced.matches && next===0){
   scene.fromTo(axis,{scale:3.15,rotation:-38},{scale:1,rotation:0,duration:1.95,ease:'expo.out'},lead)
    .fromTo(camera,{rotationY:82,rotationX:-27,scale:.45},{rotationY:0,rotationX:0,scale:1,duration:1.62,ease:'power3.out'},lead)
    .fromTo(rings[0],{rotation:-112},{rotation:32,duration:2.25,ease:'power3.out'},lead)
    .to(rings[0],{rotation:75,duration:3.4},lead+2.25)
    .fromTo(rings[1],{rotation:115},{rotation:-112,duration:5.65},lead)
    .fromTo(to.querySelector('.tecido'),{scale:1.3},{scale:1,duration},0)
    .fromTo(gleam,{opacity:.84,backgroundPosition:'100% 50%'},{backgroundPosition:'0% 50%',duration:1.22,ease:'sine.inOut'},lead+1.31)
    .set(gleam,{opacity:0},lead+2.54)
    .to(axis,{scale:1.09,rotation:5,duration:2.75,ease:'sine.inOut'},lead+1.85)
    .to(axis,{scale:2.4,rotation:26,duration:1.05,ease:'power3.in'},lead+4.6);
  }else if(!reduced.matches){
   const wide=to.dataset.folha==='mesa';
   const detail=to.dataset.folha==='matriz';
   scene.fromTo(camera,{scale:wide?1.45:1.26,xPercent:wide?-10:7,rotation:detail?-4:3},
    {scale:1.02,xPercent:0,rotation:0,duration:1.6,ease:'power3.out'},0)
    .to(camera,{scale:wide?1.12:1.17,xPercent:wide?2:-2,duration:duration-1.6,ease:'sine.inOut'},1.6);
  }
  if(reduced.matches)lettering(next);
  if(animate&&!reduced.matches){
   from.dataset.outgoing='';
   const slash=next%2===1;
   const start=slash?'polygon(115% 0%,115% 0%,100% 100%,100% 100%)':'polygon(0% 0%,0% 0%,-15% 100%,-15% 100%)';
   const end='polygon(0% 0%,115% 0%,100% 100%,-15% 100%)';
   transition=gsap.timeline({defaults:{ease:'power3.inOut',duration:.88},
    onComplete:()=>{
     delete from.dataset.outgoing;
     gsap.set([to,foil],{clearProps:'clipPath,visibility'});
     gsap.set(title,{clearProps:'clipPath'});
    }})
    .fromTo(foil,{visibility:'visible',clipPath:start},{clipPath:end},0)
    .fromTo(to,{clipPath:start},{clipPath:end},.026)
    .fromTo(title,{clipPath:'inset(-20% -15% -20% -15%)'},{clipPath:'inset(-20% -15% 105% -15%)',duration:.35,ease:'power2.in'},0)
    .call(()=>lettering(next),[],.38)
    .fromTo(title,{clipPath:'inset(108% -15% -20% -15%)'},{clipPath:'inset(-20% -15% -20% -15%)',duration:.58,ease:'power3.out',immediateRender:false},.4);
  }
  syncSequence();
 }
 async function select(next:number,advance=false){
  const request=++pending;
  if(next===index){waitingForImage=false;scene.restart();syncSequence();return}
  waitingForImage=true;
  syncSequence();
  while(!await ready(sheets[next])){
   if(request!==pending)return;
   next=(next+1)%frames.length;
   if(advance && next!==index)continue;
   waitingForImage=false;
   scene.restart();
   syncSequence();
   return;
  }
  if(request!==pending)return;
  waitingForImage=false;
  compose(next,true);
 }
 frames.forEach((button,i)=>button.addEventListener('click',()=>{
  void select(i);
 }));
 compose(0,false);
 stage.addEventListener('glifo:skip',()=>{
  if(!index&&scene.time()<2.35&&!reduced.matches)scene.time(2.35,true);
 },{once:true});
 // Give the first print its full time on screen even on a cold connection.
 ready(sheets[0]).then(loaded=>{
  firstReady=true;
  if(!loaded && !pending)void select(1,true);
  syncSequence();
 });
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;syncSequence()},{threshold:.15}).observe(stage);
 new MutationObserver(syncSequence).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 document.querySelectorAll('dialog').forEach(dialog=>new MutationObserver(syncSequence).observe(dialog,{attributes:true,attributeFilter:['open']}));
 document.addEventListener('visibilitychange',syncSequence);
 stage.addEventListener('focusin',syncSequence);
 stage.addEventListener('focusout',()=>queueMicrotask(syncSequence));
 reduced.addEventListener('change',syncSequence);
 const tilt=gsap.quickTo(pivot,'rotationY',{duration:.65,ease:'power2.out'});
 const lift=gsap.quickTo(pivot,'rotationX',{duration:.65,ease:'power2.out'});
 field.addEventListener('pointermove',event=>{
  if(index!==0||reduced.matches||!precise.matches||event.pointerType!=='mouse')return;
  const rect=stage.getBoundingClientRect();
  tilt(23*((event.clientX-rect.left)/rect.width-.62));
  lift(18*(.5-(event.clientY-rect.top)/rect.height));
 });
 field.addEventListener('pointerleave',()=>{tilt(0);lift(0)});
 const glass=field.querySelector<HTMLCanvasElement>('.lupa-de-mesa');
 const photo=field.querySelector<HTMLImageElement>('.matriz-cena img');
 if(glass&&photo){
  const ctx=glass.getContext('2d');
  let point:PointerEvent|undefined,frame=0;
  function clear(){field!.classList.remove('com-lupa');cancelAnimationFrame(frame);frame=0}
  function draw(){
   frame=0;
   if(!point||!ctx||!glass||!photo||!photo.naturalWidth)return;
   const r=photo.getBoundingClientRect(),x=point.clientX-r.left,y=point.clientY-r.top;
   const scale=Math.max(r.width/photo.naturalWidth,r.height/photo.naturalHeight);
   const srcX=(x+(photo.naturalWidth*scale-r.width)*.5)/scale;
   const srcY=(y+(photo.naturalHeight*scale-r.height)*.55)/scale;
   const sample=glass.offsetWidth/scale/1.85;
   ctx.drawImage(photo,srcX-sample/2,srcY-sample/2,sample,sample,0,0,glass.width,glass.height);
   const bounds=field!.getBoundingClientRect();
   glass.style.left=(point.clientX-bounds.left)+'px';glass.style.top=(point.clientY-bounds.top)+'px';
   field!.classList.add('com-lupa');
  }
  field.addEventListener('pointermove',e=>{
   const r=field.getBoundingClientRect();
   if(reduced.matches||!precise.matches||field.dataset.prova!=='matriz'||e.pointerType!=='mouse'||
    e.clientX-r.left<r.width*.55||e.clientX-r.left>r.width*.96||e.clientY-r.top<r.height*.13||e.clientY-r.top>r.height*.79||
    (e.target as Element).closest('button,dialog,a')){clear();return}
   point=e;if(!frame)frame=requestAnimationFrame(draw);
  });
  field.addEventListener('pointerleave',clear);
  field.addEventListener('focusin',clear);
  reduced.addEventListener('change',clear);
 }
 const contact=document.getElementById('contato');
 const film=contact?.querySelector<HTMLVideoElement>('.lenco-filme');
 if(contact&&film){
  let onStage=false;
  function syncFilm(){
   if(!film)return;
   if(!onStage||document.hidden||reduced.matches||document.querySelector('dialog[open]')){
    film.pause();film.classList.remove('is-playing');return;
   }
   if(!film.ended)film.play().catch(()=>film.classList.remove('is-playing'));
  }
  film.addEventListener('playing',()=>film.classList.add('is-playing'));
  film.addEventListener('ended',()=>film.classList.remove('is-playing'));
  new IntersectionObserver(([entry])=>{onStage=entry.isIntersecting;syncFilm()},{threshold:.25}).observe(contact);
  document.addEventListener('visibilitychange',syncFilm);
  reduced.addEventListener('change',syncFilm);
  document.querySelectorAll('dialog').forEach(dialog=>new MutationObserver(syncFilm).observe(dialog,{attributes:true,attributeFilter:['open']}));
 }
 document.querySelectorAll<HTMLAnchorElement>('[data-gesto-etapa]').forEach(link=>link.addEventListener('click',()=>{
  document.getElementById('step-tab-'+link.dataset.gestoEtapa)?.click();
 }));
}
