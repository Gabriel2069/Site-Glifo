import {priceBatch} from './pricing.mjs';
// Domain shared by the private worker and browser. No storage or DOM dependencies.
export function createDomain(){
 const num=(n,max=1000000)=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=max;
 const materials=o=>Array.isArray(o.materials)?o.materials:[{spoolId:o.spoolId,grams:o.grams}];
 const reserved=(state,spoolId,except)=>state.orders.filter(o=>o.id!==except&&!o.debited&&['Fila','Imprimindo','Acabamento'].includes(o.status)).reduce((total,o)=>total+materials(o).filter(m=>m.spoolId===spoolId).reduce((a,m)=>a+m.grams,0),0);
 const breakdown=(o,state,lines=materials(o))=>{if(o.pricing)return priceBatch(o,lines);const material=lines.reduce((a,m)=>{const s=state.spools.find(x=>x.id===m.spoolId);if(!s||!s.weight)throw Error('Bobina não encontrada.');return a+m.grams*s.price/s.weight},0);const energy=o.hours*state.settings.power/1000*state.settings.tariff;return {material,energy,extra:o.extra,total:material+energy+o.extra}};
 const shortage=(state,o)=>materials(o).filter(m=>{const s=state.spools.find(x=>x.id===m.spoolId);return !s||m.grams>s.remaining-reserved(state,m.spoolId,o.id)});
 const sum=lines=>lines.reduce((a,m)=>a+m.grams,0);
 const validLines=(lines,spools)=>Array.isArray(lines)&&lines.length>=1&&lines.length<=4&&new Set(lines.map(m=>m?.spoolId)).size===lines.length&&lines.every(m=>m&&spools.some(s=>s.id===m.spoolId)&&num(m.grams,10000))&&sum(lines)<=40000;
 // Adapted from Donkie/Spoolman client_v2/src/lib/utils/spoolCode.ts (MIT).
 const SCHEME_RE=/^web\+spoolman:(?<kind>[sf])-(?<id>[0-9]+)$/i;
 const URL_RE=/^https?:\/\/[^/]+(?:\/[^/]+)*\/(?<kind>spool|filament)\/show\/(?<id>[0-9]+)\/?$/i;
 function parseSpoolCode(raw){const text=raw.trim();const match=SCHEME_RE.exec(text)??URL_RE.exec(text);if(!match?.groups)return null;const id=Number(match.groups.id);if(!Number.isSafeInteger(id))return null;return {kind:match.groups.kind.toLowerCase().startsWith('f')?'filament':'spool',id};}
 function importSpools(rows,existing,uid){if(!Array.isArray(rows))throw Error('Use uma lista JSON do endpoint /api/v1/spool.');const known=new Set(existing.map(s=>s.source)),added=[],skipped=[];for(const x of rows){if(!x||!Number.isSafeInteger(x.id)||!x.filament||x.archived||known.has('spoolman:'+x.id)){skipped.push(x?.id??'?');continue}const f=x.filament,w=x.initial_weight??f.weight,r=x.remaining_weight??(num(w)&&num(x.used_weight)?Math.max(0,w-x.used_weight):null),p=x.price??f.price;if(!num(w,10000)||w===0||!num(r,10000)||r>w||!num(p)){skipped.push(x.id);continue}const source='spoolman:'+x.id;known.add(source);added.push({id:uid(),source,name:String([f.vendor?.name,f.name].filter(Boolean).join(' · ')||'Bobina '+x.id).slice(0,240),material:String(f.material||'Outro').slice(0,40),color:String(f.multi_color_hexes||f.color_hex||'Não informado').slice(0,40),weight:w,remaining:r,price:p,location:String(x.location||'').slice(0,64),lot:String(x.lot_nr||'').slice(0,64)})}return {added,skipped}}
 return {num,materials,reserved,breakdown,shortage,sum,validLines,parseSpoolCode,importSpools};
}
export const domain=createDomain();
