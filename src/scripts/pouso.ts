// Three original Bestiário studies, framed in a 900-unit field.
const PI=Math.PI;
const brass='#ecc27c',paper='#fff5d7';
const ease=(t:number)=>{t=Math.max(0,Math.min(t,1));return t*t*(3-2*t)};

const wave=Math.sin;

// Dissolve only cropped edges. The masters, and the ends of beak and claws, stay intact.
async function print(name:string,left:number,top:number,right:number,bottom:number){
 const image=new Image();
 image.src='/brand/oficio/'+name+'.webp';
 await image.decode();
 const sheet=document.createElement('canvas');
 const w=sheet.width=image.naturalWidth,h=sheet.height=image.naturalHeight;
 const c=sheet.getContext('2d')!;
 c.drawImage(image,0,0);
 c.globalCompositeOperation='destination-in';
 for(const [x,y,extentX,extentY] of [[0,0,left*w,0],[0,0,0,top*h],[w,0,-right*w,0],[0,h,0,-bottom*h]]){
  if(!extentX&&!extentY)continue;
  const fade=c.createLinearGradient(x,y,x+extentX,y+extentY);
  fade.addColorStop(0,'transparent');fade.addColorStop(.2,'#0001');fade.addColorStop(.72,'#000d');fade.addColorStop(1,'black');
  c.fillStyle=fade;c.fillRect(0,0,w,h);
 }
 return sheet;
}

async function engraver(c:CanvasRenderingContext2D){
 const [profile,wing,claw]=await Promise.all([
  print('perfil-do-vigia',0,.08,.23,.015),
  print('junta-da-asa',.26,.2,.23,.24),
  print('garra-suspensa-800',0,.08,.26,0)
 ]);
 function place(sheet:HTMLCanvasElement,x:number,y:number,width:number,angle:number,anchorX:number,anchorY:number){
  c.save();c.translate(x,y);c.rotate(angle);
  const w=width,h=w*sheet.height/sheet.width;
  c.drawImage(sheet,-anchorX*w,-anchorY*h,w,h);c.restore();
 }
 return (t:number)=>{
  c.save();
  // A circular aperture holds the three cuts in the same frame.
  c.beginPath();c.arc(450,430,317,0,2*PI);c.clip();
  if(t<.99){
   const push=ease(t/.98);
   c.globalAlpha=ease(t/.18)*(1-ease((t-.72)/.25));
   place(profile,441-62*push,422+25*push,575+210*push,.16-.2*push,.41,.61);
  }
  if(t>.84&&t<2.35){
   const fall=ease((t-.88)/.68),strike=ease((t-1.55)/.11);
   const recoil=strike*(1-ease((t-1.67)/.34));
   c.globalAlpha=ease((t-.87)/.29)*(1-ease((t-1.94)/.39));
   place(claw,568-198*fall,292+401*fall+5*recoil,681-45*fall,-.32+.16*fall+.08*recoil,.035,.93);
  }
  if(t>.52&&t<1.32){
   const u=(t-.52)/.8;
   c.globalAlpha=ease(u/.23)*(1-ease((u-.72)/.28));
   place(wing,1320-1710*u,224+370*u,1030,-.46+.73*u,.5,.5);
  }
  c.restore();
 };
}
export function initPouso(){
 const plate=document.querySelector<HTMLElement>('.pouso');
 const canvas=plate?.querySelector('canvas');
 const ctx=canvas?.getContext('2d');
 if(!plate||!ctx||!canvas)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let shot:Awaited<ReturnType<typeof engraver>>|undefined;
 let pending=false;
 const duration=3.2;
 let running=0,last=0,elapsed=0,visible=false;
 const draw=(t:number)=>{
  const c=ctx;
  const side=Math.min(1440,Math.ceil(plate.offsetWidth*Math.min(2,devicePixelRatio)));
  if(canvas.width!==side)canvas.width=canvas.height=side;
  c.setTransform(side/900,0,0,side/900,0,0);
  c.clearRect(0,0,900,900);
  c.lineCap='round';c.lineJoin='round';
  const ring=(x:number,y:number,r:number,ry:number,w:number,tone:string,start=0,end=2*PI)=>{
   c.beginPath();c.ellipse(x,y,r,ry,0,start,end);c.strokeStyle=tone;c.lineWidth=w;c.stroke();
  };
  const gild=ease((t-1.91)/.95);
  const flare=ease((t-1.47)/.18)*(1-ease((t-1.65)/.83));
  const arc=2*PI*ease(t/1.58);
  ring(450,430,330,330,1,'#e9ca8666');
  ring(450,430,319,319,1.3,'#ead7acaa',-PI/2,arc-PI/2);
  c.save();c.translate(450,430);c.rotate(.26*ease(t/2.97));
  for(let i=0;i<144;i++){
   c.rotate(PI/72);c.fillStyle=i%6?'#e9cd9066':brass;c.fillRect(0,330,i%6?1:2,i%6?6:15);
  }
  c.rotate(-.51);
  ring(0,0,415,147,1,'#bbd6dc60');
  c.restore();
  for(let i=1;i<129;i++){
   const x=450+Math.cos(81*i)*((127*i)%427),y=423+wave(i*21)*((59*i)%380);
   const r=i%19===0?5:i%5===0?2:1;
   c.fillStyle=i%2?brass:paper;c.globalAlpha=.62+.35*wave(i+t*2);
   c.fillRect(x-r,y-1,r*2,2);c.fillRect(x-1,y-r*1.6,2,r*3.2);
  }
  c.globalAlpha=1;
  const light=c.createRadialGradient(450,663,0,450,663,155);
  light.addColorStop(0,'#fffbdc');light.addColorStop(.3,'#ffb76275');light.addColorStop(1,'#ffd48000');
  c.globalAlpha=flare; c.fillStyle=light;c.fillRect(292,500,316,324);c.globalAlpha=1;
  for(let i=0;i<7;i++)ring(450,1095+i*6,430,430,i===0?3:1,i===0?brass:'#d0ab7266',4.12+i*.06,5.3-i*.06);
  const dust=ease((t-1.49)/1.15);
  for(let i=0;i<75;i++){
   c.fillStyle=i%2?paper:brass;
   c.globalAlpha=wave(PI*dust);
   c.fillRect(450+wave(i*2)*dust*281,663-dust*(i*49%209)+78*dust*dust,2+i%3,2);
  }
  c.globalAlpha=1;
  if(shot&&t<2.35)shot(t);
  if(flare>0){
   c.save();c.globalAlpha=flare;
   const glint=c.createLinearGradient(177,0,696,0);
   glint.addColorStop(0,'#eec88800');glint.addColorStop(.5,'#fff6da');glint.addColorStop(1,'#eec88800');
   c.fillStyle=glint;c.fillRect(177,663,519,2);c.restore();
  }
  if(gild>0&&gild<1){
   c.globalAlpha=wave(PI*gild);
   ring(450,430,400*gild,400*gild,3,brass);
   ring(450,430,404*gild,404*gild,1,paper);
   c.globalAlpha=1;
  }
  plate.style.setProperty('--selo',String(ease((t-2.04)/.84)));
 };
 const play=(now:number)=>{
  if(last)elapsed=Math.min(duration,elapsed+(now-last)*.001);
  last=now;draw(elapsed);
  running=elapsed<duration?requestAnimationFrame(play):0;
 };
 const sync=()=>{
  cancelAnimationFrame(running);last=0;
  if(reduced.matches||!shot){draw(duration);return}
  if(visible&&!document.hidden&&!document.querySelector('dialog[open]'))running=requestAnimationFrame(play);
 };
 let close=false;
 const prepare=()=>{
  if(!close||pending||shot||reduced.matches)return;
  pending=true;
  engraver(ctx).then(render=>{shot=render;sync()}).catch(()=>{pending=false;draw(duration)});
 };
 new IntersectionObserver(([e])=>{close=e.isIntersecting;prepare()},{rootMargin:'900px 0px'}).observe(plate);
 reduced.addEventListener('change',prepare);
 new IntersectionObserver(([e])=>{
  visible=e.intersectionRatio>=.36;
  if(!e.isIntersecting)elapsed=0;
  sync();
 },{threshold:[0,.36]}).observe(plate);
 new ResizeObserver(()=>draw(reduced.matches||!shot?duration:elapsed)).observe(plate);
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',sync);
 document.querySelectorAll('dialog').forEach(dialog=>new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']}));
}
