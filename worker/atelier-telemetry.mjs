// Read-only telemetry. The bridge has no access to workspace, credentials, or printer commands.
const KEY='atelier:bridge:v1', SNAP='atelier:telemetry:v1';
const enc=new TextEncoder();
const hash=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(s))),x=>x.toString(16).padStart(2,'0')).join('');
const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
const finite=(n,min,max)=>typeof n==='number'&&Number.isFinite(n)&&n>=min&&n<=max;
export function sanitizeSnapshot(s,now=Date.now()){
 if(!s||!['idle','printing','paused','finished','failed','unknown'].includes(s.status))throw Error('Estado inválido.');
 const nullable=(v,min,max)=>v==null?null:finite(v,min,max)?v:(()=>{throw Error('Medida inválida.')})();
 if(!Array.isArray(s.ams)||s.ams.length>4)throw Error('AMS inválido.');
 const ams=s.ams.map(t=>{if(!t||!Number.isInteger(t.slot)||t.slot<1||t.slot>4)throw Error('Posição AMS inválida.');return {slot:t.slot,material:typeof t.material==='string'?t.material.slice(0,32):'',color:typeof t.color==='string'&&/^#[0-9a-f]{6}$/i.test(t.color)?t.color:null,remaining:nullable(t.remaining,0,100)}});
 if(new Set(ams.map(t=>t.slot)).size!==ams.length)throw Error('Posição AMS duplicada.');
 return {status:s.status,progress:nullable(s.progress,0,100),remainingMinutes:nullable(s.remainingMinutes,0,100000),nozzle:nullable(s.nozzle,0,350),bed:nullable(s.bed,0,150),ams,receivedAt:new Date(now).toISOString()};
}
export async function bridgeAdmin(request,storage,json){
 if(request.method==='GET'){const [k,s]=await Promise.all([storage.get(KEY),storage.get(SNAP)]);return json({paired:!!k,snapshot:s||null,stale:!s||Date.now()-Date.parse(s.receivedAt)>180000});}
 if(request.method==='POST'){const secret=token(),digest=await hash(secret);await storage.transaction(async tx=>{await tx.put(KEY,{digest});await tx.delete(SNAP)});return json({token:secret});}
 if(request.method==='DELETE'){await storage.transaction(async tx=>{await tx.delete(KEY);await tx.delete(SNAP)});return json({ok:true});}
 return json({error:'Método não permitido.'},405);
}
export async function receiveTelemetry(request,storage,json,body){
 if(request.method!=='POST')return json({error:'Método não permitido.'},405);
 const secret=request.headers.get('Authorization')?.match(/^Bearer ([0-9a-f]{64})$/)?.[1];if(!secret)return json({error:'Ponte não autorizada.'},401);
 const digest=await hash(secret),paired=await storage.get(KEY);if(!paired||paired.digest!==digest)return json({error:'Ponte não autorizada.'},401);
 let snap;try{snap=sanitizeSnapshot(await body(request,8192));}catch{return json({error:'Telemetria inválida.'},400)}
 return storage.transaction(async tx=>{const current=await tx.get(KEY);if(!current||current.digest!==digest)return json({error:'Ponte não autorizada.'},401);const previous=await tx.get(SNAP);if(previous&&Date.now()-Date.parse(previous.receivedAt)<25000)return json({error:'Intervalo mínimo de 25 segundos.'},429,{'Retry-After':'25'});await tx.put(SNAP,snap);return json({ok:true})});
}
