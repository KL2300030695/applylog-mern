import assert from 'node:assert/strict';
import {once} from 'node:events';
import {test} from 'node:test';
import {createApp} from '../server/app.js';

async function useServer(t,store) {
  const server = createApp(store,{serveUi:false}).listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(()=>new Promise(resolve=>server.close(resolve)));
  const base = 'http://127.0.0.1:'+server.address().port+'/api/applications';
  return async (suffix='',method='GET',payload)=>{
    const res=await fetch(base+suffix,{method,...(payload!==undefined?{body:typeof payload==='string'?payload:JSON.stringify(payload),headers:{'Content-Type':'application/json'}}:{})});
    return {status:res.status,body:await res.json()};
  };
}

function memoryStore() {
  const rows=[];
  return {
    list: async status=>rows.filter(x=>!status||x.status===status),
    create: async data=>{const row={id:String(rows.length+1).padStart(24,'0'),...data};rows.push(row);return row;},
    updateStatus: async (id,status)=>{const row=rows.find(x=>x.id===id);return row?Object.assign(row,{status}):null;}
  };
}

test('API creates trimmed records, updates status and filters results',async t=>{
  const api=await useServer(t,memoryStore());
  assert.deepEqual(await api(),{status:200,body:[]});
  const first=await api('','POST',{company:'  Atlas  ',role:' Engineer ',status:'Saved'});
  assert.equal(first.status,201);assert.equal(first.body.company,'Atlas');assert.equal(first.body.role,'Engineer');
  assert.equal((await api('','POST',{company:'River',role:'Tester',status:'Applied'})).status,201);
  assert.equal((await api('/'+first.body.id,'PATCH',{status:'Interview'})).body.status,'Interview');
  const list=await api('?status=Interview');
  assert.equal(list.status,200);assert.deepEqual(list.body.map(x=>x.company),['Atlas']);
});

test('API validates fields, filters and malformed JSON',async t=>{
  const api=await useServer(t,memoryStore());
  for(const payload of [{company:' ',role:'Developer',status:'Saved'},{company:'Orbit',role:'x'.repeat(81),status:'Saved'},{company:'Orbit',role:'Dev',status:'Maybe'},{company:['Orbit'],role:'Dev',status:'Saved'},'{broken']){
    assert.equal((await api('','POST',payload)).status,400);
  }
  assert.equal((await api('?status=Saved&status=Applied')).status,400);
  assert.equal((await api('','POST',JSON.stringify({company:'x'.repeat(9000)}))).status,413);
  assert.deepEqual((await api()).body,[]);
});

test('API distinguishes malformed ID, missing record and invalid status',async t=>{
  const api=await useServer(t,memoryStore());
  assert.equal((await api('/oops','PATCH',{status:'Closed'})).status,400);
  assert.equal((await api('/'+'e'.repeat(24),'PATCH',{status:'Closed'})).status,404);
  assert.equal((await api('/'+'e'.repeat(24),'PATCH',{status:['Saved']})).status,400);
});
