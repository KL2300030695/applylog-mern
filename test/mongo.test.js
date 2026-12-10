import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {test} from 'node:test';
import {MongoClient} from 'mongodb';
import {connectStore} from '../server/store.js';

const uri=process.env.APPLYLOG_TEST_MONGO_URI;
test('MongoDB preserves records across connections and filters by status',{skip:!uri},async t=>{
  const dbName='applylog_test_'+randomUUID().replaceAll('-','');
  const admin=await MongoClient.connect(uri,{serverSelectionTimeoutMS:5000});
  t.after(async()=>{await admin.db(dbName).dropDatabase();await admin.close();});
  let store=await connectStore(uri,dbName);
  let created;
  try {
    created=await store.create({company:'Test Atlas',role:'Intern',status:'Saved'});
    assert.equal((await store.updateStatus(created.id,'Interview')).status,'Interview');
    assert.equal(await store.updateStatus('f'.repeat(24),'Closed'),null);
    await store.seed([{company:'Sample',role:'QA',status:'Saved'}]);
    await store.seed([{company:'Sample',role:'QA',status:'Closed'}]);
  } finally {await store.close();}
  store=await connectStore(uri,dbName);
  try {
    const rows=await store.list('Interview');
    assert.deepEqual(rows.map(row=>[row.id,row.status]),[[created.id,'Interview']]);
    assert.equal((await store.list()).length,2);
    assert.deepEqual((await store.list('Saved')).map(x=>x.company),['Sample']);
  } finally {await store.close();}
});
