// Local-only STL inspection. No uploads, network requests, rendering dependencies or file persistence.
export function createMeshTools(){
 function parseSTL(buffer){
  if(!(buffer instanceof ArrayBuffer)||buffer.byteLength<15||buffer.byteLength>32*1024*1024)throw Error('Selecione um STL de até 32 MiB.');
  const dv=new DataView(buffer),points=[],limit=160000;
  const push=(x,y,z)=>{if(![x,y,z].every(Number.isFinite)||Math.max(Math.abs(x),Math.abs(y),Math.abs(z))>1e7)throw Error('Geometria inválida.');points.push(x,y,z);};
  let count=0;
  if(buffer.byteLength>=84&&(count=dv.getUint32(80,true))>0&&84+count*50===buffer.byteLength){if(count>limit)throw Error('Modelo excede o limite de 160 mil faces.');for(let i=0;i<count;i++)for(let j=0;j<3;j++){const p=84+i*50+12+j*12;push(dv.getFloat32(p,true),dv.getFloat32(p+4,true),dv.getFloat32(p+8,true));}}
  else{const txt=new TextDecoder().decode(buffer);if(!/^\s*solid\b/i.test(txt))throw Error('STL não reconhecido.');const re=/\bvertex\s+([-+\d.eE]+)\s+([-+\d.eE]+)\s+([-+\d.eE]+)/gi;let m;while((m=re.exec(txt))!==null){push(Number(m[1]),Number(m[2]),Number(m[3]));if(points.length>limit*9)throw Error('Modelo excede o limite de 160 mil faces.')}count=points.length/9;if(!Number.isInteger(count)||count<1)throw Error('STL sem triângulos válidos.');}
  const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];for(let i=0;i<points.length;i++){const k=i%3;lo[k]=Math.min(lo[k],points[i]);hi[k]=Math.max(hi[k],points[i]);}
  return {points:new Float32Array(points),faces:count,dimensions:hi.map((x,i)=>x-lo[i]),center:hi.map((x,i)=>(x+lo[i])/2)};
 }
 function paint(ctx,mesh,angle){
  const w=ctx.canvas.width,h=ctx.canvas.height;ctx.clearRect(0,0,w,h);ctx.fillStyle='#142d34';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#c4aa7830';ctx.lineWidth=1;for(let i=0;i<w;i+=32){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,h);ctx.stroke()}for(let i=0;i<h;i+=32){ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(w,i);ctx.stroke()}
  const s=Math.min(w,h)*.69/Math.max(1,...mesh.dimensions),a=angle*Math.PI/180,c=Math.cos(a),sn=Math.sin(a),p=mesh.points;const project=i=>{const x=p[i]-mesh.center[0],y=p[i+1]-mesh.center[1],z=p[i+2]-mesh.center[2];return [w/2+(x*c-y*sn)*s,h/2+(x*sn+y*c)*s*.48-z*s*.87]};ctx.strokeStyle='#e5c99b';ctx.lineWidth=.8;ctx.beginPath();const step=Math.max(1,Math.ceil(mesh.faces/9000));for(let f=0;f<mesh.faces;f+=step){const i=f*9,[x,y]=project(i),[u,v]=project(i+3),[r,t]=project(i+6);ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.lineTo(r,t);ctx.closePath()}ctx.stroke();
 }
 return {parseSTL,paint};
}
export const meshTools=createMeshTools();
