import assert from 'node:assert/strict';import fs from 'node:fs/promises';
export async function verifyAtelier({page,context,base}){
 const api=context.request,origin={Origin:base};
 const initial=await (await api.get(base+'/api/admin/atelier')).json();
 assert.ok(Array.isArray(initial.state.spools));
 const errors=[];const capture=e=>errors.push(e.message);page.on('pageerror',capture);const navigation=await page.goto(base+'/admin/atelier/');assert.equal(navigation.status(),200);try{await page.getByRole('heading',{name:'A matéria em curso.'}).waitFor({timeout:10000});}catch(e){throw Error('Atelier não abriu: '+(await page.locator('body').innerText()).slice(0,700)+' / '+errors.join('; '),{cause:e});}
 await page.getByRole('button',{name:'Bancada e AMS',exact:true}).first().click();await page.getByRole('heading',{name:'Bambu A1 e AMS'}).waitFor();
 const spools=[{id:'atelier-s1',name:'PLA teste',material:'PLA',color:'Branco',weight:1000,remaining:1000,price:100,source:''},{id:'atelier-s2',name:'Silk teste',material:'PLA Silk',color:'Violeta',weight:1000,remaining:500,price:150,source:''}];
 const order={id:'atelier-o1',name:'Pedido de teste',client:'Teste local',due:'',status:'Fila',spoolId:spools[0].id,materials:[{spoolId:spools[0].id,grams:100},{spoolId:spools[1].id,grams:50}],grams:150,modelId:'',hours:2,extra:5,sale:40,actual:0,cost:0,debited:false,note:''};
 let saved=await api.put(base+'/api/admin/atelier',{headers:{...origin,'If-Match':String(initial.version)},data:{state:{...initial.state,spools,orders:[order]}}});assert.equal(saved.status(),200);
 let version=(await saved.json()).version;
 const finish=await api.post(base+'/api/admin/atelier',{headers:{...origin,'If-Match':String(version)},data:{orderId:order.id,actual:[{spoolId:spools[0].id,grams:120},{spoolId:spools[1].id,grams:60}]}});assert.equal(finish.status(),200);const completed=await finish.json();assert.equal(completed.state.spools[0].remaining,880);assert.equal(completed.state.spools[1].remaining,440);assert.equal(completed.state.orders[0].debited,true);
 assert.equal((await api.post(base+'/api/admin/atelier',{headers:{...origin,'If-Match':String(version)},data:{orderId:order.id,actual:120}})).status(),409);
 const pair=await api.post(base+'/api/admin/atelier/bridge',{headers:origin,data:{}});assert.equal(pair.status(),200);const {token}=await pair.json();
 const snap={status:'printing',progress:33,remainingMinutes:90,nozzle:210,bed:60,ams:[{slot:1,material:'PLA',color:'#FFFFFF',remaining:85}]};
 let res=await api.post(base+'/api/atelier/telemetry',{headers:{Authorization:'Bearer '+token},data:snap});assert.equal(res.status(),200);
 res=await api.post(base+'/api/atelier/telemetry',{headers:{Authorization:'Bearer '+token},data:snap});assert.equal(res.status(),429);
 await page.getByRole('button',{name:'Atualizar leitura'}).click();await page.getByRole('heading',{name:'Imprimindo',exact:true}).waitFor();assert.ok(await page.getByText('33%',{exact:true}).isVisible());
 const out=new URL('../test-results/admin/',import.meta.url).pathname;await fs.mkdir(out,{recursive:true});for(const width of [390,1440]){await page.setViewportSize({width,height:900});await page.screenshot({path:out+'/atelier-'+width+'.png',fullPage:true,animations:'disabled'});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));}
 res=await api.delete(base+'/api/admin/atelier/bridge',{headers:origin,data:{}});assert.equal(res.status(),200);res=await api.post(base+'/api/atelier/telemetry',{headers:{Authorization:'Bearer '+token},data:snap});assert.equal(res.status(),401);
 await page.getByRole('button',{name:'Instrumentos',exact:true}).click();await page.getByRole('heading',{name:'Matrizes de fabricação'}).waitFor();
 // Matrix creation uses the actual studio validator and API, not a mock.
 res=await api.post(base+'/api/admin/atelier/matrix',{headers:origin,data:{name:'Matriz teste Atelier',projectId:'',params:{kind:'tag',w:60,h:30,radius:4,hole:4,margin:4}}});assert.equal(res.status(),200);const d=await res.json();assert.equal(d.data.directions[0].boards[0].nodes.length,2);
 await page.goto(base+'/admin/?study='+d.data.id+'#studio');await page.getByText('Matriz teste Atelier',{exact:true}).first().waitFor();await page.goto(base+'/admin/');await page.setViewportSize({width:1440,height:900});await page.getByRole('heading',{name:'Cuidar do que ganha forma.'}).waitFor();page.off('pageerror',capture);assert.deepEqual(errors,[]);
}
