import assert from 'node:assert/strict';import fs from 'node:fs/promises';
export async function verifyAtelier({page,context,base}){
 const api=context.request,origin={Origin:base};
 const initial=await (await api.get(base+'/api/admin/atelier')).json();
 assert.ok(Array.isArray(initial.state.spools));
 await page.goto(base+'/admin/atelier/');await page.getByRole('heading',{name:'A matéria em curso.'}).waitFor();
 await page.getByRole('button',{name:'Bancada e AMS',exact:true}).first().click();await page.getByRole('heading',{name:'Bambu A1 e AMS'}).waitFor();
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
 await page.goto(base+'/admin/?study='+d.data.id+'#studio');await page.getByText('Matriz teste Atelier',{exact:true}).first().waitFor();await page.goto(base+'/admin/');await page.setViewportSize({width:1440,height:900});await page.getByRole('heading',{name:'Cuidar do que ganha forma.'}).waitFor();
}
