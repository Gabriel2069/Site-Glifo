import test from 'node:test';import assert from 'node:assert/strict';import {initial,validate,cost,finish} from '../worker/atelier.mjs';
const fixture=()=>({...initial(),settings:{tariff:1,power:100},spools:[{id:'s',name:'PLA',material:'PLA',color:'white',weight:1000,remaining:300,price:100,source:''}],orders:[{id:'o',name:'Objeto',client:'',due:'',status:'Fila',spoolId:'s',modelId:'',grams:100,hours:2,extra:5,sale:30,actual:0,cost:0,debited:false,note:''}]});
test('valid empty and populated records',()=>{assert.ok(validate(initial()));assert.ok(validate(fixture()))});
test('cost and inventory debit',()=>{const s=fixture();assert.equal(cost(s.orders[0],s.spools[0],s.settings),15.2);const n=finish(s,'o',120);assert.equal(n.spools[0].remaining,180);assert.equal(n.orders[0].cost,17.2);assert.equal(n.orders[0].status,'Concluído');assert.equal(s.spools[0].remaining,300);assert.throws(()=>finish(n,'o',120));assert.throws(()=>finish(s,'o',301));assert.ok(validate(n))});
test('reject invalid references, stock and unsafe links',()=>{let s=fixture();s.orders[0].spoolId='missing';assert.equal(validate(s),false);s=fixture();s.spools[0].remaining=1001;assert.equal(validate(s),false);s=fixture();s.models.push({id:'m',name:'x',format:'STL',url:'javascript:alert(1)',tags:'',license:''});assert.equal(validate(s),false)});

import {domain} from '../worker/atelier-domain.mjs';
import {validateTransition} from '../worker/atelier.mjs';
test('multi-material quote, reserves and atomic debit',()=>{const s=fixture();s.spools.push({...s.spools[0],id:'t',price:200});const o=s.orders[0];o.materials=[{spoolId:'s',grams:100},{spoolId:'t',grams:50}];o.grams=150;assert.ok(validate(s));assert.equal(domain.breakdown(o,s).total,25.2);assert.equal(domain.reserved(s,'t'),50);const n=finish(s,'o',[{spoolId:'s',grams:120},{spoolId:'t',grams:60}]);assert.equal(n.spools[0].remaining,180);assert.equal(n.spools[1].remaining,240);assert.equal(n.orders[0].cost,29.2);assert.ok(validate(n));assert.equal(validateTransition(s,n),false);assert.throws(()=>finish(s,'o',[{spoolId:'s',grams:120},{spoolId:'t',grams:301}]));});
test('Spoolman adapter and label',()=>{assert.deepEqual(domain.parseSpoolCode('WEB+SPOOLMAN:S-12'),{kind:'spool',id:12});assert.equal(domain.parseSpoolCode('random'),null);const row={id:12,filament:{name:'PLA',weight:1000,price:90},used_weight:150};const r=domain.importSpools([row,row,{...row,id:13,archived:true},{...row,id:14,filament:{weight:1000}}],[],()=> 'uuid');assert.equal(r.added.length,1);assert.equal(r.added[0].remaining,850);assert.equal(r.skipped.length,3)});

import {meshTools} from '../worker/atelier-mesh.mjs';
test('local binary STL geometry and corrupt input',()=>{const b=new ArrayBuffer(134),v=new DataView(b);v.setUint32(80,1,true);[0,0,0,10,0,0,0,20,3].forEach((n,i)=>v.setFloat32(96+i*4,n,true));const m=meshTools.parseSTL(b);assert.equal(m.faces,1);assert.deepEqual(m.dimensions,[10,20,3]);assert.throws(()=>meshTools.parseSTL(new ArrayBuffer(84)));});
test('local ASCII STL geometry',()=>{const b=new TextEncoder().encode('solid t\nfacet normal 0 0 1\nouter loop\nvertex 0 0 0\nvertex 10 0 0\nvertex 0 20 3\nendloop\nendfacet\nendsolid t').buffer;assert.deepEqual(meshTools.parseSTL(b).dimensions,[10,20,3]);});

import {matrixTools} from '../worker/atelier-matrix.mjs';
import {sanitizeSnapshot} from '../worker/atelier-telemetry.mjs';
test('parametric matrix rejects invalid dimensions and exposes SVG',()=>{const p={kind:'tag',w:60,h:30,radius:4,hole:4,margin:4};assert.ok(matrixTools.svg(p).includes('<circle'));assert.throws(()=>matrixTools.geometry({...p,radius:50}));assert.equal(matrixTools.geometry({...p,kind:'disc'}).h,60)});
test('telemetry snapshot filters unknown fields and rejects duplicates',()=>{const s={status:'printing',progress:40,remainingMinutes:60,nozzle:210,bed:60,ams:[{slot:1,material:'PLA',color:'#ffffff',remaining:90}],password:'never store'};const n=sanitizeSnapshot(s,0);assert.equal(n.progress,40);assert.equal(n.password,undefined);assert.throws(()=>sanitizeSnapshot({...s,ams:[s.ams[0],s.ams[0]]}));assert.throws(()=>sanitizeSnapshot({...s,progress:110}));});

import {priceBatch,receivable} from '../worker/pricing.mjs';
function priced(){
 const state=fixture(),order=state.orders[0];
 order.materials=[{spoolId:'s',grams:100}];
 order.pricing={quantity:4,power:200,tariff:1,machine:2000,life:4000,risk:10,minutes:30,hourly:20,supplies:2,paint:10,markup:100,channel:'card',commission:10,fee:2,rates:[.1]};
 delete order.sale;
 order.sale=priceBatch(order).suggested;
 return state;
}
test('Batch pricing keeps painting at cost, recovers fees, separates margin and markup',()=>{
 const state=priced(),o=state.orders[0],p=priceBatch(o);
 assert.equal(p.suggested,78.98);
 assert.equal(p.total,49.44);assert.equal(p.gain,29.54);
 assert.equal(p.unit,78.98/4);assert.ok(p.margin>37&&p.margin<38);
 assert.ok(validate(state));state.settings.power=800;state.spools[0].price=500;
 assert.equal(domain.breakdown(o,state).total,p.total);
 const next=finish(state,'o',120);assert.equal(next.orders[0].cost,50.30);
 assert.equal(receivable(next,o).balance,null);
 next.receipts=[{id:'o',paid:12}];assert.ok(validate(next));assert.equal(receivable(next,o).balance,66.98);
 next.receipts[0].paid=99;assert.equal(validate(next),false);
});
test('Invalid pricing and receipts cannot be saved',()=>{
 for(const invalid of [{channel:'direct'},{rates:[]},{rates:[-1]},{quantity:0},{commission:100},{risk:-1},{life:0},{power:NaN}]){
  const s=priced();Object.assign(s.orders[0].pricing,invalid);assert.equal(validate(s),false)
 }
 const s=priced();s.receipts=[{id:'o',paid:1}];assert.equal(validate(s),false);
});

import {validPayment} from '../worker/ui/accounts.mjs';
test('Project payments require an agreement, blanks stay unconfirmed',()=>{
 assert.ok(validPayment({}));assert.ok(validPayment({budget:'50',received:''}));
 assert.ok(validPayment({budget:'50',received:'15.00'}));
 assert.equal(validPayment({budget:'',received:'12'}),false);
 assert.equal(validPayment({budget:'10',received:'12'}),false);
 assert.equal(validPayment({budget:'10',received:'-2'}),false);
});
