import {validPricing, cents} from './pricing.mjs';
import {domain} from './atelier-domain.mjs';
export const initial=()=>({spools:[],models:[],orders:[],machine:{status:'Não informado',note:'',at:''},settings:{tariff:0,power:0}});
const num=(n,max=1000000)=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=max;
const str=(s,max=240)=>typeof s==='string'&&s.length<=max;
const id=s=>str(s,100)&&s.length>0;
const validUrl=s=>{if(s==='')return true;try{return new URL(s).protocol==='https:'}catch{return false}};
export const statuses=['Orçamento','Fila','Imprimindo','Acabamento','Concluído','Cancelado'];
export const cost=(o,s,settings)=>o.grams*s.price/s.weight+o.hours*settings.power/1000*settings.tariff+o.extra;
export function validate(s){
 if(!s||!Array.isArray(s.spools)||!Array.isArray(s.models)||!Array.isArray(s.orders)||s.spools.length>120||s.models.length>150||s.orders.length>200||JSON.stringify(s).length>100000)return false;
 const unique=rows=>rows.every(r=>r&&id(r.id))&&new Set(rows.map(r=>r.id)).size===rows.length;
 if(s.receipts!==undefined&&(!Array.isArray(s.receipts)||!unique(s.receipts)||!s.receipts.every(r=>
   num(r.paid)&&cents(r.paid)===r.paid&&s.orders.some(o=>o?.id===r.id&&o.debited&&r.paid<=o.sale))))return false;
 return unique(s.spools)&&unique(s.models)&&unique(s.orders)&&s.spools.every(r=>str(r.name)&&r.name.trim()&&str(r.material,40)&&str(r.color,40)&&num(r.weight,10000)&&r.weight>0&&num(r.remaining,10000)&&r.remaining<=r.weight&&num(r.price)&&str(r.source||'',100)&&str(r.location||'',64)&&str(r.lot||'',64))&&s.models.every(r=>str(r.name)&&r.name.trim()&&str(r.format,20)&&str(r.url,1000)&&validUrl(r.url)&&str(r.tags)&&str(r.license,120)&&(!r.geometry||(r.geometry&&num(r.geometry.faces,160000)&&Number.isInteger(r.geometry.faces)&&r.geometry.faces>0&&Array.isArray(r.geometry.dimensions)&&r.geometry.dimensions.length===3&&r.geometry.dimensions.every(n=>num(n,20000000))&&str(r.geometry.filename,240))))&&s.orders.every(r=>str(r.name)&&r.name.trim()&&str(r.client)&&str(r.due,10)&&statuses.includes(r.status)&&s.spools.some(x=>x.id===r.spoolId)&&(!r.modelId||s.models.some(x=>x.id===r.modelId))&&num(r.grams,40000)&&domain.validLines(domain.materials(r),s.spools)&&(!r.materials||Math.abs(domain.sum(r.materials)-r.grams)<1e-8)&&(!r.projectId||id(r.projectId))&&(r.pricing===undefined||(Array.isArray(r.materials)&&validPricing(r.pricing,r.materials.length)&&(!r.actualMaterials||r.actualMaterials.length===r.materials.length&&r.actualMaterials.every(a=>r.materials.some(m=>m.spoolId===a?.spoolId)))))&&num(r.hours,1000)&&num(r.extra)&&num(r.sale)&&num(r.actual,40000)&&(!r.actualMaterials||domain.validLines(r.actualMaterials,s.spools))&&num(r.cost)&&typeof r.debited==='boolean'&&str(r.note,500))&&s.machine&&['Não informado','Disponível','Imprimindo','Pausada','Manutenção'].includes(s.machine.status)&&str(s.machine.note,500)&&str(s.machine.at,40)&&s.settings&&num(s.settings.tariff,100)&&num(s.settings.power,3000);
}
export function finish(state,orderId,actual){
 const next=structuredClone(state),o=next.orders.find(x=>x.id===orderId);
 if(!o||o.debited||o.status==='Cancelado')throw Error('Pedido inválido ou já encerrado.');
 const planned=domain.materials(o),lines=Array.isArray(actual)?actual:(planned.length===1?[{spoolId:planned[0].spoolId,grams:actual}]:[]);
 if(!domain.validLines(lines,next.spools)||lines.length!==planned.length||planned.some(m=>!lines.some(a=>a.spoolId===m.spoolId)))throw Error('Informe o consumo real de cada bobina prevista.');
 for(const l of lines){const s=next.spools.find(x=>x.id===l.spoolId);if(l.grams>s.remaining-domain.reserved(next,l.spoolId,o.id))throw Error('Saldo insuficiente para '+s.name+' após as reservas dos demais pedidos.')}
 o.actual=domain.sum(lines);o.actualMaterials=lines;o.debited=true;o.cost=domain.breakdown(o,next,lines).total;o.status='Concluído';for(const l of lines)next.spools.find(x=>x.id===l.spoolId).remaining-=l.grams;return next;
}
export function validateTransition(old,next){
 // Closed orders are immutable through bulk edits. Completion has its own transaction.
 for(const o of old.orders.filter(x=>x.debited)){const n=next.orders.find(x=>x.id===o.id);if(!n||JSON.stringify(n)!==JSON.stringify(o))return false;}
 for(const o of next.orders){const before=old.orders.find(x=>x.id===o.id);if((o.debited||o.status==='Concluído')&&!before?.debited)return false;if(['Fila','Imprimindo','Acabamento'].includes(o.status)&&domain.shortage(next,o).length)return false;}
 return true;
}
export async function atelierApi(request,storage,json,body){
 const key='atelier:production:v1', method=request.method;
 if(method==='GET'){const record=await storage.get(key)||{version:0,state:initial()};const workspace=await storage.get('workspace');return json({...record,projects:(workspace?.state?.projects||[]).map(({id,name,client})=>({id,name,client:client||''}))});}
 if(!['PUT','POST'].includes(method))return json({error:'Método não permitido.'},405);
 const data=await body(request,128*1024),header=request.headers.get('if-match'),expected=Number(header);
 if(header===null||!Number.isSafeInteger(expected)||expected<0)return json({error:'Recarregue a versão antes de salvar.'},428);
 if(method==='PUT'&&!validate(data.state))return json({error:'Registros inválidos ou limite de armazenamento excedido.'},400);
 return storage.transaction(async tx=>{const old=await tx.get(key)||{version:0,state:initial()};if(old.version!==expected)return json({error:'Outra sessão alterou o Atelier. Recarregue antes de editar.'},409);let next=data.state;if(method==='PUT'&&!validateTransition(old.state,next))return json({error:'Há reserva insuficiente ou tentativa de alterar pedido concluído.'},409);if(method==='POST'){try{next=finish(old.state,data.orderId,data.actual)}catch(e){return json({error:e.message},400)}}if(!validate(next))return json({error:'Registros inválidos.'},400);const record={version:old.version+1,state:next};await tx.put(key,record);return json(record)});
}
