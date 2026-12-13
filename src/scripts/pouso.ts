// Each joint uses a plate from Glifo's Bestiário, in a 900-unit field.
const PI=Math.PI;
const brass='#ecc27c',paper='#fff5d7';
const ease=(t:number)=>{t=Math.max(0,Math.min(t,1));return t*t*(3-2*t)};
const mix=(a:number,b:number,u:number)=>a+(b-a)*u;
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
 // Two plates contain a neighbouring tuft beyond the anatomical contour.
 if(name==='pata-em-repouso'||name==='junta-da-asa'){
  const foot=name==='pata-em-repouso';
  const g=foot?c.createLinearGradient(.79*w,.8*h,.86*w,.92*h)
              :c.createLinearGradient(.22*w,.35*h,.035*w,.14*h);
  g.addColorStop(0,'black');g.addColorStop(1,'transparent');
  c.fillStyle=g;c.fillRect(0,0,w,h);
 }
 return sheet;
}

async function engraver(c:CanvasRenderingContext2D){
 const [profile,wing,feathers,claw,foot,flank,mane,tail]=await Promise.all([
  print('perfil-do-vigia',0,.08,.23,.015),
  print('junta-da-asa',.3,.24,.24,.18),
  print('barbas-de-prata',0,.23,.28,.1),
  print('garra-suspensa-800',0,.05,.2,0),
  print('pata-em-repouso',0,.25,.23,.07),
  print('dobra-do-flanco',.08,.1,.08,.16),
  print('manto-da-garganta',.16,.14,.1,.12),
  print('remoinho-da-cauda',.02,.07,.06,.07)
 ]);
 function place(sheet:HTMLCanvasElement,x:number,y:number,width:number,angle:number,anchorX=.5,anchorY=.5,opacity=1,depth=1){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(Math.sign(width),depth);
  const w=Math.abs(width),h=w*sheet.height/sheet.width;
  c.globalAlpha*=opacity;c.drawImage(sheet,-anchorX*w,-anchorY*h,w,h);c.restore();
 }
 function soar(t:number){
  const flight=ease(t/3.35),brake=ease((t-1.93)/1.27),land=ease((t-3.19)/.25);
  const fold=ease((t-3.55)/1.18);
  const crouch=land*(1-ease((t-3.44)/.73));
  const beat=7.3*t-.7,down=(1-wave(beat))*.5*(1-brake);
  const scale=.32+.59*flight;
  const height=310*(1-flight)+14*(1-brake)*wave(beat-.55);
  const dip=crouch*31;
  c.save();c.translate(437+258*(1-flight),665-height-(139-dip)*scale);c.scale(scale,scale);
  // The distant wing banks away. The two tracts of long feathers follow the wrist.
  function spread(far:boolean){
   const lag=(1-wave(beat-.61))*.5*(1-brake);
   c.save();c.translate(-48, -35);
   if(far){c.scale(-.76,.83);c.globalAlpha=.56*(1-fold)}
   c.rotate(mix((far?-.06:.14)+down*1.19,1.12,fold));
   const reach=mix(1,.67,fold);
   c.scale(reach,reach);
   const wrist=down*.2+lag*.58;
   place(feathers,57,-142,-281,-1.22+wrist+.77*fold,.9,.51,1,1.14);
   place(feathers,84,-115,-255,-.87+wrist+.65*fold,.92,.52,.94,1.18);
   place(wing,0,0,256,-.06,.22,.81,1,1.05);
   c.restore();
  }
  function paws(far:boolean){
   const delta=far?35:0;
   const y=139-dip;
   const lift=(1-brake)*77;
   const backX=70+delta+lift*.81;
   const frontX=-153+delta+lift*.21;
   c.save();
   if(far)c.globalAlpha=.45;
   place(foot,backX,y+(backX-14)**2*.001-lift,145,.06+.38*(1-brake),.19,.89,1,1.33-.27*crouch);
   place(claw,frontX,y+7+(frontX-14)**2*.001-lift,162,-.59+.15*crouch+.54*(1-brake),.12,.91);
   c.restore();
  }
  spread(true);
  // The dark ground follows the trunk, never the negative spaces between feathers.
  c.fillStyle='#0c2433';c.beginPath();c.ellipse(10,-2,131,59,.16,0,PI*2);c.fill();
  paws(true);
  const arc=wave(2.6*t+.3);
  c.save();c.translate(116,-6);
  c.rotate(-.2+.11*arc-.16*brake);
  // Fan strokes follow the curve of the tail, ending in the original Remoinho.
  for(let i=-11;i<=11;i++){
   const offset=i*.65;
   const grain=wave(i*11.34);
   c.beginPath();c.moveTo(-11,offset*1.7);
   c.bezierCurveTo(90,10+offset*1.4+grain*5,36,120+offset+grain*2,125,83+offset*.7);
   c.lineWidth=i%3===0?1.65:.86;
   c.strokeStyle=['#364d5e','#77919f','#20374a','#b5c8cc','#879ba6','#dbe2df'][Math.abs(i+10)%6];
   c.stroke();
  }
  place(tail,119,86,-149,-1.06+.31*wave(2.6*t-.35),.96,.63);
  c.restore();
  place(flank,14,-2,245,.22);
  paws(false);
  place(flank,92,26,163,.78-.19*crouch);
  place(mane,-62,-22,190,.12);
  place(mane,-85,-56,132,.53);
  place(profile,-90,-77,204,.51-.24*crouch+.05*wave(3*t),.81,.61);
  spread(false);
  c.restore();
 }
 return soar;
}

export function initPouso(){
 const plate=document.querySelector<HTMLElement>('.pouso');
 const canvas=plate?.querySelector('canvas');
 const ctx=canvas?.getContext('2d');
 if(!plate||!ctx||!canvas)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let beast:Awaited<ReturnType<typeof engraver>>|undefined;
 let pending=false;
 const duration=6.25;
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
  const gild=ease((t-4.95)/1.28);
  const flare=ease((t-3.17)/.4)*(1-ease((t-3.62)/1.2));
  const arc=2*PI*ease(t/3.3);
  ring(450,430,330,330,1,'#e9ca8666');
  ring(450,430,319,319,1.3,'#ead7acaa',-PI/2,arc-PI/2);
  c.save();c.translate(450,430);c.rotate(.26*ease(t/4));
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
  const dust=ease((t-3.14)/1.98);
  for(let i=0;i<75;i++){
   c.fillStyle=i%2?paper:brass;
   c.globalAlpha=wave(PI*dust);
   c.fillRect(450+wave(i*2)*dust*281,663-dust*(i*49%209)+78*dust*dust,2+i%3,2);
  }
  c.globalAlpha=1;
  if(beast&&t<5.99){
   c.save();
   c.beginPath();c.rect(0,0,900,900);c.moveTo(450+400*gild,430);c.arc(450,430,400*gild,0,2*PI);c.clip('evenodd');
   beast(t);c.restore();
  }
  if(gild>0&&gild<1){
   c.globalAlpha=wave(PI*gild);
   ring(450,430,400*gild,400*gild,3,brass);
   ring(450,430,404*gild,404*gild,1,paper);
   c.globalAlpha=1;
  }
  plate.style.setProperty('--selo',String(ease((t-5.32)/.87)));
 };
 const play=(now:number)=>{
  if(last)elapsed=Math.min(duration,elapsed+(now-last)*.001);
  last=now;draw(elapsed);
  running=elapsed<duration?requestAnimationFrame(play):0;
 };
 const sync=()=>{
  cancelAnimationFrame(running);last=0;
  if(reduced.matches||!beast){draw(duration);return}
  if(visible&&!document.hidden&&!document.querySelector('dialog[open]'))running=requestAnimationFrame(play);
 };
 let close=false;
 const prepare=()=>{
  if(!close||pending||beast||reduced.matches)return;
  pending=true;
  engraver(ctx).then(render=>{beast=render;sync()}).catch(()=>{pending=false;draw(duration)});
 };
 new IntersectionObserver(([e])=>{close=e.isIntersecting;prepare()},{rootMargin:'900px 0px'}).observe(plate);
 reduced.addEventListener('change',prepare);
 new IntersectionObserver(([e])=>{
  visible=e.intersectionRatio>=.36;
  if(!e.isIntersecting)elapsed=0;
  sync();
 },{threshold:[0,.36]}).observe(plate);
 new ResizeObserver(()=>draw(reduced.matches||!beast?duration:elapsed)).observe(plate);
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',sync);
 document.querySelectorAll('dialog').forEach(dialog=>new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']}));
}
