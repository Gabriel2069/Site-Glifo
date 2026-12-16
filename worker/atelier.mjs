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
 return unique(s.spools)&&unique(s.models)&&unique(s.orders)&&s.spools.every(r=>str(r.name)&&r.name.trim()&&str(r.material,40)&&str(r.color,40)&&num(r.weight,10000)&&r.weight>0&&num(r.remaining,10000)&&r.remaining<=r.weight&&num(r.price)&&str(r.source||'',100))&&s.models.every(r=>str(r.name)&&r.name.trim()&&str(r.format,20)&&str(r.url,1000)&&validUrl(r.url)&&str(r.tags)&&str(r.license,120))&&s.orders.every(r=>str(r.name)&&r.name.trim()&&str(r.client)&&str(r.due,10)&&statuses.includes(r.status)&&s.spools.some(x=>x.id===r.spoolId)&&(!r.modelId||s.models.some(x=>x.id===r.modelId))&&num(r.grams,10000)&&num(r.hours,1000)&&num(r.extra)&&num(r.sale)&&num(r.actual,10000)&&num(r.cost)&&typeof r.debited==='boolean'&&str(r.note,500))&&s.machine&&['Não informado','Disponível','Imprimindo','Pausada','Manutenção'].includes(s.machine.status)&&str(s.machine.note,500)&&str(s.machine.at,40)&&s.settings&&num(s.settings.tariff,100)&&num(s.settings.power,3000);
}
export function finish(state,orderId,actual){
 const next=structuredClone(state),o=next.orders.find(x=>x.id===orderId),s=next.spools.find(x=>x.id===o?.spoolId);
 if(!o||!s||o.debited||o.status==='Cancelado'||!num(actual,10000)||actual>s.remaining)throw Error('Confira o pedido e o consumo disponível.');
 o.actual=actual;o.cost=cost({...o,grams:actual},s,next.settings);o.debited=true;o.status='Concluído';s.remaining-=actual;return next;
}
export async function atelierApi(request,storage,json,body){
 const key='atelier:production:v1', method=request.method;
 if(method==='GET')return json(await storage.get(key)||{version:0,state:initial()});
 if(!['PUT','POST'].includes(method))return json({error:'Método não permitido.'},405);
 const data=await body(request,128*1024),header=request.headers.get('if-match'),expected=Number(header);
 if(header===null||!Number.isSafeInteger(expected)||expected<0)return json({error:'Recarregue a versão antes de salvar.'},428);
 if(method==='PUT'&&!validate(data.state))return json({error:'Registros inválidos ou limite de armazenamento excedido.'},400);
 return storage.transaction(async tx=>{const old=await tx.get(key)||{version:0,state:initial()};if(old.version!==expected)return json({error:'Outra sessão alterou o Atelier. Recarregue antes de editar.'},409);let next=data.state;if(method==='POST'){try{next=finish(old.state,data.orderId,data.actual)}catch(e){return json({error:e.message},400)}}if(!validate(next))return json({error:'Registros inválidos.'},400);const record={version:old.version+1,state:next};await tx.put(key,record);return json(record)});
}
