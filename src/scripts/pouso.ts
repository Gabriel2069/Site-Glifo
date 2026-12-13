// Original side-view drawing. Distances are in engraving units (900 per plate).
const PI=Math.PI;
const ink='#081b2c', brass='#ecc27c',paper='#fff5d7', silver='#cfdfde';
const ease=(t:number)=>{t=Math.max(0,Math.min(t,1));return t*t*(3-2*t)};
const mix=(a:number,b:number,u:number)=>a+(b-a)*u;
const wave=Math.sin;

function engraver(c:CanvasRenderingContext2D){
 const cuts=new Map<string,Path2D>();
 function mark(d:string,fill:string,stroke=ink,w=1.6){
  let shape=cuts.get(d);
  if(!shape){shape=new Path2D(d);if(cuts.size<90)cuts.set(d,shape)}
  if(fill){c.fillStyle=fill;c.fill(shape)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(shape)}
 }
 function line(d:string,color:string,w=1){mark(d,'',color,w)}
 function at(x:number,y:number,angle:number,draw:()=>void){
  c.save();c.translate(x,y);c.rotate(angle);draw();c.restore();
 }
 function plume(length:number,width:number,tone:string){
  c.save();c.scale(length/110,width/18);
  mark('M0 0Q24 -16 54 -9L73 -4L69 -2L79 -3Q98 1 110 -1Q93 11 66 10L59 7L61 10Q19 12 0 0Z',tone,ink,1.1);
  line('M5 0Q40 -3 96 2',brass,.85);
  line('M31 -1L46 -7M44 -1L59 -6M54 0L67 -4M61 1L76 -2M22 2L39 7M35 2L51 8M48 2L62 6M62 3L78 7M73 3L85 6','#233f50',.65);
  c.restore();
 }
 // The hand fans out after the elbow. Shorter coverts run across both bones.
 function wing(t:number,flap:number,open:number,far:boolean){
  const down=(1-flap)*.5;
  const phase=wave(t*7.8-.8);
  const elbowX=far?mix(109,115,down):-mix(140,157,down);
  const ex=mix(-58,elbowX,open),ey=mix(-42,-125+201*down,open);
  const wx=mix(-127,elbowX*(far?1.25:1.29),open),wy=mix(-20,ey-81+124*down-18*phase,open);
  const tips=(x:number,y:number)=>[mix(-209,x,open),mix(63,y,open)];
  function feather(x:number,y:number,tx:number,ty:number,width:number,shade:number){
   const palette=far?['#577683','#79949f','#bac7be']:['#94adb3',silver,paper];
   at(x,y,Math.atan2(ty-y,tx-x),()=>plume(Math.hypot(tx-x,ty-y),width,palette[shade]));
  }
  mark(`M0 0 Q${ex*.3} ${ey} ${ex} ${ey} L${wx} ${wy} L${wx*.88} ${wy+61} L-35 40Z`,'#698590',ink);
  for(let i=10;i>=0;i--){
   const u=i/10;
   const a=-1.62+(far?1:-1)*(.08+u*1.52)+(far?1:-1)*down*1.2;
   const span=162+46*wave(PI*u)-65*u;
   const [x,y]=tips(wx+Math.cos(a)*span,wy+wave(a)*span);
   feather(wx+u*(ex-wx),wy+u*(ey-wy),x-26*(1-open)*(1-u),y-50*(1-open)*(1-u),mix(19,40,open),i%3?1:2);
  }
  for(let i=9;i>=0;i--){
   const u=i/10;
   const x=mix(ex,0,u),y=mix(ey,0,u);
   feather(x,y,mix(-204+100*u,x+(far?1:-1)*(122-70*u),open),mix(39+19*u,y+105+21*down,open),32,i%3?1:0);
  }
  for(let layer=0;layer<3;layer++)for(let i=0;i<14;i++){
   const u=i/14;
   const x=mix(wx,0,u),y=mix(wy,0,u)-wave(u*PI)*32;
   const len=(1-layer*.25);
   feather(x,y,x+mix(-68,far?55:-55,open)*len,y+mix(53,101,open)*len,21,layer===0?0:layer===1?1:2);
  }
  line(`M0 0 Q${ex*.66} ${ey-27} ${wx} ${wy}`,brass,2);
 }
 function head(t:number,nod:number){
  at(86,-92,nod,()=>{
   mark('M-12 84 Q0 32 -45 24L-28 20L-66 -4L-44 -5L-78 -42Q-36 -19 -27 -30L-65 -76Q-28 -60 0 -53Q13 -67 52 -50L87 -38L81 -30L97 -13L72 3Q42 3 44 53L38 78Z',silver);
   for(let i=0;i<6;i++)at(29,6+i*8,2.92-i*.16,()=>plume(74-i*5,22,i%2?paper:silver));
   mark('M-48 -50L-10 -37Q-3 -60 31 -54Q50 -53 87 -38L74 -25L84 -12Q51 -5 36 17L21 7L11 19L9 1L-15 9L-1 -17L-37 -12L-17 -28Z',paper);
   mark('M70 -26 Q124 -20 101 16Q98 -4 75 1L57 -2Z',brass);
   line('M76 -21L85 -16M68 -6Q91 -13 99 -2',ink,2);
   mark('M21 -42L70 -30Q54 -5 33 -27Z',ink);
   at(52,-26,0,()=>{c.scale(1,1-.94*ease(1-Math.abs(t-4.47)*13));mark('M-7 -4Q0 12 8 0Z',brass,'');mark('M1 -3h3v3h-3Z',paper,'')});
   line('M-30 -34L3 -23L-5 -14M-12 -43L18 -32M2 -48L20 -39M33 -47L73 -37M5 -12L24 -21M19 -5L30 -17M28 0L40 -12',ink,1.25);
  });
 }
 function beast(t:number){
  const approach=ease(t/3.32),brake=ease((t-2.03)/1.18),touch=ease((t-3.22)/.21);
  const fold=ease((t-3.48)/1.03),open=1-fold;
  const compress=touch*(1-ease((t-3.43)/.62));
  const flap=mix(wave(t*7.8),.93,brake);
  const height=236*(1-approach)+17*(1-brake)*wave(7.8*t-.8);
  const size=.24+.63*approach;
  const drop=compress*29;
  at(451-316*(1-approach),665-height-(142-drop)*size,0,()=>{
   c.scale(size,size);
   at(49,-24,-.05,()=>wing(t,flap,open,true));
   // Tail with delayed follow-through.
   const x=-239+17*wave(t*3),y=43-95*(1-brake)+29*wave(t*3.5+.3);
   const tail=`M-83 -10C-185 -65 -120 119 -209 82Q-249 66 ${x} ${y}`;
   line(tail,ink,13);line(tail,brass,8);line(tail,paper,2);
   for(let j=-2;j<=2;j++)at(x,y,-1.88+.18*j+.3*wave(t*3),()=>plume(70-Math.abs(j)*12,16,silver));
   function leg(front:boolean,far:boolean){
    const x=front?65:-86;
    const footX=x+(front?19:15)+(far?39:-8)+(front?18:-75)*(1-brake);
    const footY=142+footX*footX*.001-drop-(1-brake)*(front?62:78);
    const jointX=x+(front?-12:-38)+(far?24:0);
    const jointY=footY*.6;
    const d=`M${x} 5 Q${x+22} 45 ${jointX} ${jointY}L${footX} ${footY-10}`;
    line(d,ink,22);line(d,far?'#7f9596':front?brass:silver,17);
    for(let i=1;i<8;i++){
     const xx=mix(jointX,footX,i/9),yy=mix(jointY,footY-10,i/9);
     line(`M${xx-5} ${yy+2}l11 -5`,'#294454',.85);
    }
    at(footX,footY,0,()=>{
     mark('M-8 -17Q-24 1 -7 0L26 0Q34 -10 10 -14Z',far?'#7f9596':brass);
     for(let i=0;i<3;i++)line(`M${i*9} -10q12 -1 12 14l-4 -6`,ink,2);
    });
   }
   leg(false,true);leg(true,true);
   mark('M-135 28Q-155 -63 -49 -49Q28 -38 64 -104L119 -61Q142 35 79 61Q54 84 -32 39Q-100 20 -100 75Z','#9aafb0');
   leg(false,false);leg(true,false);
   mark('M-133 34C-138 -50 -76 -57 -43 -14Q-48 53 -116 77L-112 51L-129 57Z',silver);
   for(let i=0;i<14;i++)line(`M${-128+i*2} ${29+i*2}q-3 -28 ${26+i} ${-49+i}`,'#466273',1);
   for(let i=0;i<7;i++)at(-79+i*15,10+i*3,2.25,()=>plume(28-i,12,'#8aa3ab'));
   for(let j=0;j<4;j++)for(let i=0;i<6;i++)at(107-j*11,-68+i*17,1.28+j*.34+i*.06,()=>plume(42+j*4,22,i%2?silver:paper));
   head(t,.05+.37*compress-.17*(1-brake)+.06*wave(t*3));
   at(51,-24,0,()=>wing(t,flap,open,false));
  });
 }
 return beast;
}

export function initPouso(){
 const plate=document.querySelector<HTMLElement>('.pouso');
 const canvas=plate?.querySelector('canvas');
 const ctx=canvas?.getContext('2d');
 if(!plate||!ctx||!canvas)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const beast=engraver(ctx);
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
  if(t<5.99){
   c.save();
   c.beginPath();c.rect(0,0,900,900);c.arc(450,430,400*gild,0,2*PI);c.clip('evenodd');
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
  if(reduced.matches){draw(duration);return}
  if(visible&&!document.hidden&&!document.querySelector('dialog[open]'))running=requestAnimationFrame(play);
 };
 new IntersectionObserver(([e])=>{
  visible=e.intersectionRatio>=.36;
  if(!e.isIntersecting)elapsed=0;
  sync();
 },{threshold:[0,.36]}).observe(plate);
 new ResizeObserver(()=>draw(reduced.matches?duration:elapsed)).observe(plate);
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',sync);
 document.querySelectorAll('dialog').forEach(dialog=>new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']}));
}
